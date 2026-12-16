<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

/**
 * Catálogo `pq_menus` con id jerárquico (regla BASE 76 / SPEC-001-07 §1.2).
 * Descripciones de cabecera: prototipo UI profesional Partes + procesos GEN.
 */
class PqMenuSeeder extends Seeder
{
    /** Textos ES + icono + tipo (prototipo `PaqSuite · Prototipo navegable.html`). */
    /** Iconos de agrupadores raíz según prototipo UI Partes (GEN-101 O2). */
    private const FOLDER_ICON = [
        'inicio' => 'home',
        'archivos' => 'folder',
        'partes' => 'paste',
        'informes' => 'chart',
        'seguridad' => 'security',
        'parametros' => 'preferences',
        'soporte_tecnico' => 'clock',
    ];

    private const PROCESS_META = [
        'partes_dashboard' => [
            'descripcion' => 'Horas de atención registradas por cliente, asistente y tipo de tarea en el período.',
            'icon_name' => 'trendingup',
            'process_type' => 'C',
        ],
        'partes_asistentes' => [
            'descripcion' => 'Personas que registran partes de atención.',
            'icon_name' => 'group',
            'process_type' => 'A',
        ],
        'partes_clientes' => [
            'descripcion' => 'Maestro de clientes atendidos, con su tipo, acceso de usuario y vínculo con el ERP.',
            'icon_name' => 'home',
            'process_type' => 'A',
        ],
        'partes_tipos_cliente' => [
            'descripcion' => 'Clasificación comercial de los clientes.',
            'icon_name' => 'tags',
            'process_type' => 'A',
        ],
        'partes_tipos_tarea' => [
            'descripcion' => 'Tipos de tarea disponibles para la carga de partes.',
            'icon_name' => 'orderedlist',
            'process_type' => 'A',
        ],
        'partes_cliente_tipo_tarea' => [
            'descripcion' => 'Tipos de tarea no genéricos habilitados para cada cliente.',
            'icon_name' => 'key',
            'process_type' => 'A',
        ],
        'partes_carga_diaria' => [
            'descripcion' => 'Registrá las tareas de atención del día, importalas desde Excel o dictalas con la captura inteligente.',
            'icon_name' => 'paste',
            'process_type' => 'A',
        ],
        'partes_proceso_masivo' => [
            'descripcion' => 'Seleccioná partes y aplicá cambios en lote: cerrar, reabrir, cambiar tipo, asistente o fecha.',
            'icon_name' => 'orderedlist',
            'process_type' => 'P',
        ],
        'partes_carga_paquetes' => [
            'descripcion' => 'Registrá las compras de paquetes de horas de cada cliente.',
            'icon_name' => 'box',
            'process_type' => 'A',
        ],
        'partes_consulta_detallada' => [
            'descripcion' => 'Analizá las horas por cliente, tipo de tarea y período. Cambiá entre grilla y tabla dinámica sin perder los filtros.',
            'icon_name' => 'columnfield',
            'process_type' => 'C',
        ],
        'partes_informe_paquete_horas' => [
            'descripcion' => 'Saldo de horas compradas y consumidas por cliente.',
            'icon_name' => 'box',
            'process_type' => 'C',
        ],
        'admin_usuarios' => [
            'descripcion' => 'Usuarios con acceso a la aplicación.',
            'icon_name' => 'user',
            'process_type' => 'A',
        ],
        'admin_roles' => [
            'descripcion' => 'Agrupan permisos sobre el menú y sus atributos.',
            'icon_name' => 'security',
            'process_type' => 'A',
        ],
        'admin_permisos' => [
            'descripcion' => 'Asignación de roles a usuarios.',
            'icon_name' => 'key',
            'process_type' => 'A',
        ],
        'admin_empresas' => [
            'descripcion' => 'Instalación de una sola empresa: no se permite alta ni baja, solo edición de nombre, estado y apariencia.',
            'icon_name' => 'home',
            'process_type' => 'A',
        ],
        'parametros_auth' => [
            'descripcion' => 'Parámetros de autenticación y sesión de la instalación.',
            'icon_name' => 'preferences',
            'process_type' => 'A',
        ],
        'parametros_partes' => [
            'descripcion' => 'Parámetros operativos del módulo Partes.',
            'icon_name' => 'preferences',
            'process_type' => 'A',
        ],
        'partes_disenador_emisiones' => [
            'descripcion' => 'Diseñá los informes que se emiten desde cada proceso.',
            'icon_name' => 'palette',
            'process_type' => 'A',
        ],
        'tareas_programadas' => [
            'descripcion' => 'Monitoreá las automatizaciones, su última ejecución y liberá procesos colgados.',
            'icon_name' => 'clock',
            'process_type' => 'P',
        ],
    ];

