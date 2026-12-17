<?php

declare(strict_types=1);

require __DIR__ . '/../../vendor/autoload.php';

$app = require __DIR__ . '/../../bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();

$userId = (int) (Illuminate\Support\Facades\DB::table('users')->orderBy('id')->value('id') ?? 0);
if ($userId === 0) {
    fwrite(STDERR, "No users\n");
    exit(1);
}

$svc = $app->make(PaqSuite\LaravelCore\Menu\MenuAuthorizationService::class);
$tree = $svc->authorizedTree($userId, 1);

function findByKey(array $nodes, string $key): ?array
{
    foreach ($nodes as $node) {
        if (($node['menuKey'] ?? '') === $key) {
            return $node;
        }
        $child = findByKey($node['children'] ?? [], $key);
        if ($child !== null) {
            return $child;
        }
    }

    return null;
}

$sample = findByKey($tree, 'partes_tipos_cliente');
echo json_encode($sample, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE).PHP_EOL;