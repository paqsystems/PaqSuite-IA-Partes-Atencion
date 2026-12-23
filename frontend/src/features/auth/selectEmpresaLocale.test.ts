import { afterEach, describe, expect, it, vi } from 'vitest'
import * as reactCore from '@paqsuite/react-core'
import { getAuthSession } from './authSessionStore'
import { resolveSelectEmpresaLocale } from './selectEmpresaLocale'

vi.mock('./authSessionStore', () => ({
  getAuthSession: vi.fn(),
}))

describe('resolveSelectEmpresaLocale', () => {
  afterEach(() => {
    vi.resetAllMocks()
  })

  it('usa locale de sesión cuando existe', () => {
    vi.mocked(getAuthSession).mockReturnValue({
      user: { id: 1, usuario: 'u', locale: 'fr' },
      empresas: [],
    } as ReturnType<typeof getAuthSession>)
    expect(resolveSelectEmpresaLocale()).toBe('fr')
  })

  it('cae a guest locale sin sesión', () => {
    vi.mocked(getAuthSession).mockReturnValue(null)
    vi.spyOn(reactCore, 'getGuestLocale').mockReturnValue('en')
    expect(resolveSelectEmpresaLocale()).toBe('en')
  })

  it('cae a es si no hay locale válido', () => {
    vi.mocked(getAuthSession).mockReturnValue(null)
    vi.spyOn(reactCore, 'getGuestLocale').mockReturnValue(undefined as unknown as string)
    expect(resolveSelectEmpresaLocale()).toBe('es')
  })
})