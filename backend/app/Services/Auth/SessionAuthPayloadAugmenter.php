<?php

namespace App\Services\Auth;

use PaqSuite\LaravelCore\Security\EmpresaThemeCatalog;

/** Campos de sesión auth: tema shell MONO + nombre instalación + temas UI en empresas[]. */
final class SessionAuthPayloadAugmenter
{
    public function __construct(
        private readonly EmpresaShellThemeResolver $empresaShellThemeResolver,
        private readonly InstallationDisplayNameResolver $installationDisplayNameResolver,
    ) {
    }

    /**
     * @param  array<string, mixed>  $resultado
     * @return array<string, mixed>
     */
    public function augment(array $resultado): array
    {
        $resultado['theme'] = $this->empresaShellThemeResolver->resolveUiThemeKey();
        $resultado['installationName'] = $this->installationDisplayNameResolver->resolve();

        if (isset($resultado['empresas']) && is_array($resultado['empresas'])) {
            $resultado['empresas'] = array_map(
                static function (mixed $empresa): array {
                    if (! is_array($empresa)) {
                        return [];
                    }
                    if (array_key_exists('theme', $empresa)) {
                        $empresa['theme'] = EmpresaThemeCatalog::normalize(
                            $empresa['theme'] !== null ? (string) $empresa['theme'] : null
                        );
                    }

                    return $empresa;
                },
                $resultado['empresas']
            );
        }

        return $resultado;
    }
}