import { setApiUnauthorizedHandler } from '@paqsuite/react-core'
import type { AuthSession, PartesSessionContext } from './authTypes'
import { meRequest } from './authApi'
import {
  clearAuthSession,
  getAuthToken,
  invalidateSessionIfClienteMismatch,
  isAuthenticated,
  patchAuthSession,
} from './authSessionStore'
import { resolvePlatformCliente } from './platformContext'
import { startIdleSession, stopIdleSession } from './idleSessionService'
import { applyPartesAppearance } from '../../theme/applyPartesAppearance'
import { EMPRESA_THEME_DEFAULT } from '../admin/security/empresaThemeCatalog'

type NavigateFn = (path: string) => void

let navigateRef: NavigateFn | undefined

export function registerAuthNavigator(navigate: NavigateFn): void {
  navigateRef = navigate
}

export function expireSession(reason: 'idle' | 'unauthorized' = 'idle'): void {
  if (!isAuthenticated()) {
    return
  }

  const cliente = resolvePlatformCliente()
  stopIdleSession()
  clearAuthSession()
  void applyPartesAppearance(EMPRESA_THEME_DEFAULT)
  const params = new URLSearchParams({ expired: '1', reason })
  if (cliente) {
    params.set('cliente', cliente)
  }
  navigateRef?.(`/login?${params.toString()}`)
}

export function bootstrapAuthenticatedSession(session: AuthSession): void {
  startIdleSession({
    minutosWeb: session.minutosWeb,
    onExpire: () => expireSession('idle'),
  })
}

export function restoreSessionOnBoot(): void {
  const cliente = resolvePlatformCliente()
  if (invalidateSessionIfClienteMismatch(cliente)) {
    return
  }

  if (!getAuthToken()) {
    return
  }

  startIdleSession({
    onExpire: () => expireSession('idle'),
  })

  void refreshPartesProfileFromMe()
}

async function refreshPartesProfileFromMe(): Promise<void> {
  const result = await meRequest()
  if (!result) {
    return
  }

  if (result.kind === 'envelopeError') {
    const respuesta = result.envelope.respuesta
    if (
      result.httpStatus === 403 &&
      (respuesta === 'partes.auth.noFunctionalProfile' ||
        respuesta === 'partes.auth.inconsistentProfile')
    ) {
      expireSession('unauthorized')
    }
    return
  }

  if (result.kind === 'ok') {
    const resultado = result.envelope.resultado as Record<string, unknown>
    const partes = resultado.partes as PartesSessionContext | undefined
    const patch: Parameters<typeof patchAuthSession>[0] = {}
    if (partes) {
      patch.partes = partes
    }
    if (typeof resultado.theme === 'string') {
      patch.theme = resultado.theme
    }
    if (typeof resultado.installationName === 'string') {
      patch.installationName = resultado.installationName
    }
    if (Array.isArray(resultado.empresas)) {
      patch.empresas = resultado.empresas as typeof patch.empresas
    }
    if (Object.keys(patch).length > 0) {
      patchAuthSession(patch)
    }
  }
}

export function setupUnauthorizedHandler(): () => void {
  setApiUnauthorizedHandler(() => {
    expireSession('unauthorized')
  })

  return () => {
    setApiUnauthorizedHandler(undefined)
    stopIdleSession()
  }
}

export async function logoutAndRedirect(): Promise<void> {
  const cliente = resolvePlatformCliente()
  stopIdleSession()
  clearAuthSession()
  void applyPartesAppearance(EMPRESA_THEME_DEFAULT)
  const params = new URLSearchParams()
  if (cliente) {
    params.set('cliente', cliente)
  }
  const query = params.toString()
  navigateRef?.(query ? `/login?${query}` : '/login')
}
