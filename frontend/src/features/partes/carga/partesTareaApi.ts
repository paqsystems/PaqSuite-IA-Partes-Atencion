import { apiRequest } from '@paqsuite/react-core'
import { buildAuthPlatformHeaders } from '../../auth/platformContext'
import { getAuthToken } from '../../auth/authSessionStore'

function authHeaders(): HeadersInit {
  const token = getAuthToken()
  return token ? { Authorization: `Bearer ${token}` } : {}
}

function platform() {
  return buildAuthPlatformHeaders()
}

export type PartesTareaItem = {
  id: number
  usuarioId: number
  clienteId: number
  tipoTareaId: number
  fecha: string
  duracionMinutos: number
  sinCargo: boolean
  presencial: boolean
  observacion: string
  cerrado: boolean
  rowVersion: string
  usuarioCode?: string
  usuarioNombre?: string
  clienteCode?: string
  clienteNombre?: string
  tipoTareaCode?: string
  tipoTareaDescripcion?: string
}

/** Backend: `pageSize=0` devuelve todas las filas del filtro (sentinel TR-011). Uso en pantallas con grilla client-side. */
export const PARTES_TAREA_LIST_FETCH_ALL = 0

export type TareaListQuery = {
  fechaDesde: string
  fechaHasta: string
  clienteId?: number | null
  usuarioId?: number | null
  estadoCerrado?: 'todas' | 'abiertas' | 'cerradas'
  page?: number
  pageSize?: number
  clienteCode?: string
  clienteNombre?: string
  tipoTareaCode?: string
  tipoTareaDescripcion?: string
  sortField?: string
  sortOrder?: 'asc' | 'desc'
  distinctField?: string
  eq?: Record<string, Array<string | number | boolean | null>>
}

export async function fetchDuracionTramo() {
  return apiRequest<{ tramoMinutos: number }>('/api/v1/partes/parametros/duracion-tramo', {
    method: 'GET',
    headers: authHeaders(),
    platform: platform(),
  })
}

export function appendTareaListParams(params: URLSearchParams, query: TareaListQuery) {
  if (query.clienteId) {
    params.set('clienteId', String(query.clienteId))
  }
  if (query.usuarioId) {
    params.set('usuarioId', String(query.usuarioId))
  }
  if (query.clienteCode) {
    params.set('clienteCode', query.clienteCode)
  }
  if (query.clienteNombre) {
    params.set('clienteNombre', query.clienteNombre)
  }
  if (query.tipoTareaCode) {
    params.set('tipoTareaCode', query.tipoTareaCode)
  }
  if (query.tipoTareaDescripcion) {
    params.set('tipoTareaDescripcion', query.tipoTareaDescripcion)
  }
  if (query.sortField) {
    params.set('sortField', query.sortField)
    params.set('sortOrder', query.sortOrder === 'desc' ? 'desc' : 'asc')
  }
  if (query.distinctField) {
    params.set('distinctField', query.distinctField)
  }
  if (query.eq && Object.keys(query.eq).length > 0) {
    params.set('eq', JSON.stringify(query.eq))
  }
}

export function resolveTareaListPageSize(pageSize: number | undefined): number {
  // 0 = todas las filas del filtro (TR-011); no usar `??` solo en call sites — 0 es válido.
  return pageSize === undefined ? 50 : pageSize
}

export async function listTareas(query: TareaListQuery) {
  const params = new URLSearchParams({
    fechaDesde: query.fechaDesde,
    fechaHasta: query.fechaHasta,
    estadoCerrado: query.estadoCerrado ?? 'todas',
    page: String(query.page ?? 1),
    pageSize: String(resolveTareaListPageSize(query.pageSize)),
  })
  appendTareaListParams(params, query)
  return apiRequest<{ items: Array<PartesTareaItem & { value?: unknown; count?: number }>; total: number }>(
    `/api/v1/partes/tareas?${params.toString()}`,
    {
      method: 'GET',
      headers: authHeaders(),
      platform: platform(),
    }
  )
}

export async function saveTarea(
  body: Record<string, unknown>,
  id?: number
) {
  return apiRequest<{ item: PartesTareaItem }>(
    id ? `/api/v1/partes/tareas/${id}` : '/api/v1/partes/tareas',
    {
      method: id ? 'PUT' : 'POST',
      headers: authHeaders(),
      body: JSON.stringify(body),
      platform: platform(),
    }
  )
}

export async function deleteTarea(id: number, rowVersion: string) {
  return apiRequest<Record<string, never>>(`/api/v1/partes/tareas/${id}`, {
    method: 'DELETE',
    headers: authHeaders(),
    body: JSON.stringify({ rowVersion }),
    platform: platform(),
  })
}

export async function setTareaCerrado(id: number, rowVersion: string, cerrar: boolean) {
  const action = cerrar ? 'cerrar' : 'reabrir'
  return apiRequest<{ item: PartesTareaItem }>(`/api/v1/partes/tareas/${id}/${action}`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify({ rowVersion }),
    platform: platform(),
  })
}
