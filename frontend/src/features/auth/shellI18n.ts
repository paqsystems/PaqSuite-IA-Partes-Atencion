import {
  menuSidebarLabelsFromT as menuSidebarLabelsFromTSdk,
  type LocaleCode,
  type MenuSidebarLabels,
} from '@paqsuite/react-core'
import i18n from '../../i18n/i18n'

export type AppTranslateFn = (key: string, fallback?: string) => string

/** Traductor del host: catálogo producto (`productI18n`) + i18n. */
export function createAppTranslator(
  locale: LocaleCode,
  productCatalog?: Record<string, string>,
): AppTranslateFn {
  return (key: string, fallback?: string) => {
    const productHit = productCatalog?.[key]
    if (productHit) {
      return productHit
    }
    const translated = i18n.t(key, { lng: locale, defaultValue: fallback ?? key })
    if (translated && translated !== key) {
      return String(translated)
    }
    if (fallback) {
      return fallback
    }
    return key
  }
}

/** Re-export SDK — marca lateral PaqSuite (no `product.title`). */
export function menuSidebarLabelsFromT(
  t: (key: string, fallback?: string) => string,
  options?: { menuDisplayMode?: 'operationalOnly' | 'allBranches' },
): MenuSidebarLabels {
  return menuSidebarLabelsFromTSdk(t, options)
}

export type ShellOutletContext = {
  locale: LocaleCode
  t: AppTranslateFn
}