import { useCallback } from 'react'
import {
  MenuSidebar,
  isNativeApp,
  useMenuPresentation,
  type BuildPlatformHeadersInput,
  type MenuNode,
  type MenuSidebarLabels,
} from '@paqsuite/react-core'
import { getAuthSession, getAuthToken } from '../auth/authSessionStore'
import { partesMobilePolicy } from './mobile/partesMobilePolicy'
import { PARTES_MENU_ICON_BY_KEY } from './partesMenuIconCatalog'

function enrichPartesMenuIcons(nodes: MenuNode[]): MenuNode[] {
  return nodes.map((node) => {
    const iconName =
      node.iconName ??
      (node.menuKey ? PARTES_MENU_ICON_BY_KEY[node.menuKey] : undefined) ??
      null
    return {
      ...node,
      iconName,
      children: enrichPartesMenuIcons(node.children ?? []),
    }
  })
}

/** Exportado para tests unitarios. */
export function filterMenuForCliente(nodes: MenuNode[]): MenuNode[] {
  return filterMenuNodes(nodes, (node) => {
    const route = node.routeName ?? ''
    if (route.startsWith('/archivos/partes')) {
      return true
    }
    if (
      route === '/partes/carga-diaria' ||
      route === '/partes/carga-paquetes' ||
      route === '/partes/proceso-masivo' ||
      route === '/partes/carga'
    ) {
      return true
    }
    if (route.startsWith('/admin/') || route.startsWith('/parametros/') || route.startsWith('/emisiones')) {
      return true
    }
    if (node.menuKey === 'seguridad' || node.menuKey === 'parametros' || node.menuKey === 'soporte_tecnico') {
      return true
    }
    return false
  })
}

/** Oculta proceso masivo si el actor no es supervisor. */
export function filterMenuForNonSupervisor(nodes: MenuNode[]): MenuNode[] {
  return filterMenuNodes(
    nodes,
    (node) =>
      node.routeName === '/partes/proceso-masivo' ||
      node.menuKey === 'partes_proceso_masivo' ||
      node.routeName === '/partes/carga-paquetes' ||
      node.menuKey === 'partes_carga_paquetes',
  )
}

function filterMenuNodes(
  nodes: MenuNode[],
  shouldHideProcess: (node: MenuNode) => boolean,
): MenuNode[] {
  return nodes
    .map((node) => {
      const children = filterMenuNodes(node.children ?? [], shouldHideProcess)
      if (node.nodeType === 'process' && shouldHideProcess(node)) {
        return null
      }
      if (node.nodeType !== 'process' && children.length === 0 && (node.children?.length ?? 0) > 0) {
        return null
      }
      return { ...node, children }
    })
    .filter((node): node is MenuNode => node !== null)
}

type PartesMenuSidebarProps = {
  platform: BuildPlatformHeadersInput
  className?: string
  presentation: ReturnType<typeof useMenuPresentation>
  locale?: string
  t?: (key: string) => string
  labels: Partial<MenuSidebarLabels>
  onNavigate?: (routeName: string) => void
  /** GEN-08: misma preferencia que `UserAvatarMenu` (web). */
  openInNewTab?: boolean
  onItemsLoaded?: (items: MenuNode[]) => void
  activeRouteName?: string
  userId?: number | null
}

export function transformPartesMenuItems(
  raw: MenuNode[],
  input: { hideMaestros: boolean; hideMasivo: boolean; native: boolean },
): MenuNode[] {
  let next = raw
  if (input.hideMaestros) {
    next = filterMenuForCliente(next)
  } else if (input.hideMasivo) {
    next = filterMenuForNonSupervisor(next)
  }
  if (input.native) {
    next = partesMobilePolicy.filterItems(next)
  }
  return enrichPartesMenuIcons(next)
}

/** Menú shell GEN-07 + filtros AC cliente / supervisor / mobile. */
export function PartesMenuSidebar({
  platform,
  className,
  presentation,
  locale,
  t: menuTranslate,
  labels: labelsProp,
  onNavigate,
  openInNewTab = false,
  onItemsLoaded,
  activeRouteName,
  userId,
}: PartesMenuSidebarProps) {
  const session = getAuthSession()
  const hideMaestros = session?.partes?.tipoFuncional === 'cliente'
  const hideMasivo = !session?.partes?.esSupervisor

  const transformItems = useCallback(
    (raw: MenuNode[]) =>
      transformPartesMenuItems(raw, {
        hideMaestros,
        hideMasivo,
        native: isNativeApp(),
      }),
    [hideMaestros, hideMasivo],
  )

  return (
    <MenuSidebar
      platform={platform}
      className={className}
      accessToken={getAuthToken()}
      userId={userId ?? session?.user.id ?? undefined}
      storageAppId="partes"
      presentation={presentation}
      locale={locale}
      t={menuTranslate}
      transformItems={transformItems}
      onItemsLoaded={onItemsLoaded}
      onNavigate={onNavigate}
      openInNewTab={openInNewTab}
      isNativeApp={isNativeApp()}
      activeRouteName={activeRouteName}
      labels={labelsProp}
    />
  )
}
