/** Fallback FE si la BD aún no tiene `icon_name` (O2 SQL / seeder). Clave = `menuKey` API. */
export const PARTES_MENU_ICON_BY_KEY: Record<string, string> = {
  inicio: 'home',
  archivos: 'folder',
  partes: 'paste',
  informes: 'chart',
  seguridad: 'security',
  parametros: 'preferences',
  soporte_tecnico: 'clock',
  partes_dashboard: 'trendingup',
  partes_asistentes: 'group',
  partes_clientes: 'home',
  partes_tipos_cliente: 'tags',
  partes_tipos_tarea: 'orderedlist',
  partes_cliente_tipo_tarea: 'key',
  partes_carga_diaria: 'paste',
  partes_proceso_masivo: 'orderedlist',
  partes_carga_paquetes: 'box',
  partes_consulta_detallada: 'columnfield',
  partes_consultas_agrupadas: 'chart',
  partes_informe_paquete_horas: 'box',
  admin_usuarios: 'user',
  admin_roles: 'security',
  admin_permisos: 'key',
  admin_empresas: 'home',
  parametros_auth: 'preferences',
  parametros_partes: 'preferences',
  partes_disenador_emisiones: 'palette',
  tareas_programadas: 'clock',
}

/** Icono de cabecera §4.3: API/`MenuSidebar` o catálogo host por `menuKey`. */
export function resolvePartesProcessPageIconName(
  menuKey: string | null | undefined,
  iconNameFromMenu: string | null | undefined,
): string | null {
  const explicit = iconNameFromMenu?.trim()
  if (explicit) {
    return explicit
  }
  const key = menuKey?.trim()
  if (key && PARTES_MENU_ICON_BY_KEY[key]) {
    return PARTES_MENU_ICON_BY_KEY[key]
  }
  return null
}