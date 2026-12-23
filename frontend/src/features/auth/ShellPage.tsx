import { useCallback, useEffect, useMemo, useState, type MouseEvent } from 'react'
import {
  DashboardContainer,
  EmpresaSelectorPage,
  LanguageSelector,
  MenuAuthProvider,
  menuSidebarLabelsFromT,
  ShellLayout,
  ShellBrand,
  ShellHeaderCrumb,
  ShellEmpresaChip,
  ShellHeaderToolbarButton,
  NotificationsBell,
  formatUserMenuAppearanceCaption,
  resolveShellHeaderCrumb,
  UserAvatarMenu,
  apiRequest,
  changeActiveEmpresa,
  getGuestLocale,
  isNativeApp,
  normalizeLocale,
  syncDevExtremeLocale,
  syncPsShellBridgeTokens,
  useMenuPresentation,
  type LocaleCode,
  type MenuNode,
  type PaqSuiteEnvelope,
} from '@paqsuite/react-core'
import { useTranslation } from 'react-i18next'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { applyGuestLocale } from '../../i18n/i18n'
import { logoutAndRedirect } from './authBootstrap'
import { getAuthSession, patchAuthSession } from './authSessionStore'
import { PartesProfilePanel } from './PartesProfilePanel'
import { buildAuthPlatformHeaders, resolvePlatformCliente } from './platformContext'
import { findProcessRouteByMenuKey } from '../menu/utils/findProcessRouteByMenuKey'
import { PartesMenuSidebar } from '../partes/PartesMenuSidebar'
import { PartesMobileMenu } from '../partes/PartesMobileMenu'
import { PartesMobileConfigHost } from '../partes/mobile/PartesMobileConfigHost'
import { LlmPreferencesModalHost } from '../llmCredentials/LlmPreferencesModalHost'
import { resolveAuthMessage } from './authMessages'
import { resolveSelectEmpresaLocale } from './selectEmpresaLocale'
import { applyPartesAppearance } from '../../theme/applyPartesAppearance'
import { getActiveEmpresaThemeFromSession } from '../../theme/devExtremeThemeSwitcher'
import { resolveSessionThemeKey } from '../../theme/model/normalizeThemeKey'
import {
  openShellProcess,
  readOpenInNewTabPreference,
  writeOpenInNewTabPreference,
} from './openShellProcess'
import { productI18nCatalogs } from './productI18n'
import {
  createAppTranslator,
  type AppTranslateFn,
  type ShellOutletContext,
} from './shellI18n'

type HealthResultado = {
  serviceName: string
  status: string
  tenancy: string
  db: string
}

function resolveSessionLocale(): LocaleCode {
  const sessionLocale = normalizeLocale(getAuthSession()?.user.locale)
  if (sessionLocale) {
    return sessionLocale
  }
  return normalizeLocale(getGuestLocale()) ?? 'es'
}

const appVersion = import.meta.env.VITE_APP_VERSION ?? '0.1.0'

