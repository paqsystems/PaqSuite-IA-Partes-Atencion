import type { MenuNode } from '@paqsuite/react-core'

/** Resuelve la ruta de un proceso por `menuKey` (árbol post-transform del shell). */
export function findProcessRouteByMenuKey(
  nodes: MenuNode[],
  menuKey: string,
): string | null {
  const key = menuKey.trim()
  if (key === '') {
    return null
  }

  for (const node of nodes) {
    if (node.menuKey === key && node.nodeType === 'process') {
      const route =
        typeof node.routeName === 'string' && node.routeName.trim() !== ''
          ? node.routeName.trim()
          : null
      if (route) {
        return route
      }
    }

    const children = Array.isArray(node.children) ? node.children : []
    if (children.length > 0) {
      const nested = findProcessRouteByMenuKey(children, key)
      if (nested) {
        return nested
      }
    }
  }

  return null
}