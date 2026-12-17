<?php

namespace Tests\Unit\Support;

use PaqSuite\LaravelCore\Security\EmpresaThemeCatalog;
use PHPUnit\Framework\TestCase;

final class EmpresaThemeCatalogTest extends TestCase
{
    public function test_normalize_keeps_paqsuite(): void
    {
        $this->assertSame(
            'paqsuite.dark.compact',
            EmpresaThemeCatalog::normalize('paqsuite.dark.compact')
        );
    }

    public function test_normalize_maps_stock_to_paqsuite(): void
    {
        $this->assertSame(
            'paqsuite.dark.compact',
            EmpresaThemeCatalog::normalize('generic.dark.compact')
        );
        $this->assertSame(
            'paqsuite.orange.material',
            EmpresaThemeCatalog::normalize('material.orange.light')
        );
    }

    public function test_to_persisted_theme_is_paqsuite(): void
    {
        $this->assertSame(
            'paqsuite.light.generic',
            EmpresaThemeCatalog::toPersistedTheme('generic.light')
        );
    }

    public function test_is_allowed_rejects_unknown(): void
    {
        $this->assertTrue(EmpresaThemeCatalog::isAllowed('paqsuite.violet.generic'));
        $this->assertFalse(EmpresaThemeCatalog::isAllowed('no-existe'));
    }
}