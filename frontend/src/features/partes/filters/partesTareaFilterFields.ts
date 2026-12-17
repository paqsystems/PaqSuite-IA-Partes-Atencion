import type { ProcessFilterFieldDescriptor } from '@paqsuite/react-core'
import type { TFunction } from 'i18next'
import { dateSerializationFormat } from '../carga/partesTareaDuration'

type CatalogRow = Record<string, unknown>

function isoFromFilterDate(value: string | Date | null): string | null {
  if (value == null) {
    return null
  }
  if (typeof value === 'string') {
    return value.slice(0, 10)
  }
  const y = value.getFullYear()
  const m = String(value.getMonth() + 1).padStart(2, '0')
  const d = String(value.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function catalogDisplay(item: unknown): string {
  if (!item || typeof item !== 'object') {
    return ''
  }
  const row = item as CatalogRow
  return `${String(row.code ?? '')} — ${String(row.nombre ?? row.descripcion ?? '')}`
}

export type PartesTareaFiltrosFieldsOptions = {
  t: TFunction
  fechaDesde: string
  fechaHasta: string
  setFechaDesde: (value: string) => void
  setFechaHasta: (value: string) => void
  clientes: CatalogRow[]
  filtroClienteId: number | null
  setFiltroClienteId: (value: number | null) => void
  estadoOpciones: Array<{ id: string; text: string }>
  estadoCerrado: 'todas' | 'abiertas' | 'cerradas'
  setEstadoCerrado: (value: 'todas' | 'abiertas' | 'cerradas') => void
  esSupervisor?: boolean
  asistentes?: CatalogRow[]
  filtroUsuarioId?: number | null
  setFiltroUsuarioId?: (value: number | null) => void
  catalogLoading?: boolean
  catalogLoadingText?: string
  tiposTarea?: CatalogRow[]
  filtroTipoTareaId?: number | null
  setFiltroTipoTareaId?: (value: number | null) => void
  /** Omitir cliente (consulta cliente funcional). */
  hideCliente?: boolean
  dateFieldIds?: { desde?: string; hasta?: string }
}

export function buildPartesTareaFiltrosFields(
  options: PartesTareaFiltrosFieldsOptions,
): ProcessFilterFieldDescriptor[] {
  const {
    t,
    fechaDesde,
    fechaHasta,
    setFechaDesde,
    setFechaHasta,
    clientes,
    filtroClienteId,
    setFiltroClienteId,
    estadoOpciones,
    estadoCerrado,
    setEstadoCerrado,
    esSupervisor = false,
    asistentes = [],
    filtroUsuarioId = null,
    setFiltroUsuarioId,
    catalogLoading = false,
    catalogLoadingText,
    tiposTarea,
    filtroTipoTareaId,
    setFiltroTipoTareaId,
    hideCliente = false,
    dateFieldIds,
  } = options

  const loadingText = catalogLoadingText ?? t('catalog.loading')
  const noData = catalogLoading ? loadingText : undefined

  const fields: ProcessFilterFieldDescriptor[] = [
    {
      kind: 'date',
      id: dateFieldIds?.desde ?? 'fechaDesde',
      label: t('partes.common.desde'),
      value: fechaDesde,
      dateSerializationFormat,
      onValueChanged: (value) => {
        const iso = isoFromFilterDate(value)
        if (iso) {
          setFechaDesde(iso)
        }
      },
    },
    {
      kind: 'date',
      id: dateFieldIds?.hasta ?? 'fechaHasta',
      label: t('partes.common.hasta'),
      value: fechaHasta,
      dateSerializationFormat,
      onValueChanged: (value) => {
        const iso = isoFromFilterDate(value)
        if (iso) {
          setFechaHasta(iso)
        }
      },
    },
  ]

  if (!hideCliente) {
    fields.push({
      kind: 'select',
      id: 'filtroCliente',
      label: catalogLoading
        ? `${t('partes.informe.filtro.cliente')} (${loadingText})`
        : t('partes.informe.filtro.cliente'),
      value: filtroClienteId,
      dataSource: clientes,
      valueExpr: 'id',
      displayExpr: catalogDisplay,
      noDataText: noData,
      onValueChanged: (value) => setFiltroClienteId((value as number | null) ?? null),
      minWidth: 200,
    })
  }

  if (esSupervisor && setFiltroUsuarioId) {
    fields.push({
      kind: 'select',
      id: 'filtroAsistente',
      label: catalogLoading
        ? `${t('partes.informe.filtro.asistente')} (${loadingText})`
        : t('partes.informe.filtro.asistente'),
      value: filtroUsuarioId,
      dataSource: asistentes,
      valueExpr: 'id',
      displayExpr: catalogDisplay,
      noDataText: noData,
      onValueChanged: (value) => setFiltroUsuarioId((value as number | null) ?? null),
      minWidth: 200,
    })
  }

  if (tiposTarea && setFiltroTipoTareaId) {
    fields.push({
      kind: 'select',
      id: 'filtroTipoTarea',
      label: catalogLoading
        ? `${t('partes.informe.filtro.tipoTarea')} (${loadingText})`
        : t('partes.informe.filtro.tipoTarea'),
      value: filtroTipoTareaId ?? null,
      dataSource: tiposTarea,
      valueExpr: 'id',
      displayExpr: (item) => {
        if (!item || typeof item !== 'object') {
          return ''
        }
        const row = item as CatalogRow
        return `${String(row.code ?? '')} — ${String(row.descripcion ?? '')}`
      },
      noDataText: noData,
      onValueChanged: (value) => setFiltroTipoTareaId((value as number | null) ?? null),
      minWidth: 220,
    })
  }

  fields.push({
    kind: 'select',
    id: 'filtroEstadoCerrado',
    label: t('partes.informe.filtro.estadoCerrado'),
    value: estadoCerrado,
    dataSource: estadoOpciones,
    valueExpr: 'id',
    displayExpr: 'text',
    showClearButton: false,
    searchEnabled: false,
    onValueChanged: (value) =>
      setEstadoCerrado((value as 'todas' | 'abiertas' | 'cerradas') ?? 'todas'),
    minWidth: 160,
  })

  return fields
}