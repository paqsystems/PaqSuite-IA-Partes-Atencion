import { useProcessPageHeadFromMenu } from '@paqsuite/react-core'
import { useOutletContext } from 'react-router-dom'
import { useProcessMenuTitle } from './useProcessMenuTitle'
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
 * Cabecera UI profesional §4.3 desde menú (GEN-07). Descripción vacía → sin párrafo en SDK.
 */
export function usePartesProcessPageChrome(
  fallbackTitle: string,
  routeName?: string,
): PartesProcessPageChrome {
  const outlet = useOutletContext<ShellOutletContext | undefined>()
  const appT = outlet?.t
  const pageTitle = useProcessMenuTitle(fallbackTitle, routeName, appT)
  const head = useProcessPageHeadFromMenu(
    (key, fb) => (appT ? appT(key, fb ?? '') : fb ?? key),
    { routeName, titleFallback: pageTitle },
  )

  if (head) {
    return {
      pageTitle: head.title,
      layoutProps: {
        useProfessionalChrome: true,
        title: head.title,
        eyebrow: head.eyebrow,
        subtitle: head.subtitle,
        iconName: head.iconName,
        processType: head.processType,
      },
    }
  }

  return {
    pageTitle,
    layoutProps: {
      useProfessionalChrome: true,
      title: pageTitle,
      subtitle: null,
      eyebrow: null,
      iconName: null,
      processType: null,
    },
  }
}