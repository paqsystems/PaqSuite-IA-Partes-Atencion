/**
 * Elimina wrappers de LoadPanel DX que quedaron en `document` sin uso visible (CC PQ #20).
 * Complementa overlays que desmontan el panel; cubre menú SDK y instancias legacy.
 */
export function pruneOrphanDxLoadPanels(): void {
  if (typeof document === 'undefined') {
    return
  }

  document.querySelectorAll('.dx-loadpanel-wrapper').forEach((node) => {
    const element = node as HTMLElement
    const rect = element.getBoundingClientRect()
    if (rect.width < 2 && rect.height < 2) {
      element.remove()
      return
    }
    const style = window.getComputedStyle(element)
    if (style.display === 'none' || style.visibility === 'hidden') {
      element.remove()
      return
    }
    if (Number(style.opacity) < 0.05) {
      element.remove()
    }
  })
}