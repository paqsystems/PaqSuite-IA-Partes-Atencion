<?php

declare(strict_types=1);

require __DIR__ . '/../../vendor/autoload.php';

$app = require __DIR__ . '/../../bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();

$row = Illuminate\Support\Facades\DB::table('pq_menus')
    ->where('codigo', 'partes_asistentes')
    ->first(['codigo', 'icon_name', 'process_type', 'description_key', 'descripcion', 'label_key']);

echo json_encode($row, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE) . "\n";