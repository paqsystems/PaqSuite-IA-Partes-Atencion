import { applyPsAppearance, defaultEmpresaTheme, normalizeThemeFromApi } from '@paqsuite/react-core'

/**
 * Único camino de apariencia del host. Delega en el SDK (`data-ps-theme`,
 * `data-ps-density`, tema DevExtreme y tokens `--ps-*` / `--pq-*`).
 */
export async function applyPartesAppearance(
  themeKey: string | null | undefined,
): Promise<void> {
  const paqsuiteTheme = normalizeThemeFromApi(themeKey)
  await applyPsAppearance(paqsuiteTheme)
}

export function resolveEmpresaThemeKey(theme: string | null | undefined): string {
  return normalizeThemeFromApi(theme)
}

export function getActiveEmpresaThemeFromSession(input: {
  activeCompanyId?: number
  empresas: Array<{ id: number; theme?: string | null }>
}): string {
  const activeId = input.activeCompanyId
  const match =
    (activeId !== undefined ? input.empresas.find((empresa) => empresa.id === activeId) : undefined) ??
    input.empresas[0]
  return resolveEmpresaThemeKey(match?.theme)
}

export async function bootstrapDevExtremeThemeBeforeMount(
  theme: string = defaultEmpresaTheme,
): Promise<string> {
  const paqsuiteTheme = normalizeThemeFromApi(theme)
  await applyPsAppearance(paqsuiteTheme)
  return paqsuiteTheme
}
