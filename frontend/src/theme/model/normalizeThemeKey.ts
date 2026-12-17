import { defaultEmpresaTheme, normalizeThemeFromApi } from '@paqsuite/react-core'

const legacyThemeAliases: Record<string, string> = {
  default: 'generic.light',
  light: 'generic.light',
  dark: 'generic.dark',
}

/** Legacy stock / alias → clave aceptada por `normalizeThemeFromApi`. */
export function normalizeThemeKey(theme: string | null | undefined): string {
  if (theme === undefined || theme === null || theme.trim() === '') {
    return defaultEmpresaTheme
  }

  const trimmedTheme = theme.trim()
  const resolvedTheme = legacyThemeAliases[trimmedTheme] ?? trimmedTheme

  try {
    const paqsuite = normalizeThemeFromApi(resolvedTheme)
    if (paqsuite.startsWith('paqsuite.')) {
      return paqsuite
    }
  } catch {
    // ignore — fallback abajo
  }

  return defaultEmpresaTheme
}

/** Conserva claves canónicas `paqsuite.*` (24 apariencias GEN-19). */
export function resolveSessionThemeKey(theme: string | null | undefined): string {
  const trimmed = theme?.trim() ?? ''
  if (trimmed.startsWith('paqsuite.')) {
    return trimmed
  }
  return normalizeThemeKey(theme)
}

export function resolveInitialTheme(sessionTheme: string | null | undefined): string {
  return resolveSessionThemeKey(sessionTheme)
}