import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const dir = dirname(fileURLToPath(import.meta.url))
const srcRoot = join(dir, '../..')

describe('GEN-19 host wiring PA-09 / PA-10', () => {
  it('platformContext termina en bootstrapClienteFromWindow y usa buildPlatformHeaders', () => {
    const source = readFileSync(join(dir, 'platformContext.ts'), 'utf8')
    expect(source).toContain('bootstrapClienteFromWindow')
    expect(source).toContain('buildPlatformHeaders')
  })

  it('main.tsx persiste cliente antes de createRoot', () => {
    const source = readFileSync(join(srcRoot, 'main.tsx'), 'utf8')
    const bootstrapIdx = source.indexOf('bootstrapPlatformCliente()')
    const rootIdx = source.indexOf('createRoot(document')
    expect(bootstrapIdx).toBeGreaterThan(-1)
    expect(rootIdx).toBeGreaterThan(bootstrapIdx)
  })

  it('ShellPage reaplica tema solo si cambia la clave de apariencia', () => {
    const source = readFileSync(join(dir, 'ShellPage.tsx'), 'utf8')
    expect(source).toContain('committedThemeKey')
    expect(source).not.toContain('[session?.activeCompanyId, session?.empresas]')
  })

  it('ShellPage O1: applyPartesAppearance, bridge tokens y footer regla 46', () => {
    const source = readFileSync(join(dir, 'ShellPage.tsx'), 'utf8')
    expect(source).toContain('applyPartesAppearance')
    expect(source).toContain('syncPsShellBridgeTokens')
    expect(source).toContain('empresa: tenantCode')
    expect(source).toContain('cliente: installationLabel')
    expect(source).toContain('installationName')
  })

  it('main.tsx bootstraps tema desde sesión almacenada', () => {
    const source = readFileSync(join(srcRoot, 'main.tsx'), 'utf8')
    expect(source).toContain('getAuthSession')
    expect(source).toContain('resolveSessionThemeKey')
    expect(source).toContain('applyPartesAppearance')
  })

  it('ShellPage abre procesos con openShellProcess y no delega openInNewTab al SDK', () => {
    const source = readFileSync(join(dir, 'ShellPage.tsx'), 'utf8')
    expect(source).toContain('openShellProcess')
    expect(source).toContain('openInNewTab={false}')
    expect(source).toContain('readOpenInNewTabPreference')
  })

  it('ShellPage O2: migas GEN-07 (5.C1)', () => {
    const source = readFileSync(join(dir, 'ShellPage.tsx'), 'utf8')
    expect(source).toContain('resolveShellHeaderCrumb')
    expect(source).toContain('ShellHeaderCrumb')
    expect(source).toContain('navigationCrumb')
  })

  it('ShellPage: marca GEN-101 (product.title + ShellBrand + chip PaqSuite)', () => {
    const source = readFileSync(join(dir, 'ShellPage.tsx'), 'utf8')
    expect(source).toContain('ShellBrand')
    expect(source).toContain('product.title')
    expect(source).toContain('menuSidebarLabelsFromT')
    expect(source).toContain('formatUserMenuAppearanceCaption')
    expect(source).toContain('findProcessRouteByMenuKey')
    expect(source).toContain('activeRouteName={location.pathname}')
    const menuSidebar = readFileSync(
      join(dir, '../partes/PartesMenuSidebar.tsx'),
      'utf8',
    )
    expect(menuSidebar).toContain('storageAppId="partes"')
  })
})
