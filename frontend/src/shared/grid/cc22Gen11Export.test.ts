import { describe, expect, it } from 'vitest'
import { buildGridExportFileName } from '../../../node_modules/@paqsuite/react-core/src/ui/grid/exportDataGridExcel'

describe('CC PQ #22 — export Excel GEN-11', () => {
  it('buildGridExportFileName genera .xlsx con slug de proceso', () => {
    const name = buildGridExportFileName('partes.masivo')
    expect(name).toMatch(/^partes-masivo_\d{8}_\d{4}\.xlsx$/)
  })
})