import {
  codesReferToSameEmissionReport,
  normalizeEmissionReportCode,
} from './emissionReportCatalog'

export type DxDesignerSender = {
  OpenReport: (url: string) => void
  GetDesignerModel?: () => {
    navigateByReports?: {
      currentTab?: () => { context?: () => { url?: () => string } } | null
    }
  }
}

/** Lee el Url de la pestaña activa del diseñador (necesario para Save directo sin diálogo). */
export function readDesignerTabContextUrl(sender: DxDesignerSender | null | undefined): string | null {
  const raw = sender?.GetDesignerModel?.()?.navigateByReports?.currentTab?.()?.context?.()?.url?.()
  if (typeof raw !== 'string') {
    return null
  }
  const trimmed = raw.trim()
  return trimmed === '' ? null : trimmed
}

/**
 * DevExpress abre una pestaña nueva en cada `OpenReport` aunque el Url ya exista en otra.
 * Solo invocar cuando el context de la pestaña activa no coincide con el catálogo del shell.
 */
export function designerReportContextMatchesTarget(
  currentContextUrl: string | null,
  targetUrl: string,
): boolean {
  const trimmed = targetUrl.trim()
  if (trimmed === '') {
    return false
  }
  if (currentContextUrl === trimmed) {
    return true
  }
  return codesReferToSameEmissionReport(currentContextUrl, trimmed)
}

export function shouldDispatchDesignerOpenReport(
  targetUrl: string,
  currentContextUrl: string | null,
  lastDispatchedUrl: string | null,
): boolean {
  const trimmed = normalizeEmissionReportCode(targetUrl)
  if (trimmed === '') {
    return false
  }
  if (designerReportContextMatchesTarget(currentContextUrl, trimmed)) {
    return false
  }
  if (lastDispatchedUrl === trimmed) {
    return false
  }
  return true
}

export function syncDesignerReportUrl(
  sender: DxDesignerSender | null | undefined,
  url: string,
  lastDispatchedUrl: string | null,
): string | null {
  const trimmed = normalizeEmissionReportCode(url)
  if (!sender || trimmed === '') {
    return lastDispatchedUrl
  }

  const currentContextUrl = readDesignerTabContextUrl(sender)
  if (!shouldDispatchDesignerOpenReport(trimmed, currentContextUrl, lastDispatchedUrl)) {
    return lastDispatchedUrl
  }

  sender.OpenReport(trimmed)
  return trimmed
}