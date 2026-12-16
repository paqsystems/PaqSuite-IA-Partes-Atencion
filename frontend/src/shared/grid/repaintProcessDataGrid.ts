import dxDataGrid from 'devextreme/ui/data_grid'

/** `ProcessDataGrid` del SDK no reenvía ref; repintar vía instancia DOM (pie remoto, layouts). */
export function repaintProcessDataGridWithin(hostTestId: string) {
  const root = document.querySelector(`[data-testid="${hostTestId}"]`)
  const gridEl = root?.querySelector('[data-testid="processDataGrid"]')
  if (!gridEl) {
    return
  }
  const instance = dxDataGrid.getInstance(gridEl as Element) as dxDataGrid | undefined
  if (!instance) {
    return
  }
  // `refresh()` recarga CustomStore (bucle con summaryEpoch); `repaint` solo repinta pie/filas visibles.
  if (typeof instance.repaint === 'function') {
    instance.repaint()
  } else {
    instance.updateDimensions()
  }
}