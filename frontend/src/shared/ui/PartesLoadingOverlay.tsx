import LoadPanel from 'devextreme-react/load-panel'
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { pruneOrphanDxLoadPanels } from './pruneOrphanDxLoadPanels'

export type PartesLoadingOverlayProps = {
  label?: ReactNode
  visible?: boolean
}

const hostStyle: CSSProperties = {
  position: 'absolute',
  inset: 0,
  zIndex: 1500,
  pointerEvents: 'none',
}

/**
 * Overlay de carga anclado al host (CC PQ #20).
 * Desmonta el LoadPanel cuando `visible` es false; el SDK montaba el panel con visible=false
 * y DevExtreme dejaba wrappers huérfanos en el documento.
 */
export function PartesLoadingOverlay({ label, visible = false }: PartesLoadingOverlayProps) {
  const [hostEl, setHostEl] = useState<HTMLDivElement | null>(null)
  const showPanel = Boolean(visible && hostEl)

  useEffect(() => {
    if (visible) {
      return
    }
    const id = window.requestAnimationFrame(() => {
      pruneOrphanDxLoadPanels()
    })
    return () => window.cancelAnimationFrame(id)
  }, [visible])

  return (
    <div
      ref={setHostEl}
      data-testid="partesLoadingOverlay"
      className="pqLoadingOverlayHost"
      style={{
        ...hostStyle,
        minHeight: visible ? 120 : undefined,
        pointerEvents: showPanel ? 'auto' : 'none',
      }}
      aria-hidden={!visible}
    >
      {showPanel ? (
        <LoadPanel
          visible
          showIndicator
          showPane
          shading
          shadingColor="rgba(0, 0, 0, 0.15)"
          message={typeof label === 'string' ? label : 'Cargando…'}
          position={{ of: hostEl as HTMLElement }}
          container={hostEl ?? undefined}
        />
      ) : null}
    </div>
  )
}