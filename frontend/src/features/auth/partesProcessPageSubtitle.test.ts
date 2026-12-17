import { describe, expect, it } from 'vitest'
import { menuDescEs } from './productI18nMenuDesc'
import { resolvePartesProcessPageSubtitle } from './partesProcessPageSubtitle'

const t = (key: string, fallback?: string) => menuDescEs[key] ?? fallback ?? key

describe('resolvePartesProcessPageSubtitle', () => {
  it('usa descriptionText de API cuando hay descriptionKey', () => {
    expect(
      resolvePartesProcessPageSubtitle(
        {
          menuKey: 'partes_tipos_cliente',
          descriptionKey: 'menu.desc.partes_tipos_cliente',
          descriptionText: 'Clasificación comercial de los clientes.',
        },
        t,
      ),
    ).toBe('Clasificación comercial de los clientes.')
  })

  it('usa catálogo menu.desc.* si API no trae descripción', () => {
    expect(
      resolvePartesProcessPageSubtitle(
        {
          menuKey: 'partes_tipos_cliente',
          descriptionKey: null,
          descriptionText: null,
        },
        t,
      ),
    ).toBe(menuDescEs['menu.desc.partes_tipos_cliente'])
  })
})