import './init-devextreme-license'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { I18nextProvider } from 'react-i18next'
import {
  bootstrapApiBaseUrl,
  isNativeApp,
} from '@paqsuite/react-core'
import '@paqsuite/react-core/paq.css'
import '@paqsuite/react-core/auth.css'
import '@paqsuite/react-core/shell.css'
import { AppRouter } from './app/AppRouter.tsx'
import { ThemeProvider } from './app/providers/ThemeProvider'
import { installApiAuthFetch } from './features/auth/installApiAuthFetch'
import { resolveWebApiBaseUrl } from './features/auth/resolveWebApiBaseUrl'
import { installCapacitorPreferencesAdapter } from './features/auth/installCapacitorPreferencesAdapter'
import { bootstrapPlatformCliente } from './features/auth/platformContext'
import { EMPRESA_THEME_DEFAULT } from './features/admin/security/empresaThemeCatalog'
import { bootstrapDevExtremeThemeBeforeMount } from './theme/devExtremeThemeSwitcher'
import i18n from './i18n/i18n'
import './index.css'
import './features/partes/mobile/partesMobileProcess.css'

if (import.meta.env.VITE_PAQ_E2E_GRID_HOOKS === '1') {
  void import('./testing/paqE2eGridHooks')
}

async function bootstrap(): Promise<void> {
  // GEN-19: persiste `{cliente}` vía `bootstrapClienteFromWindow` (dentro de bootstrapPlatformCliente) antes del Router.
  bootstrapPlatformCliente()
  await installCapacitorPreferencesAdapter()
  await bootstrapApiBaseUrl({
    envBaseUrl: resolveWebApiBaseUrl(import.meta.env.VITE_API_BASE_URL),
    projectSlug: 'partesatencion',
    isNative: isNativeApp(),
  })
  installApiAuthFetch()
  await bootstrapDevExtremeThemeBeforeMount(EMPRESA_THEME_DEFAULT)

  if (isNativeApp()) {
    document.documentElement.classList.add('pq-native-app')
  }

  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <I18nextProvider i18n={i18n}>
        <ThemeProvider>
          <AppRouter />
        </ThemeProvider>
      </I18nextProvider>
    </StrictMode>,
  )
}

void bootstrap()
