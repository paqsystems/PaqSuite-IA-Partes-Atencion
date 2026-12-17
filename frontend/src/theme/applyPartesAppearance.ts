import { applyPsAppearance, normalizeThemeFromApi } from '@paqsuite/react-core'

import { normalizeThemeKey, resolveSessionThemeKey } from './model/normalizeThemeKey'

/** Resuelve clave API / preferencias / stock legacy a catálogo canónico `paqsuite.*`. */
export function resolvePaqsuiteThemeKey(themeKey: string | null | undefined): string {
  const trimmed = themeKey?.trim() ?? ''
  if (trimmed.startsWith('paqsuite.')) {
    return trimmed
  }
  const legacyOrStock = normalizeThemeKey(themeKey)
  return normalizeThemeFromApi(legacyOrStock)
}

/** Aplica GEN-19 UI profesional + runtime DevExtreme (oleada O1 Partes). */
export async function applyPartesAppearance(themeKey: string): Promise<void> {
  const paqsuiteTheme = resolvePaqsuiteThemeKey(themeKey)
  await applyPsAppearance(paqsuiteTheme)
}

export { resolveSessionThemeKey }