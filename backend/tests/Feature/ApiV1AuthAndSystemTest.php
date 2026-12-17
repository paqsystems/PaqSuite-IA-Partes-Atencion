<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ApiV1AuthAndSystemTest extends TestCase
{
    use RefreshDatabase;

    /** @return array<string, string> */
    private function tenantHeaders(): array
    {
        return ['X-Paq-Cliente' => 'DEMO'];
    }

    public function test_login_devuelve_token(): void
    {
        $this->seed();

        $response = $this->postJson('/api/v1/auth/login', [
            'usuario' => 'admin',
            'password' => 'Paqsystems',
        ], $this->tenantHeaders());

        $response->assertStatus(200)
            ->assertJsonStructure([
                'error',
                'respuesta',
                'resultado' => [
                    'token',
                    'user',
                    'empresas',
                    'tenancy',
                    'db',
                    'firstLogin',
                    'minutosWeb',
                    'theme',
                    'installationName',
                ],
            ]);
        $this->assertSame(0, $response->json('error'));
        $this->assertIsArray($response->json('resultado'));
        $this->assertNotEmpty($response->json('resultado.token'));
        $theme = (string) $response->json('resultado.theme');
        $this->assertStringStartsWith('paqsuite.', $theme);
        $this->assertNotEmpty($response->json('resultado.installationName'));
        $empresaTheme = $response->json('resultado.empresas.0.theme');
        $this->assertIsString($empresaTheme);
        $this->assertStringStartsWith('paqsuite.', $empresaTheme);
    }

    public function test_me_incluye_theme_e_installation_name(): void
    {
        $this->seed();

        $login = $this->postJson('/api/v1/auth/login', [
            'usuario' => 'admin',
            'password' => 'Paqsystems',
        ], $this->tenantHeaders());
        $token = $login->json('resultado.token');

        $me = $this->getJson('/api/v1/auth/me', array_merge($this->tenantHeaders(), [
            'Authorization' => 'Bearer '.$token,
        ]));

        $me->assertStatus(200)
            ->assertJsonPath('error', 0);
        $this->assertStringStartsWith('paqsuite.', (string) $me->json('resultado.theme'));
        $this->assertNotEmpty($me->json('resultado.installationName'));
    }

    public function test_health_responde_sin_auth(): void
    {
        $response = $this->getJson('/api/v1/health');

        $response->assertStatus(200)
            ->assertJsonPath('resultado.serviceName', 'paqsuite-partes-backend');
    }

    public function test_up_responde_ok_para_forge_health_check(): void
    {
        $response = $this->get('/up');

        $response->assertOk()
            ->assertSee('OK');
    }

    public function test_system_status_requiere_autenticacion(): void
    {
        $this->seed();

        $this->getJson('/api/v1/system/status', $this->tenantHeaders())->assertStatus(401);
    }

    public function test_system_status_ok_con_token(): void
    {
        $this->seed();

        $login = $this->postJson('/api/v1/auth/login', [
            'usuario' => 'admin',
            'password' => 'Paqsystems',
        ], $this->tenantHeaders());
        $token = $login->json('resultado.token');

        $response = $this->getJson('/api/v1/system/status', array_merge($this->tenantHeaders(), [
            'Authorization' => 'Bearer '.$token,
        ]));

        $response->assertStatus(200)
            ->assertJsonStructure(['error', 'respuesta', 'resultado' => ['installationMode', 'appName', 'environment']]);
        $this->assertSame(0, $response->json('error'));
        $this->assertIsArray($response->json('resultado'));
        $this->assertNotNull($response->json('resultado'));
    }
}
