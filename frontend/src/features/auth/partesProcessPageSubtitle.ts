import { resolveMenuDescription, type MenuNode } from '@paqsuite/react-core'
import type { AppTranslateFn } from './shellI18n'

/** Subtítulo §4.3: API (`descriptionKey`/`descriptionText`) + catálogo `menu.desc.{menuKey}` del host. */
export function resolvePartesProcessPageSubtitle(
  process: Pick<MenuNode, 'menuKey' | 'descriptionKey' | 'descriptionText'>,
  t: AppTranslateFn,
): string | null {
  const fromApi = resolveMenuDescription(process, (key) =>
    t(key, process.descriptionText ?? ''),
  )
  if (fromApi?.trim()) {
    return fromApi.trim()
  }

  const menuKey = process.menuKey?.trim()
  if (!menuKey) {
    return null
  }

  const catalogKey = `menu.desc.${menuKey}`
  const fromCatalog = t(catalogKey, process.descriptionText ?? '')
  if (fromCatalog && fromCatalog !== catalogKey && fromCatalog.trim() !== '') {
    return fromCatalog.trim()
  }

  const esFallback = process.descriptionText?.trim()
  return esFallback ? esFallback : null
}