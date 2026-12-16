import { useMemo } from 'react'
import type { MutableRefObject } from 'react'
import { useTranslation } from 'react-i18next'
import { formatMinutosAsHhMm } from './carga/partesTareaDuration'

export const PARTES_DURACION_HORAS_SUMMARY_NAME = 'pq-duracionHoras-sum'

export type PartesCustomSummaryOptions = {
  name?: string
  summaryProcess?: string
  value?: { duracionMinutos?: number }
  totalValue?: number
}

/** Suma `duracionMinutos` en grillas con CustomStore remoto (DX no agrega bien `duracionHoras` calculado). */
export function partesDuracionHorasCalculateCustomSummary(options: PartesCustomSummaryOptions): void {
  if (options.name !== PARTES_DURACION_HORAS_SUMMARY_NAME) {
    return
  }
  if (options.summaryProcess === 'start') {
    options.totalValue = 0
    return
  }
  if (options.summaryProcess === 'calculate') {
    const raw = options.value
    const minutos =
      typeof raw === 'object' && raw !== null && 'duracionMinutos' in raw
        ? Number((raw as { duracionMinutos?: number }).duracionMinutos ?? 0)
        : Number(raw ?? 0)
    options.totalValue = Number(options.totalValue ?? 0) + minutos
  }
}

function formatDuracionHorasSummaryValue(hours: number, locale: string): string {
  if (!Number.isFinite(hours)) {
    return '0,00'
  }
  return hours.toLocaleString(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

/**
 * Pie de duración para CustomStore remoto: DX no suma bien; el host actualiza `pageMinutosSumRef` en cada `load`.
 * Referencia estable para que ProcessDataGrid no pierda `customizeText` al cambiar epoch.
 */
export function usePartesDuracionHorasSummaryItemsForRemoteGrid(
  pageMinutosSumRef: MutableRefObject<number>,
) {
  const { t, i18n } = useTranslation()
  const sumLabel = t('grid.summary.sum')
  const hoursSuffix = t('partes.grid.summary.hoursSuffix')
  return useMemo(
    () => [
      {
        column: 'duracionHoras',
        summaryType: 'sum' as const,
        name: PARTES_DURACION_HORAS_SUMMARY_NAME,
        customizeText: () => {
          const minutos = pageMinutosSumRef.current
          const formatted = formatDuracionHorasSummaryValue(minutos / 60, i18n.language)
          return `${sumLabel}: ${formatted} ${hoursSuffix}`
        },
      },
    ],
    [pageMinutosSumRef, sumLabel, hoursSuffix, i18n.language],
  )
}

/** Pie de grilla: suma de columna `duracionHoras` (horas decimales). */
export function usePartesDuracionHorasSummaryItems() {
  const { t, i18n } = useTranslation()
  const sumLabel = t('grid.summary.sum')
  const hoursSuffix = t('partes.grid.summary.hoursSuffix')
  return useMemo(
    () => [
      {
        column: 'duracionMinutos',
        summaryType: 'custom' as const,
        name: PARTES_DURACION_HORAS_SUMMARY_NAME,
        showInColumn: 'duracionHoras',
        customizeText: (info: { value?: string | number | Date }) => {
          const hours = Number(info.value ?? 0) / 60
          const formatted = formatDuracionHorasSummaryValue(hours, i18n.language)
          return `${sumLabel}: ${formatted} ${hoursSuffix}`
        },
      },
    ],
    [sumLabel, hoursSuffix, i18n.language],
  )
}

type MinutosSummaryColumn = 'duracionMinutos' | 'totalMinutos'

/** Pie de grilla: suma de minutos con presentación `hh:mm`. */
export function usePartesMinutosColumnSummaryItems(
  column: MinutosSummaryColumn,
  summaryName: string,
) {
  const { t, i18n } = useTranslation()
  const sumLabel = t('grid.summary.sum')
  return useMemo(
    () => [
      {
        column,
        summaryType: 'sum' as const,
        name: summaryName,
        displayFormat: `${sumLabel}: {0}`,
        customizeText: (info: { value?: string | number | Date }) =>
          `${sumLabel}: ${formatMinutosAsHhMm(Number(info.value ?? 0))}`,
      },
    ],
    [column, summaryName, sumLabel, i18n.language],
  )
}
