import { afterEach, describe, expect, it } from 'vitest'
import { renderHook } from '@testing-library/react'
import { clearAuthSession, saveLoginSession } from './authSessionStore'
import type { LoginSessionResultado } from './authTypes'
import { usePartesAuthPlatformHeaders } from './usePartesAuthPlatformHeaders'

function baseResultado(overrides: Partial<LoginSessionResultado> = {}): LoginSessionResultado {
  return {
    token: 'tok-1',
    user: { id: 1, usuario: 'PQ' },
    firstLogin: false,
    minutosWeb: 60,
    tenancy: 'single',
    db: 'unified',
    empresas: [{ id: 99, nombreEmpresa: 'Acme' }],
    ...overrides,
  }
}

afterEach(() => {
  clearAuthSession()
})

describe('usePartesAuthPlatformHeaders', () => {
  it('returns stable reference when session deps are unchanged', () => {
    saveLoginSession(baseResultado(), 'DEV')
    const { result, rerender } = renderHook(() => usePartesAuthPlatformHeaders())
    const first = result.current
    rerender()
    expect(result.current).toBe(first)
    expect(result.current.tenancy).toBe('single')
  })

  it('returns new reference when active company changes in MULTI', () => {
    saveLoginSession(
      baseResultado({
        tenancy: 'multi',
        empresas: [
          { id: 10, nombreEmpresa: 'A' },
          { id: 20, nombreEmpresa: 'B' },
        ],
      }),
      'DEV',
    )
    const { result, rerender } = renderHook(() => usePartesAuthPlatformHeaders())
    const first = result.current
    expect(first.companyId).toBe(10)
    saveLoginSession(
      baseResultado({
        tenancy: 'multi',
        empresas: [
          { id: 20, nombreEmpresa: 'B' },
          { id: 10, nombreEmpresa: 'A' },
        ],
      }),
      'DEV',
    )
    rerender()
    expect(result.current).not.toBe(first)
    expect(result.current.companyId).toBe(20)
  })
})