<?php

/**
 * Sincroniza usuarios lab admin/PQ (PqRolSeeder) en cada BD operativa SQL directo
 * del proyecto (p. ej. paqsystems_partesatencion_paq y …_dev vía DEV/PAQ).
 *
 * Uso: php scripts/dev/sync-lab-users-direct-tenants.php [--cliente=DEV,PAQ]
 */
declare(strict_types=1);

use App\Tenancy\CliInstalacionContext;
use App\Tenancy\EmpresasConexionSqlDirectClienteCatalog;
use Database\Seeders\PqRolSeeder;
use PaqSuite\LaravelCore\Support\PaqSuiteConfig;

require __DIR__.'/../../vendor/autoload.php';
$app = require __DIR__.'/../../bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();

$filter = [];
foreach ($argv as $arg) {
    if (str_starts_with($arg, '--cliente=')) {
        $filter = array_filter(array_map('trim', explode(',', substr($arg, 10))));
    }
}

$proyecto = trim(PaqSuiteConfig::proyecto());
$catalog = app(EmpresasConexionSqlDirectClienteCatalog::class);
$clientes = $catalog->listActiveClienteCodigos($proyecto);
if ($clientes === []) {
    $fallback = trim((string) config('paqsuite.clienteCodigo', 'DEV'));
    $clientes = $fallback !== '' ? [$fallback] : ['DEV'];
}

if ($filter !== []) {
    $clientes = array_values(array_intersect($clientes, $filter));
    if ($clientes === []) {
        fwrite(STDERR, "Sin clientes tras filtro --cliente\n");
        exit(1);
    }
}

$ctx = app(CliInstalacionContext::class);
$seenDb = [];

foreach ($clientes as $cliente) {
    $record = $ctx->applyForCliente($cliente);
    if ($record === null) {
        fwrite(STDERR, "SKIP {$cliente}: instalación no aplicable\n");
        continue;
    }

    $db = (string) $record->databaseName;
    if (isset($seenDb[$db])) {
        fwrite(STDOUT, "SKIP {$cliente}: BD ya sincronizada ({$db})\n");
        continue;
    }
    $seenDb[$db] = true;

    (new PqRolSeeder)->run();
    fwrite(STDOUT, "OK {$cliente} → {$db} (PqRolSeeder admin + PQ)\n");
}

if ($seenDb === []) {
    fwrite(STDERR, "Ninguna BD sincronizada\n");
    exit(1);
}

exit(0);