    public function run(): void
    {
        $now = now()->format('Ymd H:i:s');
        $driver = Schema::getConnection()->getDriverName();
        $hasDescription = Schema::hasColumn('pq_menus', 'descripcion');
        $hasLabelKeyCamel = Schema::hasColumn('pq_menus', 'labelKey');

        Schema::disableForeignKeyConstraints();
        DB::table('pq_menus')->delete();

        if ($driver === 'sqlsrv') {
            DB::unprepared('SET IDENTITY_INSERT pq_menus ON');
        }

        $rows = [
            $this->folder(10000, null, 'inicio', 'Inicio', 10000),
            $this->process(10100, 10000, 'partes_dashboard', 'Dashboard', '/partes', 10100),

            $this->folder(20000, null, 'archivos', 'Archivos', 20000),
            $this->process(20100, 20000, 'partes_asistentes', 'Asistentes', '/archivos/partes/asistentes', 20100),
            $this->process(20200, 20000, 'partes_clientes', 'Clientes', '/archivos/partes/clientes', 20200),
            $this->process(20300, 20000, 'partes_tipos_cliente', 'Tipos de cliente', '/archivos/partes/tipos-cliente', 20300),
            $this->process(20400, 20000, 'partes_tipos_tarea', 'Tipos de tarea', '/archivos/partes/tipos-tarea', 20400),
            $this->process(20500, 20000, 'partes_cliente_tipo_tarea', 'Asignación tipos por cliente', '/archivos/partes/cliente-tipos-tarea', 20500),

            $this->folder(30000, null, 'partes', 'Partes', 30000),
            $this->process(30100, 30000, 'partes_carga_diaria', 'Carga diaria', '/partes/carga-diaria', 30100),
            $this->process(30200, 30000, 'partes_proceso_masivo', 'Proceso masivo', '/partes/proceso-masivo', 30200),
            $this->process(30300, 30000, 'partes_carga_paquetes', 'Carga de paquetes', '/partes/carga-paquetes', 30300),

            $this->folder(40000, null, 'informes', 'Informes', 40000),
            $this->process(40100, 40000, 'partes_consulta_detallada', 'Consulta detallada', '/partes/informes/consulta-detallada', 40100),
            $this->process(40300, 40000, 'partes_informe_paquete_horas', 'Paquete de horas', '/partes/informes/paquete-horas', 40300),

            $this->folder(50000, null, 'seguridad', 'Seguridad', 50000),
            $this->process(50100, 50000, 'admin_usuarios', 'Usuarios', '/admin/usuarios', 50100),
            $this->process(50200, 50000, 'admin_roles', 'Roles', '/admin/roles', 50200),
            $this->process(50300, 50000, 'admin_permisos', 'Permisos', '/admin/permisos', 50300),
            $this->process(50400, 50000, 'admin_empresas', 'Empresas', '/admin/empresas', 50400),

            $this->folder(60000, null, 'parametros', 'Parámetros', 60000),
            $this->process(60100, 60000, 'parametros_auth', 'Parámetros Auth', '/parametros/Auth', 60100),
            $this->process(60200, 60000, 'parametros_partes', 'Parámetros Partes', '/parametros/Partes', 60200),
            $this->folder(60300, 60000, 'soporte_tecnico', 'Soporte Técnico', 60300),
            $this->process(60310, 60300, 'partes_disenador_emisiones', 'Diseñador de emisiones', '/emisiones/disenador', 60310),
            $this->process(60320, 60300, 'tareas_programadas', 'Tareas programadas', '/tareas-programadas', 60320),
        ];

        foreach ($rows as $row) {
            $insert = array_merge($row, [
                'activo' => true,
                'enabled' => true,
                'created_at' => $now,
                'updated_at' => $now,
            ]);
            if (! $hasDescription) {
                unset($insert['descripcion'], $insert['description_key']);
            }
            if ($hasLabelKeyCamel && isset($insert['label_key'])) {
                $insert['labelKey'] = $insert['label_key'];
            }
            DB::table('pq_menus')->insert($insert);
        }

        if ($driver === 'sqlsrv') {
            DB::unprepared('SET IDENTITY_INSERT pq_menus OFF');
        }

        Schema::enableForeignKeyConstraints();
    }

    /** @return array<string, mixed> */
    private function folder(int $id, ?int $parentId, string $codigo, string $titulo, int $orden): array
    {
        return [
            'id' => $id,
            'parent_id' => $parentId,
            'codigo' => $codigo,
            'label_key' => 'menu.'.$codigo,
            'titulo' => $titulo,
            'ruta' => null,
            'orden' => $orden,
            'procedimiento' => $codigo,
            'process_type' => 'F',
            'icon_name' => self::FOLDER_ICON[$codigo] ?? null,
        ];
    }

    /** @return array<string, mixed> */
    private function process(
        int $id,
        int $parentId,
        string $codigo,
        string $titulo,
        string $ruta,
        int $orden,
    ): array {
        $meta = self::PROCESS_META[$codigo] ?? [];

        return [
            'id' => $id,
            'parent_id' => $parentId,
            'codigo' => $codigo,
            'label_key' => 'menu.'.$codigo,
            'description_key' => isset($meta['descripcion']) ? 'menu.desc.'.$codigo : null,
            'descripcion' => $meta['descripcion'] ?? null,
            'titulo' => $titulo,
            'ruta' => $ruta,
            'orden' => $orden,
            'procedimiento' => $codigo,
            'process_type' => $meta['process_type'] ?? 'A',
            'icon_name' => $meta['icon_name'] ?? null,
        ];
    }
}