import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const authDir = dirname(fileURLToPath(import.meta.url))
const partesDir = join(authDir, '../partes')

describe('CC-PQ-21 shell UI profesional — cableado host', () => {
  it('ShellPage usa ShellEmpresaChip y footer con empresa (tenant) distinto de cliente', () => {
    const source = readFileSync(join(authDir, 'ShellPage.tsx'), 'utf8')
    expect(source).toContain('useEmpresaAppearanceBridge')
    expect(source).toContain('ShellEmpresaChip')
    expect(source).toContain('empresaChipLabel')
    expect(source).toContain('empresaSlot=')
    expect(source).toContain('empresa: cliente')
    expect(source).toContain('cliente: empresaNombre')
    expect(source).not.toMatch(/languageSlot=\{\s*\n\s*<div style=\{\{ display: 'flex'/)
    expect(source).not.toMatch(/avatarSlot=\{\s*\n\s*<div style=\{\{ display: 'flex'/)
  })

  it('ShellPage pasa ruta activa al menú para resaltado SDK', () => {
    const source = readFileSync(join(authDir, 'ShellPage.tsx'), 'utf8')
    expect(source).toContain('useLocation')
    expect(source).toContain('activeRouteName={location.pathname}')
  })

  it('PartesMenuSidebar persiste presentación y reenvía activeRouteName', () => {
    const source = readFileSync(join(partesDir, 'PartesMenuSidebar.tsx'), 'utf8')
    expect(source).toContain('storageAppId="partes"')
    expect(source).toContain('activeRouteName={activeRouteName}')
  })

  it('shellI18n cablea marca y pie del sidebar (GEN-07)', () => {
    const source = readFileSync(join(authDir, 'shellI18n.ts'), 'utf8')
    expect(source).toContain("title: 'menu.sidebarBrandTitle'")
    expect(source).toContain("expandSidebarFromRail: 'menu.expandSidebarFromRail'")
  })
})