import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

describe('CargaDiariaPage toolbar Excel', () => {
  it('usa paginación remota (CustomStore) y no el hotfix pageSize 0', () => {
    const source = readFileSync(
      join(dirname(fileURLToPath(import.meta.url)), 'CargaDiariaPage.tsx'),
      'utf8',
    )
    expect(source).toMatch(/CustomStore/)
    expect(source).toMatch(/remoteOperations/)
    expect(source).toMatch(/masivoGridLoadOptionsToQuery/)
    expect(source).toMatch(/sorting/)
    expect(source).not.toMatch(/PARTES_TAREA_LIST_FETCH_ALL/)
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