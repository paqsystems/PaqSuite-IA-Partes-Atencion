import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

describe('CargaDiariaPage toolbar Excel', () => {
  it('carga el período completo (pageSize 0) y usa totales GEN-11 fullPeriodTotals', () => {
    const source = readFileSync(
      join(dirname(fileURLToPath(import.meta.url)), 'CargaDiariaPage.tsx'),
      'utf8',
    )
    expect(source).toMatch(/PARTES_TAREA_LIST_FETCH_ALL/)
    expect(source).toMatch(/fullPeriodTotals/)
    expect(source).toMatch(/PARTES_CARGA_FULL_PERIOD_COLUMNS/)
    expect(source).not.toMatch(/masivoGridLoadOptionsToQuery/)
  })

  it('no remonta exportEnabled según filas o loading', () => {
    const source = readFileSync(
      join(dirname(fileURLToPath(import.meta.url)), 'CargaDiariaPage.tsx'),
      'utf8',
    )
    expect(source).not.toMatch(/exportEnabled=\{rows\.length/)
    expect(source).not.toMatch(/exportEnabled=\{[^}]*loading/)
  })
})