export function AuthenticatedShell() {
  const { t } = useTranslation()
  const session = getAuthSession()
  const navigate = useNavigate()
  const location = useLocation()
  const platform = useMemo(() => buildAuthPlatformHeaders(), [
    session?.activeCompanyId,
    session?.empresas[0]?.id,
    session?.tenancy,
  ])
  const [locale, setLocale] = useState<LocaleCode>(resolveSessionLocale)
  const [openInNewTab, setOpenInNewTab] = useState(readOpenInNewTabPreference)
  const [profileVisible, setProfileVisible] = useState(false)
  const [llmPreferencesVisible, setLlmPreferencesVisible] = useState(false)
  const [menuItems, setMenuItems] = useState<MenuNode[]>([])
  const {
    sidebarVisible: menuSidebarVisible,
    menuTreeExpanded,
    menuDisplayMode,
    toggleSidebarVisible: toggleMenuSidebarVisible,
    toggleMenuTreeExpanded: toggleMenuTreeExpandedBase,
    toggleMenuDisplayMode,
  } = useMenuPresentation(session?.user.id ?? null, 'partes')
  const menuPresentation = useMemo(
    () => ({
      sidebarVisible: menuSidebarVisible,
      menuTreeExpanded,
      menuDisplayMode,
      toggleSidebarVisible: toggleMenuSidebarVisible,
      toggleMenuDisplayMode,
      toggleMenuTreeExpanded: () => {
        if (menuDisplayMode === 'operationalOnly') {
          toggleMenuDisplayMode()
          return
        }
        toggleMenuTreeExpandedBase()
      },
    }),
    [
      menuSidebarVisible,
      menuTreeExpanded,
      menuDisplayMode,
      toggleMenuSidebarVisible,
      toggleMenuDisplayMode,
      toggleMenuTreeExpandedBase,
    ],
  )
  const productCatalog = productI18nCatalogs[locale]
  const appT: AppTranslateFn = useMemo(
    () => createAppTranslator(locale, productCatalog),
    [locale, productCatalog],
  )
  const committedThemeKey = session
    ? resolveSessionThemeKey(
        session.theme ??
          getActiveEmpresaThemeFromSession({
            activeCompanyId: session.activeCompanyId,
            empresas: session.empresas,
          }),
      )
    : null
  const installationLabel =
    session?.installationName?.trim() ||
    session?.empresas[0]?.nombreEmpresa?.trim() ||
    '—'
  const shellProductTitle = appT('product.title', 'Partes de Atención')
  const menuSidebarLabels = useMemo(
    () => menuSidebarLabelsFromT(appT, { menuDisplayMode }),
    [appT, menuDisplayMode],
  )
  const menuTranslate = useCallback((key: string) => appT(key), [appT])
  const shellOutletContext = useMemo(
    (): ShellOutletContext => ({ locale, t: appT }),
    [locale, appT],
  )
  const menuAuthValue = useMemo(
    () => ({ items: menuItems, setItems: setMenuItems }),
    [menuItems]
  )
  const handleMenuItemsLoaded = useCallback((items: MenuNode[]) => {
    setMenuItems(items)
  }, [])

  const navigateToMenuProcess = useCallback(
    (routeName: string) => {
      openShellProcess(routeName, {
        openInNewTab,
        navigate,
      })
    },
    [navigate, openInNewTab],
  )

  const handleMenuNavigateCapture = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      const target = event.target as HTMLElement
      const nodeEl =
        target.closest('[data-testid^="menuNode-"]') ??
        target.closest('.dx-treeview-item-content')?.querySelector('[data-testid^="menuNode-"]')
      if (!nodeEl) {
        return
      }

      const testId = nodeEl.getAttribute('data-testid') ?? ''
      const menuKey = testId.startsWith('menuNode-') ? testId.slice('menuNode-'.length) : ''
      if (menuKey === '') {
        return
      }

      const route = findProcessRouteByMenuKey(menuItems, menuKey)
      if (!route) {
        return
      }

      event.preventDefault()
      event.stopPropagation()
      navigateToMenuProcess(route)
    },
    [menuItems, navigateToMenuProcess],
  )

  const shellHeaderCrumb = useMemo(
    () =>
      resolveShellHeaderCrumb(menuItems, location.pathname, (key, fallback) =>
        appT(key, fallback),
      ),
    [appT, location.pathname, locale, menuItems],
  )

  const tenantCode = resolvePlatformCliente()

  const showChangeEmpresa =
    session?.tenancy === 'multi' && (session?.empresas?.length ?? 0) > 1

  const accessToken = session?.token ?? null

  const avatarUserRole = useMemo(() => {
    if (session?.partes?.tipoFuncional === 'asistente') {
      return t('partes.profile.tipo.asistente')
    }
    if (session?.partes?.tipoFuncional === 'cliente') {
      return t('partes.profile.tipo.cliente')
    }
    return t('shell.userRole.admin')
  }, [session?.partes?.tipoFuncional, t])

  useEffect(() => {
    syncDevExtremeLocale(locale)
  }, [locale])

  useEffect(() => {
    const token = session?.token
    if (!token || isNativeApp()) {
      return
    }
    void (async () => {
      const payload = await apiRequest<{ openInNewTab?: boolean }>('/api/v1/user/preferences', {
        platform,
        headers: { Authorization: `Bearer ${token}` },
      })
      if (
        payload.kind === 'ok' &&
        typeof payload.envelope.resultado?.openInNewTab === 'boolean'
      ) {
        const fromApi = payload.envelope.resultado.openInNewTab
        const fromLocal = readOpenInNewTabPreference()
        if (fromApi) {
          setOpenInNewTab(true)
          writeOpenInNewTabPreference(true)
        } else if (fromLocal) {
          setOpenInNewTab(true)
          await apiRequest('/api/v1/user/preferences', {
            method: 'PATCH',
            headers: { Authorization: `Bearer ${token}` },
            body: JSON.stringify({ openInNewTab: true }),
            platform,
          })
        } else {
          setOpenInNewTab(false)
          writeOpenInNewTabPreference(false)
        }
      }
    })()
  }, [platform, session?.token])

  useEffect(() => {
    if (!committedThemeKey) {
      return
    }
    void applyPartesAppearance(committedThemeKey).then(() => {
      syncPsShellBridgeTokens()
    })
  }, [committedThemeKey, session?.theme])

  async function handleLocaleChange(next: LocaleCode) {
    setLocale(next)
    await applyGuestLocale(next)
    const token = session?.token
    if (!token) {
      return
    }
    await apiRequest('/api/v1/user/preferences', {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ locale: next }),
      platform,
    })
    patchAuthSession({
      user: { ...(session?.user ?? { id: 0, usuario: '' }), locale: next },
    })
  }

  async function handleOpenInNewTabChange(value: boolean) {
    setOpenInNewTab(value)
    writeOpenInNewTabPreference(value)
    const token = session?.token
    if (!token) {
      return
    }
    await apiRequest('/api/v1/user/preferences', {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ openInNewTab: value }),
      platform,
    })
  }

  return (
    <MenuAuthProvider value={menuAuthValue}>
      <ShellLayout
        brand={
          <ShellBrand productTitle={shellProductTitle} cliente={tenantCode || '—'} />
        }
        navigationCrumb={
          shellHeaderCrumb ? (
            <ShellHeaderCrumb>{shellHeaderCrumb}</ShellHeaderCrumb>
          ) : null
        }
        headerToolbarSlot={
          isNativeApp() ? null : (
            <>
              <ShellHeaderToolbarButton
                icon="favorites"
                testId="shellHeaderAssistant"
                hint={t('avatar.chat')}
                onClick={() => navigate('/chat-assistant')}
              />
              <NotificationsBell
                platform={platform}
                accessToken={accessToken}
                t={(key) => t(key)}
                onOpenLink={(url) => {
                  if (url.startsWith('http')) {
                    window.open(url, '_blank', 'noopener,noreferrer')
                    return
                  }
                  navigate(url)
                }}
              />
            </>
          )
        }
        empresaSlot={
          <ShellEmpresaChip icon="home" label={installationLabel} />
        }
        sidebarVisible={menuPresentation.sidebarVisible}
        onToggleSidebarVisible={menuPresentation.toggleSidebarVisible}
        languageSlot={
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <LanguageSelector
              locale={locale}
              variant="header"
              onLocaleChange={(next) => void handleLocaleChange(next)}
            />
            <PartesMobileConfigHost getTenant={() => resolvePlatformCliente() || null} />
          </div>
        }
        avatarSlot={
          <UserAvatarMenu
            userName={session?.user.usuario ?? '—'}
            userRole={avatarUserRole}
            locale={locale}
            appearanceCaption={formatUserMenuAppearanceCaption(
              locale,
              committedThemeKey ?? session?.theme,
            )}
            isNativeApp={isNativeApp()}
            showPreferences
            showChat
            showHelp={Boolean(session?.partes)}
            showOpenInNewTab={!isNativeApp()}
            showChangeEmpresa={showChangeEmpresa}
            openInNewTab={openInNewTab}
            onOpenInNewTabChange={(value) => void handleOpenInNewTabChange(value)}
            onPreferences={() => setLlmPreferencesVisible(true)}
            onChat={() => navigate('/chat-assistant')}
            onHelp={() => setProfileVisible(true)}
            onChangePassword={() => navigate('/change-password')}
            onLogout={() => {
              void logoutAndRedirect()
            }}
            onChangeEmpresa={
              showChangeEmpresa ? () => navigate('/select-empresa') : undefined
            }
            labels={{
              changePassword: t('avatar.changePassword'),
              changeEmpresa: t('avatar.changeEmpresa'),
              logout: t('avatar.logout'),
              openInNewTab: t('avatar.openInNewTab'),
              preferences: t('avatar.preferences'),
              chat: t('avatar.chat'),
              help: t('shell.profile'),
            }}
          />
        }
        menuSlot={
          isNativeApp() ? (
            <PartesMobileMenu
              platform={platform}
              locale={locale}
              t={menuTranslate}
              onItemsLoaded={handleMenuItemsLoaded}
              onNavigate={(routeName) => {
                navigate(routeName)
              }}
            />
          ) : (
            <div onClickCapture={handleMenuNavigateCapture}>
              <PartesMenuSidebar
                platform={platform}
                presentation={menuPresentation}
                locale={locale}
                t={menuTranslate}
                labels={menuSidebarLabels}
                onItemsLoaded={handleMenuItemsLoaded}
                openInNewTab={false}
                userId={session?.user.id ?? null}
                activeRouteName={location.pathname}
                onNavigate={navigateToMenuProcess}
              />
            </div>
          )
        }
        footer={{
          brandLabel: t('shell.footer.brand'),
          empresa: tenantCode,
          cliente: installationLabel,
          sessionLabel: `${t('shell.session')}:`,
          user: session?.user.usuario ?? '—',
          version: t('shell.footer.version', { version: appVersion }),
        }}
      >
        <Outlet context={shellOutletContext} />
      </ShellLayout>
      <PartesProfilePanel
        visible={profileVisible}
        onHiding={() => setProfileVisible(false)}
        partes={session?.partes}
        loginUsuario={session?.user.usuario ?? ''}
      />
      <LlmPreferencesModalHost
        visible={llmPreferencesVisible}
        onClose={() => setLlmPreferencesVisible(false)}
      />
    </MenuAuthProvider>
  )
}

