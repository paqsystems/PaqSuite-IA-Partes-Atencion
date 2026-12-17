import { describe, expect, it } from 'vitest'
import { resolvePartesProcessPageIconName } from './partesMenuIconCatalog'

describe('resolvePartesProcessPageIconName', () => {
  it('usa icon_name de la API cuando existe', () => {
    expect(resolvePartesProcessPageIconName('partes_dashboard', 'custom')).toBe('custom')
  })

  it('aplica trendingup para Dashboard sin icon_name (prototipo trend)', () => {
    expect(resolvePartesProcessPageIconName('partes_dashboard', null)).toBe('trendingup')
    expect(resolvePartesProcessPageIconName('partes_dashboard', '')).toBe('trendingup')
  })
})