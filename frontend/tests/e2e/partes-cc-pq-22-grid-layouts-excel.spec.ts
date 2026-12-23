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

type LayoutFixture = {
  id: number
  layoutName: string
  stateJson: Record<string, unknown>
}

function createGridLayoutsHandler(layouts: LayoutFixture[], initialActiveId: number | null) {
  let activeLayoutId: number | null = initialActiveId

  const resolveActive = () => {
    if (activeLayoutId == null) {
      return {
        layoutId: null,
        layoutName: null,
        isSystem: null,
        isOwner: null,
        stateJson: null,
      }
    }
    const layout = layouts.find((item) => item.id === activeLayoutId)
    if (!layout) {
      return {
        layoutId: null,
        layoutName: null,
        isSystem: null,
        isOwner: null,
        stateJson: null,
      }
    }
    return {
      layoutId: layout.id,
      layoutName: layout.layoutName,
      isSystem: false,
      isOwner: true,
      stateJson: layout.stateJson,
    }
  }

  return async (route: Route) => {
    const url = route.request().url()
    const method = route.request().method()
    const fulfill = (resultado: unknown, status = 200) =>
      route.fulfill({
        status,
        contentType: 'application/json',
        body: JSON.stringify(envelope(resultado)),
      })

    if (url.includes('/active') && method === 'GET') {
      await fulfill(resolveActive())
      return
    }

    if (url.includes('/active') && method === 'PUT') {
      const body = route.request().postDataJSON() as { layoutId?: number | null }
      const nextId = body.layoutId == null ? null : Number(body.layoutId)
      activeLayoutId = Number.isFinite(nextId) ? nextId : null
      await fulfill(resolveActive())
      return
    }

    if (method === 'GET') {
      await fulfill({
        items: layouts.map((layout) => ({
          id: layout.id,
          layoutName: layout.layoutName,
          isSystem: false,
          isOwner: true,
        })),
      })
      return
    }

    await fulfill({ items: [] })
  }
}

function masivoListHandler(url: URL) {
  const pageNum = Number(url.searchParams.get('page') ?? 1)
  const pageSize = Number(url.searchParams.get('pageSize') ?? 20)
  const skip = (pageNum - 1) * pageSize
  const all = Array.from({ length: 25 }, (_, i) => tareaItem(i + 1))
  return {
    items: all.slice(skip, skip + pageSize),
    total: all.length,
  }
}

async function visibleDataRowCount(page: import('@playwright/test').Page): Promise<number> {
  return page.locator('[data-testid="partesMasivoGrid"] .dx-datagrid-rowsview .dx-data-row').count()
}