export function DashboardPage() {
  const { t } = useTranslation()
  const [health, setHealth] = useState<PaqSuiteEnvelope<HealthResultado> | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  async function loadHealth() {
    setLoading(true)
    setErrorMessage(null)
    try {
      const payload = await apiRequest<HealthResultado>('/api/v1/health', {
        platform: buildAuthPlatformHeaders(),
      })
      if (payload.kind === 'ok') {
        setHealth(payload.envelope)
      } else if (payload.kind === 'envelopeError') {
        setErrorMessage(resolveAuthMessage(payload.envelope.respuesta))
      } else {
        setErrorMessage(resolveAuthMessage(payload.i18nKey))
      }
    } catch (error: unknown) {
      setErrorMessage(
        error instanceof Error ? error.message : resolveAuthMessage('infra.transport'),
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadHealth()
  }, [])

  return (
    <div data-testid="shellDashboardPage">
      <DashboardContainer
        loading={loading}
        error={errorMessage}
        emptyTitle={t('homeWelcome')}
        emptyDescription={t('dashboard.title')}
        onRefresh={() => void loadHealth()}
        widgets={
          health
            ? [
                {
                  id: 'health',
                  title: 'Health',
                  render: () => (
                    <pre data-testid="shellHealthPayload">{JSON.stringify(health, null, 2)}</pre>
                  ),
                },
              ]
            : []
        }
      />
    </div>
  )
}

export function SelectEmpresaPage() {
  const { t } = useTranslation()
  const session = getAuthSession()
  const navigate = useNavigate()
  const locale = resolveSelectEmpresaLocale()

  return (
    <div data-testid="shellSelectorPage">
      <EmpresaSelectorPage
        locale={locale}
        title={t('company.selector.title')}
        hint={t('company.selector.hint')}
        empresas={(session?.empresas ?? []).map((empresa) => ({
          id: empresa.id,
          nombreEmpresa: empresa.nombreEmpresa,
          theme: empresa.theme ?? undefined,
        }))}
        onSelect={(id) => {
          changeActiveEmpresa({
            companyId: id,
            onNavigate: (path) => {
              const companyId = Number(id)
              patchAuthSession({ activeCompanyId: companyId })
              const nextSession = getAuthSession()
              void applyPartesAppearance(
                getActiveEmpresaThemeFromSession({
                  activeCompanyId: companyId,
                  empresas: nextSession?.empresas ?? session?.empresas ?? [],
                }),
              ).then(() => syncPsShellBridgeTokens())
              navigate(path)
            },
          })
        }}
        blockedMessage={t('shell.blockedNoCompany')}
      />
    </div>
  )
}
