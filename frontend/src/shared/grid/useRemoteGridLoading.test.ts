import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useRemoteGridLoading } from './useRemoteGridLoading'

describe('useRemoteGridLoading', () => {
  it('mantiene loading true hasta que todas las cargas en vuelo terminan', () => {
    const { result } = renderHook(() => useRemoteGridLoading())

    expect(result.current.loading).toBe(false)

    act(() => {
      result.current.beginLoad()
    })
    expect(result.current.loading).toBe(true)

    act(() => {
      result.current.beginLoad()
    })
    expect(result.current.loading).toBe(true)

    act(() => {
      result.current.endLoad()
    })
    expect(result.current.loading).toBe(true)

    act(() => {
      result.current.endLoad()
    })
    expect(result.current.loading).toBe(false)
  })

  it('no reactiva overlay tras la primera carga cuando blockOnlyUntilFirstSuccess', () => {
    const { result } = renderHook(() => useRemoteGridLoading(true))

    act(() => {
      result.current.beginLoad()
    })
    expect(result.current.loading).toBe(true)

    act(() => {
      result.current.endLoad()
    })
    expect(result.current.loading).toBe(false)

    act(() => {
      result.current.beginLoad()
    })
    expect(result.current.loading).toBe(false)
  })
})