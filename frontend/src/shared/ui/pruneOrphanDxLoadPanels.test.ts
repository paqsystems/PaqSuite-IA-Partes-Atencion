import { describe, expect, it, vi } from 'vitest'
import { pruneOrphanDxLoadPanels } from './pruneOrphanDxLoadPanels'

function appendWrapper(className = 'dx-loadpanel-wrapper'): HTMLElement {
  const wrapper = document.createElement('div')
  wrapper.className = className
  document.body.appendChild(wrapper)
  return wrapper
}

describe('pruneOrphanDxLoadPanels', () => {
  it('elimina wrappers ocultos por estilo', () => {
    const hidden = appendWrapper()
    hidden.style.display = 'none'
    const invisible = appendWrapper()
    invisible.style.visibility = 'hidden'
    const faint = appendWrapper()
    faint.style.opacity = '0'

    pruneOrphanDxLoadPanels()

    expect(document.body.contains(hidden)).toBe(false)
    expect(document.body.contains(invisible)).toBe(false)
    expect(document.body.contains(faint)).toBe(false)
  })

  it('elimina wrappers sin tamaño visible', () => {
    const tiny = appendWrapper()
    vi.spyOn(tiny, 'getBoundingClientRect').mockReturnValue({
      width: 0,
      height: 0,
      x: 0,
      y: 0,
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      toJSON: () => ({}),
    })

    const live = appendWrapper()
    vi.spyOn(live, 'getBoundingClientRect').mockReturnValue({
      width: 120,
      height: 80,
      x: 0,
      y: 0,
      top: 0,
      left: 0,
      right: 120,
      bottom: 80,
      toJSON: () => ({}),
    })

    pruneOrphanDxLoadPanels()

    expect(document.body.contains(tiny)).toBe(false)
    expect(document.body.contains(live)).toBe(true)
    live.remove()
  })
})