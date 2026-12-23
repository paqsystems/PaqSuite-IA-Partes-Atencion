import { describe, expect, it, vi } from 'vitest'
import {
  cargaGridHasSavedColumnFilters,
  repairCargaDiariaGridAfterLayout,
  sanitizeCargaDiariaLayoutState,
  stripSavedGroupingFromCargaGrid,
} from './cargaDiariaGridLayout'

describe('sanitizeCargaDiariaLayoutState', () => {
  it('elimina groupIndex y filtros de columnas del state guardado', () => {
    const raw = {
      columns: [
        { dataField: 'clienteNombre', groupIndex: 0, filterValue: 'X' },
        { dataField: 'fecha', filterValues: ['2026-01-01'] },
      ],
      grouping: { autoExpandAll: true },
      filterValue: ['and', ['fecha', '=', '2026-01-01']],
    }
    const cleaned = sanitizeCargaDiariaLayoutState(raw)
    expect(cleaned.columns).toEqual([{ dataField: 'clienteNombre' }, { dataField: 'fecha' }])
    expect(cleaned.grouping).toBeUndefined()
    expect(cleaned.filterValue).toBeUndefined()
  })
})

describe('stripSavedGroupingFromCargaGrid', () => {
  it('limpia groupIndex y clearGrouping cuando la plantilla guardó agrupación', () => {
    const clearGrouping = vi.fn()
    const columnOption = vi.fn((field: string, option: string, ...rest: unknown[]) => {
      if (option === 'groupIndex' && rest.length > 0) {
        return undefined
      }
      if (option === 'groupIndex') {
        return field === 'clienteNombre' ? 0 : undefined
      }
      return undefined
    })
    const instance = {
      getVisibleColumns: () => [{ dataField: 'clienteNombre' }, { dataField: 'fecha' }],
      columnOption,
      clearGrouping,
      beginUpdate: vi.fn(),
      endUpdate: vi.fn(),
    }

    expect(stripSavedGroupingFromCargaGrid(instance as never)).toBe(true)
    expect(columnOption).toHaveBeenCalledWith('clienteNombre', 'groupIndex', undefined)
    expect(clearGrouping).toHaveBeenCalled()
  })

  it('no hace nada si no hay agrupación', () => {
    const clearGrouping = vi.fn()
    const instance = {
      getVisibleColumns: () => [{ dataField: 'fecha' }],
      columnOption: () => undefined,
      clearGrouping,
      beginUpdate: vi.fn(),
      endUpdate: vi.fn(),
    }
    expect(stripSavedGroupingFromCargaGrid(instance as never)).toBe(false)
    expect(clearGrouping).not.toHaveBeenCalled()
  })
})

describe('repairCargaDiariaGridAfterLayout', () => {
  it('limpia filtros de columnas persistidos en plantilla', () => {
    const clearFilter = vi.fn()
    const columnOption = vi.fn((field: string, option: string) => {
      if (field === 'usuarioCode' && option === 'filterValue') {
        return 'MB'
      }
      return undefined
    })
    const instance = {
      getVisibleColumns: () => [{ dataField: 'usuarioCode' }],
      columnOption,
      clearFilter,
      beginUpdate: vi.fn(),
      endUpdate: vi.fn(),
    }
    expect(cargaGridHasSavedColumnFilters(instance as never)).toBe(true)
    expect(repairCargaDiariaGridAfterLayout(instance as never)).toBe(true)
    expect(clearFilter).toHaveBeenCalled()
  })
})