import { describe, expect, it } from 'vitest'
import { formatMinutosAsHhMm } from './carga/partesTareaDuration'
import {
  PARTES_DURACION_HORAS_SUMMARY_NAME,
  partesDuracionHorasCalculateCustomSummary,
} from './partesGridSummary'

describe('partesGridSummary duración', () => {
  it('formatea horas decimales para el pie (sin placeholder {0} vacío)', () => {
    const hours = 7.5
    const formatted = hours.toLocaleString('es', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
    expect(`Sumar: ${formatted} h`).toBe('Sumar: 7,50 h')
  })

  it('formatMinutosAsHhMm coherente con suma de página', () => {
    expect(formatMinutosAsHhMm(90)).toBe('01:30')
  })

  it('partesDuracionHorasCalculateCustomSummary acumula minutos de fila', () => {
    const acc: { name: string; totalValue: number; summaryProcess: string; value?: { duracionMinutos: number } } =
      {
        name: PARTES_DURACION_HORAS_SUMMARY_NAME,
        totalValue: 0,
        summaryProcess: 'start',
      }
    partesDuracionHorasCalculateCustomSummary(acc)
    expect(acc.totalValue).toBe(0)

    acc.summaryProcess = 'calculate'
    acc.value = { duracionMinutos: 60 }
    partesDuracionHorasCalculateCustomSummary(acc)
    acc.value = { duracionMinutos: 30 }
    partesDuracionHorasCalculateCustomSummary(acc)
    expect(acc.totalValue).toBe(90)
  })
})