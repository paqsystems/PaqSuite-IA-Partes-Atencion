<?php

/**
 * Pre-flight local DEV: SQL tenant + login + menú + dashboard (sin esto no decir "listo").
 * Uso: php scripts/dev/verify-dev-ready.php [--base=http://127.0.0.1:8010]
 */
declare(strict_types=1);

use Illuminate\Support\Facades\DB;

$base = 'http://127.0.0.1:8010';
foreach ($argv as $arg) {
    if (str_starts_with($arg, '--base=')) {
        $base = substr($arg, 7);
    }
}

require __DIR__.'/../../vendor/autoload.php';
$app = require __DIR__.'/../../bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();

use App\Tenancy\CliInstalacionContext;
use Database\Seeders\PqRolSeeder;

$tenant = (string) (getenv('PW_TENANT') ?: env('PAQSUITE_CLIENTE') ?: 'DEV');
$user = (string) (getenv('PW_LOGIN_USER') ?: 'PQ');
$password = (string) (getenv('PW_LOGIN_PASSWORD') ?: 'Paqsystems26*');

/** HTTP login usa EMPRESAS_CONEXION (tenant), no solo DB_DATABASE del .env. */
$instalacion = app(CliInstalacionContext::class)->applyForCliente($tenant);
if ($instalacion === null) {
    fail("tenant — no se pudo resolver/aplicar instalación {$tenant}");
}
ok('tenant:'.$instalacion->databaseName);

if (app()->environment('local') && getenv('VERIFY_DEV_SKIP_LAB_USER_SYNC') !== '1') {
    (new PqRolSeeder)->run();
    ok('lab-users-sync');
}

function fail(string $message): void
{
    fwrite(STDERR, "VERIFY_DEV_FAIL: {$message}\n");
    exit(1);
}

function ok(string $line): void
{
    fwrite(STDOUT, "VERIFY_DEV_OK: {$line}\n");
}

try {
    DB::connection('sqlsrv')->select('SELECT 1 AS ok');
    ok('sqlsrv');
} catch (Throwable $e) {
    fail('sqlsrv — '.$e->getMessage());
}

$health = @file_get_contents($base.'/api/v1/health', false, stream_context_create([
    'http' => ['header' => "X-Paq-Cliente: {$tenant}\r\n", 'timeout' => 15],
]));
if ($health === false) {
    fail("health — no responde en {$base} (¿artisan serve?)");
}
ok('health');

$loginBody = json_encode(['usuario' => $user, 'password' => $password], JSON_THROW_ON_ERROR);
$loginCtx = stream_context_create([
    'http' => [
        'method' => 'POST',
        'header' => "Content-Type: application/json\r\nX-Paq-Cliente: {$tenant}\r\n",
        'content' => $loginBody,
        'timeout' => 60,
        'ignore_errors' => true,
    ],
]);
$loginRaw = @file_get_contents($base.'/api/v1/auth/login', false, $loginCtx);
if ($loginRaw === false) {
    fail('login — sin respuesta');
}
/** @var array<string, mixed> $loginJson */
$loginJson = json_decode($loginRaw, true, 512, JSON_THROW_ON_ERROR);
if ((int) ($loginJson['error'] ?? 1) !== 0) {
    fail('login — '.(string) ($loginJson['respuesta'] ?? 'error'));
}
$token = (string) ($loginJson['resultado']['token'] ?? '');
if ($token === '') {
    fail('login — sin token');
}
ok('login');

$authHeader = "Authorization: Bearer {$token}\r\nX-Paq-Cliente: {$tenant}\r\n";
$menuRaw = @file_get_contents($base.'/api/v1/user/menu', false, stream_context_create([
    'http' => ['header' => $authHeader, 'timeout' => 60, 'ignore_errors' => true],
]));
if ($menuRaw === false) {
    fail('menu — sin respuesta');
}
/** @var array<string, mixed> $menuJson */
$menuJson = json_decode($menuRaw, true, 512, JSON_THROW_ON_ERROR);
if ((int) ($menuJson['error'] ?? 1) !== 0) {
    fail('menu — '.(string) ($menuJson['respuesta'] ?? 'error'));
}
ok('menu');

$dashRaw = @file_get_contents($base.'/api/v1/partes/dashboard?mes='.date('Y-m'), false, stream_context_create([
    'http' => ['header' => $authHeader, 'timeout' => 60, 'ignore_errors' => true],
]));
if ($dashRaw === false) {
    fail('dashboard — sin respuesta');
}
/** @var array<string, mixed> $dashJson */
$dashJson = json_decode($dashRaw, true, 512, JSON_THROW_ON_ERROR);
if ((int) ($dashJson['error'] ?? 1) !== 0) {
    fail('dashboard — '.(string) ($dashJson['respuesta'] ?? 'error'));
}
ok('dashboard');

fwrite(STDOUT, "VERIFY_DEV_READY tenant={$tenant} base={$base}\n");
exit(0);