test.describe('CC PQ #22 — plantillas GEN-11 + export Excel', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      delete (window as Window & { showSaveFilePicker?: unknown }).showSaveFilePicker
    })
  })

  test('layout activo — API stateJson y recarga con pageSize del layout', async ({ page }) => {
    test.setTimeout(90_000)
    const layouts: LayoutFixture[] = [
      { id: 99, layoutName: 'CC22-20', stateJson: { paging: { pageSize: 20 } } },
    ]
    await mockMasivoSupervisorApis(page, masivoListHandler, {
      gridLayouts: createGridLayoutsHandler(layouts, 99),
    })
    await loginAsSupervisor(page)
    const pageSizeLayoutRequest = page.waitForRequest(
      (req) =>
        req.url().includes('/partes/tareas') &&
        new URL(req.url()).searchParams.get('pageSize') === '20',
      { timeout: 60_000 },
    )
    await page.goto('/partes/proceso-masivo')
    const activeResponse = await page.waitForResponse(
      (res) =>
        res.url().includes('/grid-layouts/active') &&
        res.request().method() === 'GET' &&
        res.status() === 200,
    )
    await expect(page.getByTestId('partesMasivoGrid')).toBeVisible({ timeout: 20_000 })
    await expect(page.getByTestId('gridLayoutsToolbar')).toBeVisible()
    await expect(
      page.getByTestId('gridLayouts.select').locator('.dx-texteditor-input'),
    ).toHaveValue(/CC22-20 \(\*\)/, { timeout: 10_000 })
    const activeJson = (await activeResponse.json()) as {
      resultado: { layoutId: number; stateJson: { paging: { pageSize: number } } }
    }
    expect(activeJson.resultado.layoutId).toBe(99)
    expect(activeJson.resultado.stateJson.paging.pageSize).toBe(20)
    await page.getByTestId('gridRefresh').click()
    await pageSizeLayoutRequest
    await expect.poll(() => visibleDataRowCount(page), { timeout: 30_000 }).toBe(20)
  })

  test('cambio de plantilla — PUT stateJson reaplica pageSize en grilla', async ({ page }) => {
    test.setTimeout(120_000)
    const layouts: LayoutFixture[] = [
      { id: 99, layoutName: 'Veinte', stateJson: { paging: { pageSize: 20 } } },
      { id: 100, layoutName: 'Cuarenta', stateJson: { paging: { pageSize: 40 } } },
    ]
    await mockMasivoSupervisorApis(page, masivoListHandler, {
      gridLayouts: createGridLayoutsHandler(layouts, 99),
    })
    await loginAsSupervisor(page)
    const pageSize20Request = page.waitForRequest(
      (req) =>
        req.url().includes('/partes/tareas') &&
        new URL(req.url()).searchParams.get('pageSize') === '20',
      { timeout: 60_000 },
    )
    await page.goto('/partes/proceso-masivo')
    await expect(page.getByTestId('partesMasivoGrid')).toBeVisible({ timeout: 20_000 })
    await page.getByTestId('gridRefresh').click()
    await pageSize20Request
    await expect.poll(() => visibleDataRowCount(page), { timeout: 30_000 }).toBe(20)

    const putResponse = page.waitForResponse(
      (res) =>
        res.url().includes('/grid-layouts/active') &&
        res.request().method() === 'PUT' &&
        res.status() === 200,
    )
    const layoutSelect = page.getByTestId('gridLayouts.select').getByRole('combobox')
    await layoutSelect.click()
    await page.getByRole('option', { name: /Cuarenta/i }).click()

    const putJson = (await (await putResponse).json()) as {
      resultado: { layoutId: number; stateJson: { paging: { pageSize: number } } }
    }
    expect(putJson.resultado.layoutId).toBe(100)
    expect(putJson.resultado.stateJson.paging.pageSize).toBe(40)
    await expect(layoutSelect).toHaveValue(/Cuarenta/i, { timeout: 10_000 })

    const putOriginalPromise = page.waitForResponse(
      (res) =>
        res.url().includes('/grid-layouts/active') &&
        res.request().method() === 'PUT' &&
        res.status() === 200,
    )
    await layoutSelect.click()
    await page.getByRole('option', { name: /<Original>|Original/i }).first().click()
    await putOriginalPromise
    await expect.poll(() => visibleDataRowCount(page), { timeout: 20_000 }).toBe(20)
  })

  test('export Excel — descarga .xlsx sin error', async ({ page }) => {
    test.setTimeout(90_000)
    await mockMasivoSupervisorApis(page, masivoListHandler, {
      gridLayouts: createGridLayoutsHandler(
        [{ id: 99, layoutName: 'CC22', stateJson: {} }],
        99,
      ),
    })
    await loginAsSupervisor(page)
    await page.goto('/partes/proceso-masivo')
    await expect(page.getByTestId('partesMasivoGrid')).toBeVisible({ timeout: 20_000 })
    await expect(page.getByTestId('gridExport')).toBeEnabled({ timeout: 15_000 })

    const consoleErrors: string[] = []
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text())
      }
    })

    await page.getByTestId('gridExport').click()
    await expect
      .poll(
        async () =>
          page.evaluate(() => {
            const probe = (window as Window & { __paqLastGridExport?: { byteLength: number } })
              .__paqLastGridExport
            return probe?.byteLength ?? 0
          }),
        { timeout: 45_000 },
      )
      .toBeGreaterThan(100)
    expect(consoleErrors.join('\n')).not.toMatch(/gridExportFailed|exportDataGrid|exceljs/i)
  })
})