import { describe, expect, it } from 'vitest'
import { defaultEmpresaTheme } from '@paqsuite/react-core'
import { normalizeThemeKey, resolveSessionThemeKey } from './normalizeThemeKey'

describe('resolveSessionThemeKey', () => {
  it('conserva claves paqsuite sin re-mapear', () => {
    expect(resolveSessionThemeKey('paqsuite.burgundy.generic')).toBe('paqsuite.burgundy.generic')
  })

  it('normaliza stock legacy a paqsuite', () => {
    expect(resolveSessionThemeKey('generic.darkviolet')).toBe('paqsuite.violet.generic')
  })

  it('normalizeThemeKey cae al default si es desconocida', () => {
    expect(normalizeThemeKey('no-existe')).toBe(defaultEmpresaTheme)
  })

  it('conserva tres apariencias distintas del catálogo (TR-CA-03 lógica)', () => {
    const keys = [
      'paqsuite.light.generic',
      'paqsuite.violet.generic',
      'paqsuite.burgundy.material',
    ]
    for (const key of keys) {
      expect(resolveSessionThemeKey(key)).toBe(key)
    }
  })
})