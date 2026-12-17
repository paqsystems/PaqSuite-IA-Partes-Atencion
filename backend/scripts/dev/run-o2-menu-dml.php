<?php

declare(strict_types=1);

require __DIR__ . '/../../vendor/autoload.php';

$app = require __DIR__ . '/../../bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();

$path = __DIR__ . '/../../scripts/sql/pq_menus_gen101_o2_iconos_descripcion.sql';
$sql = file_get_contents($path);
if ($sql === false) {
    fwrite(STDERR, "Cannot read {$path}\n");
    exit(1);
}

$sql = preg_replace('/^\s*GO\s*$/mi', '', $sql);
$sql = trim($sql);

Illuminate\Support\Facades\DB::connection()->unprepared($sql);

echo "O2 DML pq_menus OK\n";