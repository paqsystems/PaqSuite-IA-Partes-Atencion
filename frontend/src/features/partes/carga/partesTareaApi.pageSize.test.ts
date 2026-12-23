import { describe, expect, it } from 'vitest'
import { PARTES_TAREA_LIST_FETCH_ALL, resolveTareaListPageSize } from './partesTareaApi'

describe('resolveTareaListPageSize', () => {
  it('mantiene 0 como todas las filas del filtro', () => {
    expect(resolveTareaListPageSize(0)).toBe(0)
    expect(PARTES_TAREA_LIST_FETCH_ALL).toBe(0)
  })

  it('default 50 solo cuando pageSize no se envia', () => {
    expect(resolveTareaListPageSize(undefined)).toBe(50)
    expect(resolveTareaListPageSize(20)).toBe(20)
  })
})
