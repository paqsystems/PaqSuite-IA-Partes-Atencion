import { expect, test } from '@playwright/test'
import { cargaGridLocator, openCargaDiariaGrid, pagedTareasHandler } from './helpers/partesCargaPagingE2e'

test.describe('CC PQ #23 — carga diaria paginación remota', () => {
  test.describe.configure({ mode: 'serial' })
  test('CA-23-01/02: página 2 distinta de página 1 y total del filtro estable', async ({ page }) => {
    test.setTimeout(90_000)
    const total = 25
    const listRequests: URL[] = []

    await openCargaDiariaGrid(page, (url) => {
      listRequests.push(url)
      return pagedTareasHandler(total)(url)
    })

    const grid = cargaGridLocator(page)
    await expect(page.getByText(`Total: ${total}`, { exact: true })).toBeVisible({ timeout: 15_000 })

    const dataRows = grid.locator('.dx-data-row')
    await expect(dataRows.first()).toBeVisible({ timeout: 15_000 })
    await expect(dataRows).toHaveCount(20)
    await expect(grid.getByText('obs-1', { exact: true })).toBeVisible()
    await expect(grid.getByText('obs-20', { exact: true })).toBeVisible()
    await expect(grid.getByText('obs-21', { exact: true })).not.toBeVisible()

    const firstList = listRequests.find((u) => u.searchParams.get('page') === '1')
    expect(firstList).toBeTruthy()
    expect(firstList?.searchParams.get('pageSize')).toBe('20')
    expect(firstList?.searchParams.get('fechaDesde')).toBeTruthy()
    expect(firstList?.searchParams.get('fechaHasta')).toBeTruthy()

    const nextPage = grid.getByRole('button', { name: 'Página siguiente' })
    await expect(nextPage).toBeEnabled({ timeout: 10_000 })
    const page2Request = page.waitForRequest(
      (req) =>
        req.url().includes('/partes/tareas') &&
        new URL(req.url()).searchParams.get('page') === '2',
    )
    await nextPage.click()
    const req2 = await page2Request
    expect(new URL(req2.url()).searchParams.get('pageSize')).toBe('20')

    await expect(grid.getByText('obs-21', { exact: true })).toBeVisible({ timeout: 15_000 })
    await expect(grid.getByText('obs-25', { exact: true })).toBeVisible()
    await expect(grid.getByText('obs-1', { exact: true })).not.toBeVisible()
    await expect(page.getByText(`Total: ${total}`, { exact: true })).toBeVisible()
  })

  test('CA-23-03: navegar a página 3 mantiene pageSize=20 en el API', async ({ page }) => {
    test.setTimeout(90_000)
    await openCargaDiariaGrid(page, pagedTareasHandler(100))

    const grid = cargaGridLocator(page)
    await expect(grid.locator('.dx-data-row').first()).toBeVisible({ timeout: 15_000 })
    await expect(grid.locator('.dx-data-row')).toHaveCount(20)

    const page3Request = page.waitForRequest((req) => {
      if (!req.url().includes('/partes/tareas') || req.method() !== 'GET') {
        return false
      }
      const parsed = new URL(req.url())
      return parsed.searchParams.get('page') === '3' && parsed.searchParams.get('pageSize') === '20'
    })

    await grid.getByRole('button', { name: 'Página siguiente' }).click()
    await grid.getByRole('button', { name: 'Página siguiente' }).click()
    await page3Request

    await expect(grid.getByText('obs-41', { exact: true })).toBeVisible({ timeout: 15_000 })
    await expect(grid.getByText('obs-1', { exact: true })).not.toBeVisible()
  })

  test('cambio de filtro estado dispara GET remoto con estadoCerrado=abiertas', async ({ page }) => {
    test.setTimeout(90_000)
    await openCargaDiariaGrid(page, pagedTareasHandler(5))

    const grid = cargaGridLocator(page)
    await expect(grid.locator('.dx-data-row').first()).toBeVisible({ timeout: 15_000 })

    const filterRequest = page.waitForRequest((req) => {
      if (!req.url().includes('/partes/tareas') || req.method() !== 'GET') {
        return false
      }
      return new URL(req.url()).searchParams.get('estadoCerrado') === 'abiertas'
    })

    const estadoBox = page.getByTestId('partesCargaFiltros').locator('.dx-selectbox').last()
    await estadoBox.click()
    await page.getByRole('option', { name: 'Abiertas' }).click()
    await page.getByTestId('partesCargaSearch').click()
    await filterRequest
  })

  test('CA-23-04: eliminar en página 2 llama DELETE y refresca la grilla', async ({ page }) => {
    test.setTimeout(90_000)
    await openCargaDiariaGrid(page, pagedTareasHandler(25))

    const grid = cargaGridLocator(page)
    await expect(grid.locator('.dx-data-row').first()).toBeVisible({ timeout: 15_000 })

    await grid.getByRole('button', { name: 'Página siguiente' }).click()
    await expect(grid.getByText('obs-21', { exact: true })).toBeVisible({ timeout: 15_000 })

    const deleteRequest = page.waitForRequest(
      (req) => req.method() === 'DELETE' && /\/partes\/tareas\/21(\?|$)/.test(req.url()),
    )
    const reloadAfterDelete = page.waitForRequest(
      (req) => req.method() === 'GET' && req.url().includes('/partes/tareas'),
    )

    const row21 = grid.locator('.dx-data-row').filter({ hasText: 'obs-21' })
    await row21.locator('.dx-icon-trash').click()
    await page.getByRole('button', { name: 'Sí' }).click()

    await deleteRequest
    await reloadAfterDelete
    await expect(page.locator('.dx-dialog')).toHaveCount(0)
  })
})