<?php

require __DIR__ . '/../../vendor/autoload.php';

$r = new ReflectionClass(\PaqSuite\LaravelCore\Menu\MenuAuthorizationService::class);
echo $r->getFileName() . "\n";