import { expect, test } from '@playwright/test'
import {
  assertNoDxE1037,
  groupCargaGridByCliente,
  cargaGrid,
  cargaSmartListHandler,
  clickColumnSort,
  createCargaGridLayoutsHandler,
  openCargaDiariaExhaustive,
  type LayoutFixture,
} from './helpers/partesCargaDiariaGridExhaustiveE2e'

/**
 * Humo exhaustivo CC #24 en una sola sesión (orden, pie, agrupación, layouts, export).
 */
test('CC PQ #24 — carga diaria: grilla remota, layouts GEN-11 y Excel', async ({ page }) => {
  test.setTimeout(300_000)

  const total = 25
  const layouts: LayoutFixture[] = [
    { id: 301, layoutName: 'CC24-Veinte', stateJson: { paging: { pageSize: 20 } } },
  ]
  const layoutsHandler = createCargaGridLayoutsHandler(layouts, 301)
  let sawDistinctCliente = false

  await openCargaDiariaExhaustive(
    page,
    (url) => {
      if (url.searchParams.get('distinctField') === 'clienteNombre') {
        sawDistinctCliente = true
      }
      return cargaSmartListHandler(total)(url)
    },
    layoutsHandler,
  )

  const grid = cargaGrid(page)
  await expect(page.getByText(`Total: ${total}`, { exact: true })).toBeVisible({ timeout: 20_000 })
  await expect(grid.locator('.dx-data-row')).toHaveCount(20)
  await assertNoDxE1037(page)

  const sortFechaAsc = page.waitForRequest((req) => {
    const u = new URL(req.url())
    return (
      req.url().includes('/partes/tareas') &&
      u.searchParams.get('sortField') === 'fecha' &&
      u.searchParams.get('sortOrder') === 'asc'
    )
  })
  await clickColumnSort(page, 'Fecha')
  await sortFechaAsc
  await expect(grid.getByText('obs-1', { exact: true })).toBeVisible({ timeout: 20_000 })

  const footer = grid.locator('.dx-datagrid-total-footer')
  await expect
    .poll(async () => footer.innerText(), { timeout: 30_000 })
    .toMatch(/Sumar:\s*20[,.]00\s*h/i)

  const page2Req = page.waitForRequest(
    (req) =>
      req.url().includes('/partes/tareas') &&
      new URL(req.url()).searchParams.get('page') === '2',
  )
  await grid.getByRole('button', { name: 'Página siguiente' }).click()
  await page2Req
  // Fechas cíclicas cada 20 ids: tras sort fecha asc, pág. 2 empieza en id 16 (no 21).
  await expect(grid.getByText('obs-16', { exact: true })).toBeVisible({ timeout: 15_000 })

  const groupLoad = page.waitForRequest(
    (req) => new URL(req.url()).searchParams.get('distinctField') === 'clienteNombre',
    { timeout: 45_000 },
  )
  await groupCargaGridByCliente(page)
  await groupLoad
  await assertNoDxE1037(page)
  expect(sawDistinctCliente).toBe(true)

  await page.locator('.dx-datagrid-column-chooser-button').click()
  const chooser = page.locator('.dx-datagrid-column-chooser-mode-select').first()
  await expect(chooser).toBeVisible({ timeout: 10_000 })
  const obsItem = chooser.locator('.dx-treeview-item').filter({ hasText: /^Observación$/ })
  await expect(obsItem).toBeVisible({ timeout: 10_000 })
  await page.evaluate(() => {
    window.__paqE2eGrid?.setColumnVisible('partesCargaGrid', 'observacion', false)
  })
  await page.keyboard.press('Escape')
  await expect(
    grid.locator('.dx-datagrid-headers').getByRole('columnheader', { name: /Observación/i }),
  ).toHaveCount(0, { timeout: 15_000 })

  await expect(page.getByTestId('gridLayoutsToolbar')).toBeVisible()
  await expect(page.getByTestId('gridLayouts.select').locator('.dx-texteditor-input')).toHaveValue(
    /CC24-Veinte \(\*\)/,
  )

  await page.getByTestId('gridLayouts.saveAs').click()
  await expect(page.getByTestId('gridLayouts.saveAsForm')).toBeVisible()
  const postLayout = page.waitForRequest(
    (req) => req.method() === 'POST' && req.url().includes('/grid-layouts'),
  )
  await page.getByTestId('gridLayouts.saveAsName').locator('input').fill('CC24-Nueva')
  await page.getByTestId('gridLayouts.saveAsConfirm').click()
  await postLayout

  const putLayout = page.waitForRequest(
    (req) => req.method() === 'PUT' && /\/grid-layouts\/\d+/.test(req.url()),
  )
  await page.getByTestId('gridLayouts.save').click()
  await putLayout

  const layoutSelect = page.getByTestId('gridLayouts.select').getByRole('combobox')
  const putOriginal = page.waitForResponse(
    (res) =>
      res.url().includes('/grid-layouts/active') &&
      res.request().method() === 'PUT' &&
      res.status() === 200,
  )
  await layoutSelect.click()
  await page.getByRole('option', { name: /<Original>|Original/i }).first().click()
  await putOriginal

  await page.evaluate(() => {
    window.__paqE2eGrid?.clearGrouping('partesCargaGrid')
  })
  await expect(
    grid.locator('.dx-datagrid-headers').getByRole('columnheader', { name: /Cliente/i }),
  ).toBeVisible({ timeout: 20_000 })

  const sortCliente = page.waitForRequest((req) => {
    const u = new URL(req.url())
    return (
      req.url().includes('/partes/tareas') &&
      u.searchParams.get('sortField') === 'clienteNombre' &&
      u.searchParams.get('sortOrder') === 'asc'
    )
  })
  await clickColumnSort(page, 'Cliente')
  await sortCliente

  const filterReq = page.waitForRequest((req) => {
    const u = new URL(req.url())
    return req.url().includes('/partes/tareas') && u.searchParams.get('clienteNombre') === 'Alpha'
  })
  await page.evaluate(() => {
    window.__paqE2eGrid?.setColumnFilterValue('partesCargaGrid', 'clienteNombre', 'Alpha')
  })
  await filterReq

  await page.getByTestId('gridRefresh').click()
  await expect(grid.locator('.dx-data-row').first()).toBeVisible({ timeout: 20_000 })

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

  expect(consoleErrors.join('\n')).not.toMatch(/gridExportFailed|exportDataGrid|E1037/i)
  await assertNoDxE1037(page)
})