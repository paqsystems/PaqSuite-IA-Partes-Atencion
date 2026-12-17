import type { Page, Route } from '@playwright/test'
import { menuDescEs } from '../../../src/features/auth/productI18nMenuDesc'
import { envelope, supervisorLoginResultado } from './partesMasivoE2e'

const tiposClienteMenuNode = {
  id: 20300,
  menuKey: 'partes_tipos_cliente',
  labelKey: 'menu.partes_tipos_cliente',
  text: 'Tipos de cliente',
  routeName: '/archivos/partes/tipos-cliente',
  nodeType: 'process' as const,
  descriptionKey: 'menu.desc.partes_tipos_cliente',
  descriptionText: 'Clasificación comercial de los clientes.',
  permissions: { create: true, delete: true, update: true, read: true },
}

const archivosMenu = {
  id: 20000,
  menuKey: 'archivos',
  text: 'Archivos',
  routeName: '/archivos',
  nodeType: 'group' as const,
  children: [tiposClienteMenuNode],
}

export const expectedTiposClienteSubtitle =
  menuDescEs['menu.desc.partes_tipos_cliente']

/** Login admin + menú con descripción API + listado tipos-cliente vacío. */
export async function mockProcessDescriptionApis(page: Page): Promise<void> {
  await page.route('**/api/v1/**', async (route: Route) => {
    const url = route.request().url()
    const method = route.request().method()
    const fulfill = (body: unknown, status = 200) =>
      route.fulfill({
        status,
        contentType: 'application/json',
        body: JSON.stringify(body),
      })

    if (url.includes('/auth/login') || url.includes('/auth/me')) {
      await fulfill(envelope(supervisorLoginResultado))
      return
    }
    if (url.includes('/user/preferences')) {
      await fulfill(envelope({ openInNewTab: false }))
      return
    }
    if (url.includes('/user/menu')) {
      await fulfill(
        envelope({
          items: [
            {
              id: 10000,
              menuKey: 'partes',
              text: 'Partes',
              routeName: '/partes',
              nodeType: 'group',
              children: [archivosMenu],
            },
          ],
        }),
      )
      return
    }
    if (url.includes('/grid-layouts')) {
      if (url.includes('/active')) {
        await fulfill(envelope({ layoutId: null, layoutName: null, stateJson: null }))
        return
      }
      await fulfill(envelope({ items: [] }))
      return
    }
    if (url.includes('/partes/tipos-cliente') && method === 'GET' && !url.match(/\/\d+(\?|$)/)) {
      await fulfill(envelope({ items: [], total: 0 }))
      return
    }

    await route.continue()
  })
}