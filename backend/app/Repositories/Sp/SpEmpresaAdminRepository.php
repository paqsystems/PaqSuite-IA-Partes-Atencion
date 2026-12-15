<?php

namespace App\Repositories\Sp;

use PaqSuite\LaravelCore\Security\EmpresaAdminRepository;

/**
 * Consulta/edición empresas (GEN-06) vía SP `pq_sp_admin_empresas_*`.
 * MONO: sin alta/baja — solo `update`. Contrato SPEC: nombreEmpresa / habilitada / theme.
 * Persistencia interna: `nombre` ↔ nombreEmpresa, `activo` ↔ habilitada.
 */
final class SpEmpresaAdminRepository implements EmpresaAdminRepository
{
    public function __construct(
        private readonly SpCaller $spCaller
    ) {
    }

    public function listAll(): array
    {
        $rows = $this->spCaller->call('pq_sp_admin_empresas_list');

        return array_map(fn (object $row): array => $this->mapRow($row), $rows);
    }

    public function findById(int $id): ?array
    {
        $row = $this->spCaller->callFirst('pq_sp_admin_empresas_get', ['id' => $id]);

        return $row === null ? null : $this->mapRow($row);
    }

    public function update(int $id, array $data): ?array
    {
        $params = ['id' => $id];

        if (array_key_exists('nombreEmpresa', $data) || array_key_exists('nombre', $data)) {
            $params['nombre'] = (string) ($data['nombreEmpresa'] ?? $data['nombre']);
        }
        if (array_key_exists('habilitada', $data) || array_key_exists('activo', $data)) {
            $params['activo'] = (bool) ($data['habilitada'] ?? $data['activo']);
        }
        if (array_key_exists('theme', $data)) {
            $params['theme'] = $data['theme'] !== null ? (string) $data['theme'] : 'paqsuite.light.generic';
        }
        if (array_key_exists('nombreBd', $data) || array_key_exists('nombre_bd', $data)) {
            $nombreBd = $data['nombreBd'] ?? $data['nombre_bd'];
            $params['nombre_bd'] = $nombreBd !== null && trim((string) $nombreBd) !== ''
                ? trim((string) $nombreBd)
                : null;
        }

        $row = $this->spCaller->callFirst('pq_sp_admin_empresas_update', $params);

        return $row === null ? null : $this->mapRow($row);
    }

    /**
     * @return array<string, mixed>
     */
    public function listCandidatosErp(): array
    {
        return [];
    }

    public function createFromAlta(array $data): array
    {
        throw new \DomainException('empresas.alta.monoForbidden');
    }

    private function mapRow(object $row): array
    {
        $nombreBd = null;
        if (isset($row->nombre_bd) && $row->nombre_bd !== null && trim((string) $row->nombre_bd) !== '') {
            $nombreBd = trim((string) $row->nombre_bd);
        } elseif (isset($row->nombreBd) && $row->nombreBd !== null && trim((string) $row->nombreBd) !== '') {
            $nombreBd = trim((string) $row->nombreBd);
        }

        return [
            'id' => (int) $row->id,
            'nombreEmpresa' => (string) $row->nombre,
            'habilitada' => (bool) $row->activo,
            'theme' => $row->theme !== null ? (string) $row->theme : 'paqsuite.light.generic',
            'nombreBd' => $nombreBd,
        ];
    }
}
