-- GEN-101 oleada O2 — metadatos menú (iconos, tipos, descripciones). Idempotente: UPDATE por codigo.
-- Ejecutar en BD empresa después de migrate columnas descripcion / description_key.
-- No reemplaza PqMenuSeeder; no DELETE.

SET NOCOUNT ON;

-- Agrupadores (prototipo Partes): icon_name explícito; process_type F
UPDATE dbo.pq_menus SET process_type = N'F', icon_name = N'home' WHERE codigo = N'inicio';
UPDATE dbo.pq_menus SET process_type = N'F', icon_name = N'folder' WHERE codigo = N'archivos';
UPDATE dbo.pq_menus SET process_type = N'F', icon_name = N'paste' WHERE codigo = N'partes';
UPDATE dbo.pq_menus SET process_type = N'F', icon_name = N'chart' WHERE codigo = N'informes';
UPDATE dbo.pq_menus SET process_type = N'F', icon_name = N'security' WHERE codigo = N'seguridad';
UPDATE dbo.pq_menus SET process_type = N'F', icon_name = N'preferences' WHERE codigo = N'parametros';
UPDATE dbo.pq_menus SET process_type = N'F', icon_name = N'clock' WHERE codigo = N'soporte_tecnico';

UPDATE dbo.pq_menus SET icon_name = N'trendingup', process_type = N'C',
    descripcion = N'Horas de atención registradas por cliente, asistente y tipo de tarea en el período.',
    description_key = N'menu.desc.partes_dashboard', label_key = N'menu.partes_dashboard'
WHERE codigo = N'partes_dashboard';

UPDATE dbo.pq_menus SET icon_name = N'group', process_type = N'A',
    descripcion = N'Personas que registran partes de atención.',
    description_key = N'menu.desc.partes_asistentes', label_key = N'menu.partes_asistentes'
WHERE codigo = N'partes_asistentes';

UPDATE dbo.pq_menus SET icon_name = N'home', process_type = N'A',
    descripcion = N'Maestro de clientes atendidos, con su tipo, acceso de usuario y vínculo con el ERP.',
    description_key = N'menu.desc.partes_clientes', label_key = N'menu.partes_clientes'
WHERE codigo = N'partes_clientes';

UPDATE dbo.pq_menus SET icon_name = N'tags', process_type = N'A',
    descripcion = N'Clasificación comercial de los clientes.',
    description_key = N'menu.desc.partes_tipos_cliente', label_key = N'menu.partes_tipos_cliente'
WHERE codigo = N'partes_tipos_cliente';

UPDATE dbo.pq_menus SET icon_name = N'orderedlist', process_type = N'A',
    descripcion = N'Tipos de tarea disponibles para la carga de partes.',
    description_key = N'menu.desc.partes_tipos_tarea', label_key = N'menu.partes_tipos_tarea'
WHERE codigo = N'partes_tipos_tarea';

UPDATE dbo.pq_menus SET icon_name = N'key', process_type = N'A',
    descripcion = N'Tipos de tarea no genéricos habilitados para cada cliente.',
    description_key = N'menu.desc.partes_cliente_tipo_tarea', label_key = N'menu.partes_cliente_tipo_tarea'
WHERE codigo = N'partes_cliente_tipo_tarea';

UPDATE dbo.pq_menus SET icon_name = N'paste', process_type = N'A',
    descripcion = N'Registrá las tareas de atención del día, importalas desde Excel o dictalas con la captura inteligente.',
    description_key = N'menu.desc.partes_carga_diaria', label_key = N'menu.partes_carga_diaria'
WHERE codigo = N'partes_carga_diaria';

UPDATE dbo.pq_menus SET icon_name = N'orderedlist', process_type = N'P',
    descripcion = N'Seleccioná partes y aplicá cambios en lote: cerrar, reabrir, cambiar tipo, asistente o fecha.',
    description_key = N'menu.desc.partes_proceso_masivo', label_key = N'menu.partes_proceso_masivo'
WHERE codigo = N'partes_proceso_masivo';

UPDATE dbo.pq_menus SET icon_name = N'box', process_type = N'A',
    descripcion = N'Registrá las compras de paquetes de horas de cada cliente.',
    description_key = N'menu.desc.partes_carga_paquetes', label_key = N'menu.partes_carga_paquetes'
WHERE codigo = N'partes_carga_paquetes';

UPDATE dbo.pq_menus SET icon_name = N'columnfield', process_type = N'C',
    descripcion = N'Analizá las horas por cliente, tipo de tarea y período. Cambiá entre grilla y tabla dinámica sin perder los filtros.',
    description_key = N'menu.desc.partes_consulta_detallada', label_key = N'menu.partes_consulta_detallada'
WHERE codigo = N'partes_consulta_detallada';

UPDATE dbo.pq_menus SET icon_name = N'box', process_type = N'C',
    descripcion = N'Saldo de horas compradas y consumidas por cliente.',
    description_key = N'menu.desc.partes_informe_paquete_horas', label_key = N'menu.partes_informe_paquete_horas'
WHERE codigo = N'partes_informe_paquete_horas';

UPDATE dbo.pq_menus SET icon_name = N'user', process_type = N'A',
    descripcion = N'Usuarios con acceso a la aplicación.',
    description_key = N'menu.desc.admin_usuarios', label_key = N'menu.admin_usuarios'
WHERE codigo = N'admin_usuarios';

UPDATE dbo.pq_menus SET icon_name = N'security', process_type = N'A',
    descripcion = N'Agrupan permisos sobre el menú y sus atributos.',
    description_key = N'menu.desc.admin_roles', label_key = N'menu.admin_roles'
WHERE codigo = N'admin_roles';

UPDATE dbo.pq_menus SET icon_name = N'key', process_type = N'A',
    descripcion = N'Asignación de roles a usuarios.',
    description_key = N'menu.desc.admin_permisos', label_key = N'menu.admin_permisos'
WHERE codigo = N'admin_permisos';

UPDATE dbo.pq_menus SET icon_name = N'home', process_type = N'A',
    descripcion = N'Instalación de una sola empresa: no se permite alta ni baja, solo edición de nombre, estado y apariencia.',
    description_key = N'menu.desc.admin_empresas', label_key = N'menu.admin_empresas'
WHERE codigo = N'admin_empresas';

UPDATE dbo.pq_menus SET icon_name = N'preferences', process_type = N'A',
    descripcion = N'Parámetros de autenticación y sesión de la instalación.',
    description_key = N'menu.desc.parametros_auth', label_key = N'menu.parametros_auth'
WHERE codigo = N'parametros_auth';

UPDATE dbo.pq_menus SET icon_name = N'preferences', process_type = N'A',
    descripcion = N'Parámetros operativos del módulo Partes.',
    description_key = N'menu.desc.parametros_partes', label_key = N'menu.parametros_partes'
WHERE codigo = N'parametros_partes';

UPDATE dbo.pq_menus SET icon_name = N'palette', process_type = N'A',
    descripcion = N'Diseñá los informes que se emiten desde cada proceso.',
    description_key = N'menu.desc.partes_disenador_emisiones', label_key = N'menu.partes_disenador_emisiones'
WHERE codigo = N'partes_disenador_emisiones';

UPDATE dbo.pq_menus SET icon_name = N'clock', process_type = N'P',
    descripcion = N'Monitoreá las automatizaciones, su última ejecución y liberá procesos colgados.',
    description_key = N'menu.desc.tareas_programadas', label_key = N'menu.tareas_programadas'
WHERE codigo = N'tareas_programadas';

GO