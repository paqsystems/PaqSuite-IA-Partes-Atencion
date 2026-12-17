<?php

namespace Tests\Unit;

use App\Services\Auth\EmpresaShellThemeResolver;
use App\Services\Auth\InstallationDisplayNameResolver;
use App\Services\Auth\SessionAuthPayloadAugmenter;
use Illuminate\Http\Request;
use PaqSuite\LaravelCore\Http\Middleware\ResolveInstalacionMiddleware;
use PaqSuite\LaravelCore\Security\EmpresaAdminRepository;
use PaqSuite\LaravelCore\Tenancy\InstalacionRecord;
use Tests\TestCase;

final class SessionAuthPayloadAugmenterTest extends TestCase
{
    public function test_augment_adds_theme_and_installation_name_and_normalizes_empresas(): void
    {
        $repository = $this->createMock(EmpresaAdminRepository::class);
        $repository->method('listAll')->willReturn([
            [
                'id' => 1,
                'habilitada' => true,
                'theme' => 'paqsuite.orange.material',
            ],
        ]);

        $themeResolver = new EmpresaShellThemeResolver($repository);

        $instalacion = new InstalacionRecord(
            cliente: 'DEMO',
            proyecto: 'partes',
            habilitado: true,
            nombre: 'PaqSuite Develop',
        );

        $request = Request::create('/api/v1/auth/login', 'POST');
        $request->attributes->set(ResolveInstalacionMiddleware::REQUEST_ATTRIBUTE, $instalacion);
        $this->app->instance(Request::class, $request);

        $installationResolver = new InstallationDisplayNameResolver();
        $augmenter = new SessionAuthPayloadAugmenter($themeResolver, $installationResolver);

        $out = $augmenter->augment([
            'token' => 't',
            'empresas' => [
                ['id' => 1, 'nombreEmpresa' => 'DEMO', 'theme' => 'generic.light'],
            ],
        ]);

        $this->assertSame('paqsuite.orange.material', $out['theme']);
        $this->assertSame('PaqSuite Develop', $out['installationName']);
        $this->assertSame('paqsuite.light.generic', $out['empresas'][0]['theme']);
    }
}