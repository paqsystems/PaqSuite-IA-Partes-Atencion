<?php

namespace App\Services\Auth;

use Illuminate\Http\Request;
use PaqSuite\LaravelCore\Http\Middleware\ResolveInstalacionMiddleware;
use PaqSuite\LaravelCore\Tenancy\InstalacionRecord;

/** Nombre visible de instalación para footer shell (regla 46). */
final class InstallationDisplayNameResolver
{
    public function resolve(?Request $request = null): string
    {
        $installation = $this->resolvedInstallation($request);
        if ($installation === null) {
            return '';
        }

        $nombre = $installation->nombre;
        if ($nombre !== null && trim($nombre) !== '') {
            return trim($nombre);
        }

        return $installation->cliente;
    }

    private function resolvedInstallation(?Request $request): ?InstalacionRecord
    {
        $request = $request ?? (app()->bound(Request::class) ? app(Request::class) : null);
        if ($request === null) {
            return null;
        }

        $installation = $request->attributes->get(ResolveInstalacionMiddleware::REQUEST_ATTRIBUTE);

        return $installation instanceof InstalacionRecord ? $installation : null;
    }
}