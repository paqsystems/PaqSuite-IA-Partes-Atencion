<?php

declare(strict_types=1);

if ($argc < 2) {
    fwrite(STDERR, "Usage: php run-sp-file.php <relative-path-under-backend>\n");
    exit(1);
}

require __DIR__ . '/../../vendor/autoload.php';

$app = require __DIR__ . '/../../bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();

$relative = $argv[1];
$path = realpath(__DIR__ . '/../../' . ltrim($relative, '/'));
if ($path === false || ! is_file($path)) {
    fwrite(STDERR, "File not found: {$relative}\n");
    exit(1);
}

$sql = file_get_contents($path);
if ($sql === false) {
    fwrite(STDERR, "Cannot read {$path}\n");
    exit(1);
}

$normalized = preg_replace("/\r\n|\r/", "\n", $sql);
$batches = preg_split('/^\s*GO\s*$/mi', $normalized) ?: [];
$batches = array_values(array_filter(array_map('trim', $batches), static fn (string $batch) => $batch !== ''));

if ($batches === []) {
    fwrite(STDERR, "Empty SQL file: {$relative}\n");
    exit(1);
}

$connection = Illuminate\Support\Facades\DB::connection();
foreach ($batches as $index => $batch) {
    $connection->unprepared($batch);
}

echo 'SP deployed: '.$relative.' ('.count($batches)." batch/es)\n";