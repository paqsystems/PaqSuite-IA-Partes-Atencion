import { describe, expect, it } from 'vitest'
import {
  readDesignerTabContextUrl,
  shouldDispatchDesignerOpenReport,
  syncDesignerReportUrl,
  type DxDesignerSender,
} from './dxDesignerReportUrlSync'

function mockSender(contextUrl: string | null): {
  sender: DxDesignerSender
  openCalls: string[]
} {
  const openCalls: string[] = []
  const sender: DxDesignerSender = {
    OpenReport: (url: string) => {
      openCalls.push(url)
    },
    GetDesignerModel: () => ({
      navigateByReports: {
        currentTab: () => ({
          context: () => ({
            url: () => contextUrl ?? '',
          }),
        }),
      },
    }),
  }
  return { sender, openCalls }
}

describe('dxDesignerReportUrlSync', () => {
  it('no abre si el context ya tiene el mismo Url', () => {
    const { sender, openCalls } = mockSender('partes.consulta.principal')
    const next = syncDesignerReportUrl(sender, 'partes.consulta.principal', null)
    expect(next).toBeNull()
    expect(openCalls).toHaveLength(0)
  })

  it('no abre si el context coincide por clave canónica (punto vs guión bajo)', () => {
    const { sender, openCalls } = mockSender('partes.consultaDetallada.principal')
    syncDesignerReportUrl(sender, 'partes_consultaDetallada_principal', null)
    expect(openCalls).toHaveLength(0)
  })

  it('abre una vez cuando el context está vacío', () => {
    const { sender, openCalls } = mockSender(null)
    const first = syncDesignerReportUrl(sender, 'partes.consulta.principal', null)
    expect(first).toBe('partes-consulta-principal')
    expect(openCalls).toEqual(['partes-consulta-principal'])
    const second = syncDesignerReportUrl(sender, 'partes.consulta.principal', first)
    expect(second).toBe(first)
    expect(openCalls).toHaveLength(1)
  })

  it('shouldDispatch bloquea reentrada tras dispatch pendiente', () => {
    expect(
      shouldDispatchDesignerOpenReport('code-a', null, 'code-a'),
    ).toBe(false)
    expect(
      shouldDispatchDesignerOpenReport('code-a', null, null),
    ).toBe(true)
  })

  it('readDesignerTabContextUrl normaliza vacío a null', () => {
    const sender: DxDesignerSender = {
      OpenReport: () => undefined,
      GetDesignerModel: () => ({
        navigateByReports: {
          currentTab: () => ({
            context: () => ({
              url: () => '   ',
            }),
          }),
        },
      }),
    }
    expect(readDesignerTabContextUrl(sender)).toBeNull()
  })
})