<?php

declare(strict_types=1);

require __DIR__ . '/../../vendor/autoload.php';

$app = require __DIR__ . '/../../bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();

$rows = Illuminate\Support\Facades\DB::select(
    'SELECT codigo, descripcion, description_key, process_type
     FROM pq_menus WITH (NOLOCK)
     ORDER BY id'
);

$missing = [];
foreach ($rows as $row) {
    $codigo = (string) $row->codigo;
    $desc = $row->descripcion ?? null;
    $key = $row->description_key ?? null;
    $processType = strtoupper(trim((string) ($row->process_type ?? '')));
  if ($processType === 'F' || $processType === '') {
      continue;
  }
    if (($desc === null || trim((string) $desc) === '') && ($key === null || trim((string) $key) === '')) {
        $missing[] = $codigo;
    }
}

echo 'missing_descriptions: '.count($missing).PHP_EOL;
if ($missing !== []) {
    echo implode(', ', $missing).PHP_EOL;
}

$sample = Illuminate\Support\Facades\DB::selectOne(
    "SELECT codigo, descripcion, description_key FROM pq_menus WHERE codigo = 'partes_tipos_cliente'"
);
echo 'sample_partes_tipos_cliente: '.json_encode($sample, JSON_UNESCAPED_UNICODE).PHP_EOL;