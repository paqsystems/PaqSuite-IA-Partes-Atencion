import { isNativeApp } from '@paqsuite/react-core'
import { Navigate, Outlet, useOutletContext } from 'react-router-dom'
import { getAuthSession } from '../auth/authSessionStore'
import type { ShellOutletContext } from '../auth/shellI18n'

/** AC-10: deniega maestros a cliente funcional y a native. */
export function RequirePartesMaestrosAccess() {
  const shellContext = useOutletContext<ShellOutletContext | undefined>()
  const session = getAuthSession()
  if (isNativeApp() || session?.partes?.tipoFuncional === 'cliente') {
    return <Navigate to="/dashboard" replace />
  }
  return <Outlet context={shellContext} />
}
