import type dxDataGrid from 'devextreme/ui/data_grid'

/**
 * Limpia agrupación y filtros de grilla persistidos en plantilla GEN-11.
 * Los filtros de cabecera (fechas/asistente) viven fuera del grid; los del layout vacían filas con total incoherente.
 */
export function sanitizeCargaDiariaLayoutState(
  state: Record<string, unknown>,
): Record<string, unknown> {
  const next = { ...state }
  const columns = next.columns
  if (Array.isArray(columns)) {
    next.columns = columns.map((col) => {
      if (!col || typeof col !== 'object') {
        return col
      }
      const c = { ...(col as Record<string, unknown>) }
      delete c.groupIndex
      delete c.groupInterval
      delete c.filterValue
      delete c.filterValues
      delete c.selectedFilterOperation
      return c
    })
  }
  delete next.grouping
  delete next.filterValue
  const filterPanel = next.filterPanel
  if (filterPanel && typeof filterPanel === 'object') {
    const fp = { ...(filterPanel as Record<string, unknown>) }
    delete fp.filterValue
    next.filterPanel = fp
  }
  return next
}

/** Quita agrupación persistida en plantilla GEN-11 para forzar filas de detalle (`keyExpr: id`). */
export function stripSavedGroupingFromCargaGrid(instance: dxDataGrid): boolean {
  const columns = instance.getVisibleColumns?.() ?? []
  let hadGrouping = false
  instance.beginUpdate()
  try {
    for (const col of columns) {
      const field = col.dataField
      if (!field) {
        continue
      }
      const groupIndex = instance.columnOption(field, 'groupIndex') as number | undefined
      if (groupIndex != null) {
        instance.columnOption(field, 'groupIndex', undefined)
        hadGrouping = true
      }
    }
    if (hadGrouping && typeof instance.clearGrouping === 'function') {
      instance.clearGrouping()
    }
  } finally {
    instance.endUpdate()
  }
  return hadGrouping
}