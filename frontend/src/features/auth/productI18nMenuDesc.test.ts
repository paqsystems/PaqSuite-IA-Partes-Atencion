import { describe, expect, it } from 'vitest'
import { productI18nCatalogs } from './productI18n'
import { PARTES_MENU_DESC_CODIGOS } from './productI18nMenuDesc'

const locales = ['es', 'en', 'pt', 'fr', 'it'] as const

describe('menu.desc.* (O2)', () => {
  it('cada proceso con description_key tiene clave en los 5 locales', () => {
    for (const codigo of PARTES_MENU_DESC_CODIGOS) {
      const key = `menu.desc.${codigo}`
      for (const locale of locales) {
        expect(productI18nCatalogs[locale][key], `${locale} ${key}`).toBeTruthy()
      }
    }
  })
})