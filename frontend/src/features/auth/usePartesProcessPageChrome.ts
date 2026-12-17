import {
  findMenuProcessByRoute,
  resolveMenuCaption,
  useMenuAuth,
  useProcessPageHeadFromMenu,
} from '@paqsuite/react-core'
import { useCallback, useMemo } from 'react'
import { useLocation, useOutletContext } from 'react-router-dom'
import { resolvePartesMenuKeyForRoute } from './partesProcessRouteMenuKey'
import { resolvePartesProcessPageSubtitle } from './partesProcessPageSubtitle'
import { resolvePartesProcessPageIconName } from '../partes/partesMenuIconCatalog'
import type { ShellOutletContext } from './shellI18n'

export type PartesProcessPageChrome = {
  pageTitle: string
  layoutProps: {
    title: string
    useProfessionalChrome: boolean
    eyebrow?: string | null
    subtitle?: string | null
    iconName?: string | null
    processType?: string | null
  }
}

/**
 * Cabecera UI profesional §4.3 desde menú (GEN-07) + catálogo `menu.desc.*` del host.
 */
export function usePartesProcessPageChrome(
  fallbackTitle: string,
  routeName?: string,
): PartesProcessPageChrome {
  const outlet = useOutletContext<ShellOutletContext | undefined>()
  const appT = outlet?.t
  const auth = useMenuAuth()
  const location = useLocation()
  const route = routeName ?? location.pathname

  const translate = useCallback(
    (key: string, fb?: string) => (appT ? appT(key, fb ?? '') : fb ?? key),
    [appT],
  )

  const headFromMenu = useProcessPageHeadFromMenu(translate, {
    routeName: route,
    titleFallback: fallbackTitle,
  })

  return useMemo(() => {
    const emptyChrome: PartesProcessPageChrome['layoutProps'] = {
      useProfessionalChrome: true,
      title: fallbackTitle,
      subtitle: null,
      eyebrow: null,
      iconName: null,
      processType: null,
    }

    if (!appT) {
      return { pageTitle: fallbackTitle, layoutProps: emptyChrome }
    }

    let subtitle: string | null = headFromMenu?.subtitle ?? null
    let title = headFromMenu?.title ?? fallbackTitle
    let eyebrow = headFromMenu?.eyebrow ?? null
    let iconName = headFromMenu?.iconName ?? null
    let processType = headFromMenu?.processType ?? null

    const processFromMenu =
      auth && auth.items.length > 0 ? findMenuProcessByRoute(auth.items, route) : null

    if (!subtitle && processFromMenu) {
      subtitle = resolvePartesProcessPageSubtitle(processFromMenu, appT)
    }

    if (!subtitle) {
      const menuKey =
        processFromMenu?.menuKey?.trim() ?? resolvePartesMenuKeyForRoute(route)
      if (menuKey) {
        subtitle = resolvePartesProcessPageSubtitle(
          {
            menuKey,
            descriptionKey: processFromMenu?.descriptionKey ?? null,
            descriptionText: processFromMenu?.descriptionText ?? null,
          },
          appT,
        )
      }
    }

    if (processFromMenu && !headFromMenu) {
      title =
        resolveMenuCaption(processFromMenu, (key) => translate(key, processFromMenu.text)) ||
        fallbackTitle
    }

    const menuKey =
      processFromMenu?.menuKey?.trim() ?? resolvePartesMenuKeyForRoute(route)
    iconName = resolvePartesProcessPageIconName(menuKey, iconName)

    return {
      pageTitle: title,
      layoutProps: {
        useProfessionalChrome: true,
        title,
        eyebrow,
        subtitle,
        iconName,
        processType,
      },
    }
  }, [appT, auth, fallbackTitle, headFromMenu, route, translate])
}