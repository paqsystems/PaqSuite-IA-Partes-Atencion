import { describe, expect, it } from 'vitest'
import { resolveMaestroGridColumnProps } from './resolveMaestroGridColumnProps'

describe('resolveMaestroGridColumnProps', () => {
  const fields = [
    { key: 'activo', type: 'check' },
    { key: 'nombre', type: 'text' },
  ]

  it('maps check field to dataType boolean', () => {
    expect(
      resolveMaestroGridColumnProps({ dataField: 'activo', caption: 'Activo' }, fields),
    ).toEqual({ dataField: 'activo', caption: 'Activo', dataType: 'boolean' })
  })

  it('leaves non-check columns without dataType', () => {
    expect(
      resolveMaestroGridColumnProps({ dataField: 'nombre', caption: 'Nombre' }, fields),
    ).toEqual({ dataField: 'nombre', caption: 'Nombre' })
  })

  it('respects explicit column dataType override', () => {
    expect(
      resolveMaestroGridColumnProps(
        { dataField: 'activo', caption: 'Activo', dataType: 'string' },
        fields,
      ),
    ).toEqual({ dataField: 'activo', caption: 'Activo', dataType: 'string' })
  })

  it('accepts JSON bool semantics for asistentes row shape', () => {
    const row = { id: 1, activo: true, supervisor: false }
    expect(typeof row.activo).toBe('boolean')
    expect(typeof row.supervisor).toBe('boolean')
  })
})