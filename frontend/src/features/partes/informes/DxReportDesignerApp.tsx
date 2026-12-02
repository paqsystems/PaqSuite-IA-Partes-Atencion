import { useEffect, useRef } from 'react'
import './dxReportingRuntimeSetup'
import ReportDesigner, { Callbacks, RequestOptions } from 'devexpress-reporting-react/dx-report-designer'
import 'devextreme/dist/css/dx.light.css'
import '@devexpress/analytics-core/dist/css/dx-analytics.common.css'
import '@devexpress/analytics-core/dist/css/dx-analytics.light.css'
import '@devexpress/analytics-core/dist/css/dx-querybuilder.css'
import 'devexpress-reporting/dist/css/dx-webdocumentviewer.css'
import 'devexpress-reporting/dist/css/dx-reportdesigner.css'
import 'ace-builds/css/ace.css'
import 'ace-builds/css/theme/dreamweaver.css'
import 'ace-builds/css/theme/ambiance.css'
import type { PartesDxReportSavedEvent } from './DxReportDesignerPanel'
import {
  codesReferToSameEmissionReport,
  isUnknownEmissionReportCode,
  normalizeEmissionReportCode,
} from './emissionReportCatalog'
import {
  type DxDesignerSender,
  designerReportContextMatchesTarget,
  readDesignerTabContextUrl,
  syncDesignerReportUrl,
} from './dxDesignerReportUrlSync'
import { enableReportDesignerAiServices } from './enableReportDesignerAi'
import { parseDxReportSavedArgs } from './parseDxReportSavedArgs'

export type DxReportDesignerAppProps = {
  reportUrl: string
  host: string
  getDesignerModelAction: string
  knownReportCodes?: string[]
  onDxReportSaved?: (event: PartesDxReportSavedEvent) => void | Promise<void>
}

type DxDesignerHandle = {
  instance: () => DxDesignerSender | null | undefined
}

/** Chunk aislado: CSS + widget DX Reporting (carga lazy desde el host Partes). */
export default function DxReportDesignerApp({
  reportUrl,
  host,
  getDesignerModelAction,
  knownReportCodes = [],
  onDxReportSaved,
}: DxReportDesignerAppProps) {
  const pendingLayoutRef = useRef<string | undefined>(undefined)
  const designerRef = useRef<DxDesignerHandle | null>(null)
  const lastDispatchedUrlRef = useRef<string | null>(null)
  /** El wrapper DX abre pestaña al cambiar `reportUrl`; la navegación va solo por `OpenReport`. */
  const pinnedBootstrapReportUrlRef = useRef(normalizeEmissionReportCode(reportUrl))
  const targetReportUrl = normalizeEmissionReportCode(reportUrl)

  const useDevMode = import.meta.env.DEV

  useEffect(() => {
    lastDispatchedUrlRef.current = null
    let cancelled = false
    let attempts = 0
    const maxAttempts = 60

    const trySync = () => {
      if (cancelled) {
        return
      }
      attempts += 1
      const sender = designerRef.current?.instance?.() ?? undefined
      if (sender) {
        const current = readDesignerTabContextUrl(sender)
        if (designerReportContextMatchesTarget(current, targetReportUrl)) {
          return
        }
        lastDispatchedUrlRef.current = syncDesignerReportUrl(
          sender,
          targetReportUrl,
          lastDispatchedUrlRef.current,
        )
        if (
          attempts < maxAttempts &&
          !designerReportContextMatchesTarget(readDesignerTabContextUrl(sender), targetReportUrl)
        ) {
          window.setTimeout(trySync, 150)
        }
        return
      }
      if (attempts < maxAttempts) {
        window.setTimeout(trySync, 150)
      }
    }

    trySync()

    return () => {
      cancelled = true
    }
  }, [targetReportUrl])

  return (
    <ReportDesigner
      ref={designerRef}
      reportUrl={pinnedBootstrapReportUrlRef.current}
      height="100%"
      width="100%"
      {...(useDevMode ? { developmentMode: true } : {})}
    >
      <RequestOptions host={host} getDesignerModelAction={getDesignerModelAction} />
      <Callbacks
        BeforeRender={() => {
          enableReportDesignerAiServices()
        }}
        ReportOpened={() => {
          const sender = designerRef.current?.instance?.() ?? undefined
          const current = readDesignerTabContextUrl(sender)
          if (!current || !codesReferToSameEmissionReport(current, targetReportUrl)) {
            lastDispatchedUrlRef.current = syncDesignerReportUrl(
              sender,
              targetReportUrl,
              lastDispatchedUrlRef.current,
            )
          }
        }}
        ReportSaving={(...callbackArgs: unknown[]) => {
          const parsed = parseDxReportSavedArgs(callbackArgs)
          if (parsed.layoutDefinition) {
            pendingLayoutRef.current = parsed.layoutDefinition
          }
        }}
        ReportSaved={(...callbackArgs: unknown[]) => {
          if (!onDxReportSaved) {
            return
          }
          const parsed = parseDxReportSavedArgs(callbackArgs)
          const layoutDefinition = parsed.layoutDefinition ?? pendingLayoutRef.current
          pendingLayoutRef.current = undefined
          void onDxReportSaved({
            url: parsed.url,
            layoutDefinition,
            isNew: parsed.url !== '' && isUnknownEmissionReportCode(parsed.url, knownReportCodes),
          })
        }}
      />
    </ReportDesigner>
  )
}
