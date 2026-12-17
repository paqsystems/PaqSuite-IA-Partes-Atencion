import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const partesDir = dirname(fileURLToPath(import.meta.url))
const adminDir = join(partesDir, '../admin/security')

/** Inventario T0 TR O3 — grillas con cableado GEN-11 host. */
const o3ProcessGridPages = [
  'maestros/MaestroCrudPage.tsx',
  'maestros/ClienteTiposTareaPage.tsx',
  'informes/PartesConsultasPages.tsx',
  'informes/PaqueteHorasPage.tsx',
  'informes/PartesDashboardPage.tsx',
  'carga/CargaDiariaPage.tsx',
  'carga/CargaPaquetesPage.tsx',
  'masivo/ProcesoMasivoPage.tsx',
] as const

describe('GEN-101 O3 ProcessDataGrid host', () => {
  it.each(o3ProcessGridPages)('%s usa hook platform y remount locale en grilla', (relative) => {
    const source = readFileSync(join(partesDir, relative), 'utf8')
    expect(source).toContain('usePartesAuthPlatformHeaders')
    expect(source).not.toMatch(/platform=\{buildAuthPlatformHeaders\(\)\}/)
    expect(source).toMatch(/key=\{`[^`]*\$\{i18n\.language\}/)
  })

  it('MaestroCrudPage infiere booleanos vía resolveMaestroGridColumnProps', () => {
    const source = readFileSync(join(partesDir, 'maestros/MaestroCrudPage.tsx'), 'utf8')
    expect(source).toContain('resolveMaestroGridColumnProps')
    expect(source).toContain('dataType={props.dataType}')
    expect(source).not.toMatch(/ProcessDataGrid[\s\S]*loading=\{loading\}/)
    expect(source).toContain('<LoadPanel')
  })

  it('PartesConsultasPages no deja platform memo con deps vacías', () => {
    const source = readFileSync(join(partesDir, 'informes/PartesConsultasPages.tsx'), 'utf8')
    expect(source).not.toContain('useMemo(() => buildAuthPlatformHeaders(), [])')
  })

  it('partesUsuariosAdminPage conserva booleanos y gridId O3', () => {
    const source = readFileSync(join(adminDir, 'partesUsuariosAdminPage.tsx'), 'utf8')
    expect(source).toContain('dataType="boolean"')
    expect(source).toContain('gridId="partesAdminUsuarios"')
    expect(source).toMatch(/key=\{`partesAdminUsuarios-\$\{i18n\.language\}`\}/)
  })
})