import { describe, expect, it } from 'vitest'
import { resolveShellHeaderCrumb, type MenuNode } from '@paqsuite/react-core'
import { productI18nCatalogs } from './productI18n'
import { createAppTranslator } from './shellI18n'

const perm = { create: true, delete: true, update: true, report: true }

function node(partial: Partial<MenuNode> & Pick<MenuNode, 'id' | 'menuKey' | 'text' | 'nodeType'>): MenuNode {
  return {
    labelKey: null,
    routeName: null,
    procedimiento: null,
    order: partial.id,
    iconName: null,
    processType: null,
    descriptionKey: null,
    descriptionText: null,
    permissions: partial.nodeType === 'process' ? perm : null,
    children: [],
    ...partial,
  }
}

/** Árbol mínimo Archivos → Asistentes (HU CA-05 / TR-CA-03). */
const archivosAsistentesTree: MenuNode[] = [
  node({
    id: 20000,
    menuKey: 'archivos',
    labelKey: 'menu.archivos',
    text: 'Archivos',
    nodeType: 'group',
    children: [
      node({
        id: 20100,
        menuKey: 'partes_asistentes',
        labelKey: 'menu.partes_asistentes',
        text: 'Asistentes',
        nodeType: 'process',
        routeName: '/archivos/partes/asistentes',
      }),
    ],
  }),
]

describe('resolveShellHeaderCrumb (Partes O2)', () => {
  it('miga ES: Archivos · Asistentes', () => {
    const t = createAppTranslator('es', productI18nCatalogs.es)
    const crumb = resolveShellHeaderCrumb(
      archivosAsistentesTree,
      '/archivos/partes/asistentes',
      (key, fb) => t(key, fb),
    )
    expect(crumb).toBe('Archivos · Asistentes')
    expect(crumb).toContain('·')
  })

  it('miga FR: Fichiers · Assistants', () => {
    const t = createAppTranslator('fr', productI18nCatalogs.fr)
    const crumb = resolveShellHeaderCrumb(
      archivosAsistentesTree,
      '/archivos/partes/asistentes',
      (key, fb) => t(key, fb),
    )
    expect(crumb).toBe('Fichiers · Assistants')
  })
})