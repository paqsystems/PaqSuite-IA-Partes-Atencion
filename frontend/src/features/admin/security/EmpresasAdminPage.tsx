import {
  EmpresasAdminPage as EmpresasAdminPageSdk,
  type EmpresaListItem,
} from '@paqsuite/react-core'
import { useCallback } from 'react'
import { getAuthSession, getAuthToken, patchAuthSession } from '../../auth/authSessionStore'
import { buildAuthPlatformHeaders } from '../../auth/platformContext'
import { applyPartesAppearance } from '../../../theme/applyPartesAppearance'

export function EmpresasAdminPage() {
  const previewTheme = useCallback((themeKey: string) => {
    void applyPartesAppearance(themeKey)
  }, [])

  const restoreTheme = useCallback((themeKey: string) => {
    void applyPartesAppearance(themeKey)
  }, [])

  const handleEmpresaSaved = useCallback((item: EmpresaListItem) => {
    const session = getAuthSession()
    if (session) {
      patchAuthSession({
        theme: item.theme,
        empresas: session.empresas.map((empresa) =>
          Number(empresa.id) === Number(item.id)
            ? {
                ...empresa,
                nombreEmpresa: item.nombreEmpresa,
                theme: item.theme,
              }
            : empresa,
        ),
      })
    }
    void applyPartesAppearance(item.theme)
  }, [])

  return (
    <div data-testid="adminEmpresasPage">
      <EmpresasAdminPageSdk
        accessToken={getAuthToken()}
        platform={buildAuthPlatformHeaders()}
        i18nNamespace="common"
        tenancyMode="single"
        onPreviewTheme={previewTheme}
        onRestoreCommittedTheme={restoreTheme}
        onEmpresaSaved={handleEmpresaSaved}
      />
    </div>
  )
}
