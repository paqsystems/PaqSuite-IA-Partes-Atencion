import dxDataGrid from 'devextreme/ui/data_grid'

declare global {
  interface Window {
    __paqE2eGrid?: {
      groupByDataField: (gridHostTestId: string, dataField: string) => void
      setColumnVisible: (gridHostTestId: string, dataField: string, visible: boolean) => void
      clearGrouping: (gridHostTestId: string) => void
      setColumnFilterValue: (gridHostTestId: string, dataField: string, value: string) => void
    }
  }
}

function getGridInstance(gridHostTestId: string) {
  const root = document.querySelector(`[data-testid="${gridHostTestId}"]`)
  const gridEl = root?.querySelector('[data-testid="processDataGrid"]')
  if (!gridEl) {
    throw new Error(`processDataGrid not found under ${gridHostTestId}`)
  }
  const instance = dxDataGrid.getInstance(gridEl as Element)
  if (!instance) {
    throw new Error('dxDataGrid instance not found')
  }
  return instance
}

window.__paqE2eGrid = {
  groupByDataField(gridHostTestId, dataField) {
    getGridInstance(gridHostTestId).columnOption(dataField, 'groupIndex', 0)
  },
  setColumnVisible(gridHostTestId, dataField, visible) {
    getGridInstance(gridHostTestId).columnOption(dataField, 'visible', visible)
  },
  clearGrouping(gridHostTestId) {
    getGridInstance(gridHostTestId).clearGrouping()
  },
  setColumnFilterValue(gridHostTestId, dataField, value) {
    const instance = getGridInstance(gridHostTestId)
    instance.columnOption(dataField, 'filterValue', value)
    instance.refresh()
  },
}