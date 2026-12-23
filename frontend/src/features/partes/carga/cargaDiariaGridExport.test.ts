import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

describe('CargaDiariaPage toolbar Excel', () => {
  it('carga el período completo (pageSize 0) y un solo pie Sumar horas del período', () => {
    const source = readFileSync(
      join(dirname(fileURLToPath(import.meta.url)), 'CargaDiariaPage.tsx'),
      'utf8',
    )
    expect(source).toMatch(/PARTES_TAREA_LIST_FETCH_ALL/)
    expect(source).toMatch(/defaultTotalItems=\{duracionSummaryItems\}/)
    expect(source).toMatch(/usePartesDuracionHorasSummaryItemsForRemoteGrid/)
    expect(source).not.toMatch(/fullPeriodTotals/)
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