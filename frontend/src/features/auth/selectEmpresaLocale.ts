import { getGuestLocale, normalizeLocale, type LocaleCode } from '@paqsuite/react-core'
import { getAuthSession } from './authSessionStore'

/** Locale activo en `/select-empresa` (sesión o guest, como login). */
export function resolveSelectEmpresaLocale(): LocaleCode {
  const session = getAuthSession()
  return normalizeLocale(session?.user.locale ?? getGuestLocale()) ?? 'es'
}