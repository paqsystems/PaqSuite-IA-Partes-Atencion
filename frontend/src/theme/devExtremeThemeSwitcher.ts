import { defaultEmpresaTheme } from '@paqsuite/react-core'

import { applyPartesAppearance, resolvePaqsuiteThemeKey } from './applyPartesAppearance'
import { resolveSessionThemeKey } from './model/normalizeThemeKey'

export type ApplyDevExtremeThemeOptions = {
  /** @deprecated O1: `applyPsAppearance` no requiere reload por grupo DX. */
  reloadOnGroupChange?: boolean
}

/**
 * Puente legacy → `applyPartesAppearance` (GEN-19).
 * Mantener el export para callers existentes hasta limpiar imports directos.
 */
export function applyDevExtremeTheme(
  theme: string | null | undefined,
  _options: ApplyDevExtremeThemeOptions = {},
): Promise<{ theme: string; reloaded: boolean }> {
  const resolved = resolvePaqsuiteThemeKey(theme)
  return applyPartesAppearance(resolved).then(() => ({ theme: resolved, reloaded: false }))
}

export function resolveEmpresaThemeKey(theme: string | null | undefined): string {
  return resolvePaqsuiteThemeKey(theme)
}

/** @deprecated O1: sin reload pendiente en sessionStorage. */
export function consumePendingEmpresaTheme(): string | null {
  return null
}

export function getActiveEmpresaThemeFromSession(input: {
  activeCompanyId?: number
  empresas: Array<{ id: number; theme?: string | null }>
}): string {
  const activeId = input.activeCompanyId
  const match =
    (activeId !== undefined ? input.empresas.find((empresa) => empresa.id === activeId) : undefined) ??
    input.empresas[0]
  return resolveSessionThemeKey(match?.theme ?? defaultEmpresaTheme)
}

export async function bootstrapDevExtremeThemeBeforeMount(
  theme: string = defaultEmpresaTheme,
): Promise<string> {
  const resolved = resolvePaqsuiteThemeKey(theme)
  await applyPartesAppearance(resolved)
  return resolved
}