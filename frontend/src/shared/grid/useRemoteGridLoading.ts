import { useCallback, useRef, useState } from 'react'

/**
 * Contador de cargas remotas en vuelo para `ProcessDataGrid` (`loading` + `LoadingOverlay`).
 * Evita apagar el overlay mientras otra petición del CustomStore sigue activa (CC PQ #20).
 *
 * @param blockOnlyUntilFirstSuccess si es true, tras la primera carga completada no vuelve a
 *   mostrar overlay bloqueante (evita quedar colgado si un refresh posterior no termina).
 */
export function useRemoteGridLoading(blockOnlyUntilFirstSuccess = false) {
  const inFlightRef = useRef(0)
  const settledOnceRef = useRef(false)
  const [loading, setLoading] = useState(false)

  const beginLoad = useCallback(() => {
    inFlightRef.current += 1
    const shouldBlock =
      !blockOnlyUntilFirstSuccess || !settledOnceRef.current
    if (shouldBlock && inFlightRef.current === 1) {
      setLoading(true)
    }
  }, [blockOnlyUntilFirstSuccess])

  const endLoad = useCallback(() => {
    inFlightRef.current = Math.max(0, inFlightRef.current - 1)
    if (inFlightRef.current === 0) {
      setLoading(false)
      settledOnceRef.current = true
    }
  }, [])

  return { loading, beginLoad, endLoad }
}