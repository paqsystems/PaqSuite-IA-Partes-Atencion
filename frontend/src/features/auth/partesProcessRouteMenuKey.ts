/** Ruta de proceso → `menuKey` (alineado a `PqMenuSeeder` / prototipo). Fallback de subtítulo §4.3 si el menú aún no está en `MenuAuth`. */
export const PARTES_PROCESS_ROUTE_TO_MENU_KEY: Record<string, string> = {
  '/partes': 'partes_dashboard',
  '/archivos/partes/asistentes': 'partes_asistentes',
  '/archivos/partes/clientes': 'partes_clientes',
  '/archivos/partes/tipos-cliente': 'partes_tipos_cliente',
  '/archivos/partes/tipos-tarea': 'partes_tipos_tarea',
  '/archivos/partes/cliente-tipos-tarea': 'partes_cliente_tipo_tarea',
  '/partes/carga-diaria': 'partes_carga_diaria',
  '/partes/proceso-masivo': 'partes_proceso_masivo',
  '/partes/carga-paquetes': 'partes_carga_paquetes',
  '/partes/informes/consulta-detallada': 'partes_consulta_detallada',
  '/partes/informes/paquete-horas': 'partes_informe_paquete_horas',
  '/admin/usuarios': 'admin_usuarios',
  '/admin/roles': 'admin_roles',
  '/admin/permisos': 'admin_permisos',
  '/admin/empresas': 'admin_empresas',
  '/parametros/Auth': 'parametros_auth',
  '/parametros/Partes': 'parametros_partes',
  '/emisiones/disenador': 'partes_disenador_emisiones',
  '/tareas-programadas': 'tareas_programadas',
}

export function normalizePartesProcessRoute(routeName: string): string {
  return routeName.replace(/\/+$/, '') || '/'
}

export function resolvePartesMenuKeyForRoute(routeName: string): string | null {
  const normalized = normalizePartesProcessRoute(routeName)
  return PARTES_PROCESS_ROUTE_TO_MENU_KEY[normalized] ?? null
}