import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { defaultEmpresaTheme, empresaThemeKeys } from '@paqsuite/react-core'
import { EMPRESA_THEME_DEFAULT } from '../features/admin/security/empresaThemeCatalog'
import { resolveEmpresaThemeKey } from './devExtremeThemeSwitcher'

const switcherSource = readFileSync(
  join(dirname(fileURLToPath(import.meta.url)), 'devExtremeThemeSwitcher.ts'),
  'utf8',
)

describe('resolveEmpresaThemeKey (SDK A1)', () => {
  it('normaliza stock DX a clave paqsuite', () => {
    expect(resolveEmpresaThemeKey('generic.darkviolet')).toBe('paqsuite.violet.generic')
    expect(resolveEmpresaThemeKey('material.purple.light')).toBe('paqsuite.rose.material')
  })

  it('acepta clave paqsuite del catálogo', () => {
    expect(resolveEmpresaThemeKey('paqsuite.burgundy.generic')).toBe('paqsuite.burgundy.generic')
  })

  it('cae al default del SDK si es desconocida', () => {
    expect(resolveEmpresaThemeKey('no-existe')).toBe(defaultEmpresaTheme)
    expect(EMPRESA_THEME_DEFAULT).toBe(defaultEmpresaTheme)
  })

  it('catálogo host alineado al SDK (24 apariencias)', () => {
    expect(empresaThemeKeys.length).toBe(24)
  })

  it('delega la apariencia en applyPsAppearance y no carga temas DX a mano', () => {
    expect(switcherSource).toContain('applyPsAppearance')
    expect(switcherSource).toContain('applyPartesAppearance')
    expect(switcherSource).not.toContain('themes.current')
    expect(switcherSource).not.toContain('themes.init')
    expect(switcherSource).not.toContain('dx-theme')
    expect(switcherSource).not.toContain('applyShellTokens')
    expect(switcherSource).not.toContain('empresaThemeCssUrls')
  })
})
