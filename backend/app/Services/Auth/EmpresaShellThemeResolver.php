<?php

namespace App\Services\Auth;

use PaqSuite\LaravelCore\Security\EmpresaAdminRepository;
use PaqSuite\LaravelCore\Security\EmpresaThemeCatalog;

/**
 * Tema de shell A1 (MONO): apariencia vigente = empresa habilitada en `pq_empresa`.
 */
final class EmpresaShellThemeResolver
{
    public function __construct(
        private readonly EmpresaAdminRepository $empresaAdminRepository,
    ) {
    }

    public function resolveUiThemeKey(): string
    {
        try {
            $items = $this->empresaAdminRepository->listAll();
        } catch (\Throwable) {
            return EmpresaThemeCatalog::DEFAULT_THEME;
        }

        if ($items === []) {
            return EmpresaThemeCatalog::DEFAULT_THEME;
        }

        foreach ($items as $item) {
            if (! is_array($item)) {
                continue;
            }
            $habilitada = $item['habilitada'] ?? $item['activo'] ?? true;
            if ($habilitada === false || $habilitada === 0 || $habilitada === '0') {
                continue;
            }
            $rawTheme = $item['theme'] ?? null;
            if ($rawTheme === null || $rawTheme === '') {
                continue;
            }

            return EmpresaThemeCatalog::normalize((string) $rawTheme);
        }

        $first = $items[0];
        if (is_array($first) && isset($first['theme']) && $first['theme'] !== '') {
            return EmpresaThemeCatalog::normalize((string) $first['theme']);
        }

        return EmpresaThemeCatalog::DEFAULT_THEME;
    }
}