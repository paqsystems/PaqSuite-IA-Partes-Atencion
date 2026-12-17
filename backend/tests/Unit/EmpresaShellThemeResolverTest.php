<?php

namespace Tests\Unit;

use App\Services\Auth\EmpresaShellThemeResolver;
use PaqSuite\LaravelCore\Security\EmpresaAdminRepository;
use PHPUnit\Framework\TestCase;

final class EmpresaShellThemeResolverTest extends TestCase
{
    public function test_resuelve_paqsuite_desde_empresa_habilitada(): void
    {
        $repository = $this->createMock(EmpresaAdminRepository::class);
        $repository->method('listAll')->willReturn([
            [
                'id' => 1,
                'nombreEmpresa' => 'DEMO',
                'habilitada' => true,
                'theme' => 'paqsuite.orange.material',
            ],
        ]);

        $resolver = new EmpresaShellThemeResolver($repository);

        $this->assertSame('paqsuite.orange.material', $resolver->resolveUiThemeKey());
    }

    public function test_prefiere_empresa_habilitada_y_normaliza_stock(): void
    {
        $repository = $this->createMock(EmpresaAdminRepository::class);
        $repository->method('listAll')->willReturn([
            [
                'id' => 1,
                'habilitada' => false,
                'theme' => 'generic.light',
            ],
            [
                'id' => 2,
                'habilitada' => true,
                'theme' => 'material.teal.light',
            ],
        ]);

        $resolver = new EmpresaShellThemeResolver($repository);

        $this->assertSame('paqsuite.greenmist.material', $resolver->resolveUiThemeKey());
    }
}