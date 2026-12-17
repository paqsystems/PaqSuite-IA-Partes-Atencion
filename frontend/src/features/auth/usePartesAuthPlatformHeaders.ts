import { useMemo } from 'react'
import type { BuildPlatformHeadersInput } from '@paqsuite/react-core'
import { getAuthSession } from './authSessionStore'
import { buildAuthPlatformHeaders } from './platformContext'

/** Memo `platform` para `ProcessDataGrid` / SDK — deps alineadas a `ShellPage`. */
export function usePartesAuthPlatformHeaders(): BuildPlatformHeadersInput {
  const session = getAuthSession()
  return useMemo(
    () => buildAuthPlatformHeaders(),
    [session?.activeCompanyId, session?.empresas[0]?.id, session?.tenancy],
  )
}