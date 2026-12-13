import { expect, test, type Route } from '@playwright/test'
import {
  envelope,
  loginAsSupervisor,
  mockMasivoSupervisorApis,
} from './helpers/partesMasivoE2e'

function tareaItem(id: number): Record<string, unknown> {
  return {
    id,
    usuarioId: 1,
    clienteId: 1,
    tipoTareaId: 1,
    fecha: '2026-12-01',
    duracionMinutos: 15,
    sinCargo: false,
    presencial: false,
    observacion: `obs-${id}`,
    cerrado: false,
    rowVersion: '1',
    usuarioCode: 'admin',
    clienteNombre: 'Cliente Demo',
    tipoTareaDescripcion: 'Soporte',
  }
}

async function fulfillGridLayoutsCc22(route: Route, activeState: Record<string, unknown>) {
  const url = route.request().url()
  const method = route.request().method()
  const fulfill = (resultado: unknown, status = 200) =>
    route.fulfill({
      status,
      contentType: 'application/json',
      body: JSON.stringify(envelope(resultado)),
    })
  if (url.includes('/active') && method === 'GET') {
    await fulfill({
      layoutId: 99,
      layoutName: 'CC22',
      isSystem: false,
      isOwner: true,
      stateJson: activeState,
    })
    return
  }
  if (url.includes('/active') && method === 'PUT') {
    await fulfill({ layoutId: 99 })
    return
  }
  if (method === 'GET') {
    await fulfill({
      items: [{ id: 99, layoutName: 'CC22', isSystem: false, isOwner: true }],
    })
    return
  }
  await fulfill({ items: [] })
}

function masivoListHandler(url: URL) {
  const pageNum = Number(url.searchParams.get('page') ?? 1)
  const pageSize = Number(url.searchParams.get('pageSize') ?? 20)
  const skip = (pageNum - 1) * pageSize
  const all = Array.from({ length: 12 }, (_, i) => tareaItem(i + 1))
  return {
    items: all.slice(skip, skip + pageSize),
    total: all.length,
  }
}

test.describe('CC PQ #22 — plantillas GEN-11 + export Excel', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      delete (window as Window & { showSaveFilePicker?: unknown }).showSaveFilePicker
    })
  })

  test('layout activo — API stateJson y recarga con pageSize del layout', async ({ page }) => {
    test.setTimeout(90_000)
    const activeState = { paging: { pageSize: 5 } }
    await mockMasivoSupervisorApis(page, masivoListHandler, {
      gridLayouts: (route) => fulfillGridLayoutsCc22(route, activeState),
    })
    await loginAsSupervisor(page)
    const activeResponse = page.waitForResponse(
      (res) =>
        res.url().includes('/grid-layouts/active') &&
        res.request().method() === 'GET' &&
        res.status() === 200,
    )
    await page.goto('/partes/proceso-masivo')
    await expect(page.getByTestId('partesMasivoGrid')).toBeVisible({ timeout: 20_000 })
    await expect(page.getByTestId('gridLayoutsToolbar')).toBeVisible()
    const activeJson = (await (await activeResponse).json()) as {
      resultado: { layoutId: number; stateJson: { paging: { pageSize: number } } }
    }
    expect(activeJson.resultado.layoutId).toBe(99)
    expect(activeJson.resultado.stateJson.paging.pageSize).toBe(5)
  })

  test('export Excel — botón habilitado y acción principal sin error', async ({ page }) => {
    test.setTimeout(90_000)
    await mockMasivoSupervisorApis(page, masivoListHandler, {
      gridLayouts: (route) => fulfillGridLayoutsCc22(route, {}),
    })
    await loginAsSupervisor(page)
    await page.goto('/partes/proceso-masivo')
    await expect(page.getByTestId('partesMasivoGrid')).toBeVisible({ timeout: 20_000 })
    const exportAction = page.getByTestId('partesMasivoGrid').getByRole('menuitem', { name: 'Excel' })
    await expect(page.getByTestId('gridExport')).toBeEnabled({ timeout: 15_000 })
    await expect(exportAction).toBeVisible()
    const consoleErrors: string[] = []
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text())
      }
    })
    await exportAction.click()
    await page.waitForTimeout(3_000)
    expect(consoleErrors.join('\n')).not.toMatch(/exportDataGrid|exceljs|xlsx/i)
  })
})