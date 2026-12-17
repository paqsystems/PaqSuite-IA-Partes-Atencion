import { expect, test } from '@playwright/test'
import { loginLabUser } from './helpers/e2eLabAuth'

/** Prod PAQ: usar `https://partesatencion.paqsystems.com` (tenant vía `?cliente=PAQ`). El subdominio `paq.*` redirige y rompe cookies en Playwright. */
const baseUrl = (process.env.PW_BASE_URL ?? process.env.PLAYWRIGHT_BASE_URL ?? '').trim()
const isProdPaq =
  process.env.PW_E2E_PROD === '1' ||
  /partesatencion\.paqsystems\.com/i.test(baseUrl)

test.describe('Smoke PAQ prod — carga diaria (API real)', () => {
  test.skip(!isProdPaq, 'PW_BASE_URL=https://partesatencion.paqsystems.com PW_TENANT=PAQ PW_E2E_PROD=1')

  test('filtros, grilla coherente con Total, plantilla y catálogo cliente', async ({ page }) => {
    test.setTimeout(180_000)

    const listResponse = page.waitForResponse(
      (res) =>
        res.request().method() === 'GET' &&
        res.url().includes('/api/v1/partes/tareas') &&
        res.ok(),
      { timeout: 90_000 },
    )

    await loginLabUser(page, { postLoginUrl: /\/partes/, timeoutMs: 90_000 })
    await expect
      .poll(() => page.evaluate(() => localStorage.getItem('paqAuthSession')), {
        timeout: 30_000,
      })
      .not.toBeNull()

    await page.goto('/partes/carga-diaria?cliente=PAQ', { waitUntil: 'networkidle' })
    if (await page.getByTestId('loginSubmit').isVisible().catch(() => false)) {
      await page.getByTestId('loginUsuario').locator('input').fill(process.env.PW_LOGIN_USER ?? 'PQ')
      await page.getByTestId('loginPassword').locator('input').fill(process.env.PW_LOGIN_PASSWORD ?? '')
      await page.getByTestId('loginSubmit').click()
      await expect(page).toHaveURL(/\/partes/, { timeout: 90_000 })
      await page.goto('/partes/carga-diaria?cliente=PAQ', { waitUntil: 'networkidle' })
    }

    const cargaReady = page.getByTestId('partesCargaPage')
    if (!(await cargaReady.isVisible().catch(() => false))) {
      await page.getByRole('link', { name: /carga diaria/i }).click({ timeout: 30_000 })
    }
    await expect(cargaReady).toBeVisible({ timeout: 90_000 })

    const filtros = page.getByTestId('partesCargaFiltros')
    const dateInputs = filtros.locator('.dx-datebox .dx-texteditor-input')
    await dateInputs.nth(0).click()
    await dateInputs.nth(0).fill('16/11/2026')
    await dateInputs.nth(0).press('Tab')
    await dateInputs.nth(1).click()
    await dateInputs.nth(1).fill('15/12/2026')
    await dateInputs.nth(1).press('Tab')

    const selectBoxes = filtros.locator('.dx-selectbox')
    const asistenteBox = selectBoxes.nth(1)

    await asistenteBox.click()
    await page.getByRole('option', { name: /MB — Mariela Barberena/i }).click({ timeout: 30_000 })

    await page.getByTestId('partesCargaSearch').click()
    const listRes = await listResponse
    const listJson = (await listRes.json()) as {
      resultado?: { total?: number; items?: unknown[] }
    }
    const apiTotal = Number(listJson.resultado?.total ?? 0)

    await expect(page.getByText(/Total:\s*\d+/).first()).toBeVisible({ timeout: 45_000 })
    const totalLine = await page.getByText(/Total:\s*\d+/).first().textContent()
    const uiTotal = Number(totalLine?.match(/(\d+)/)?.[1] ?? -1)
    expect(uiTotal).toBe(apiTotal)

    const rows = page.getByTestId('partesCargaGrid').locator('.dx-datagrid-rowsview .dx-data-row')
    if (apiTotal > 0) {
      await expect(rows.first()).toBeVisible({ timeout: 45_000 })
      const rowCount = await rows.count()
      expect(rowCount).toBeGreaterThan(0)
      await expect(page.getByTestId('partesCargaGrid')).not.toContainText('Sin datos')
    }

    const clienteBox = selectBoxes.first()
    await clienteBox.click()
    await expect(page.getByRole('option').first()).toBeVisible({ timeout: 30_000 })
    await page.keyboard.press('Escape')

    const layoutSelect = page
      .getByTestId('partesCargaGrid')
      .locator('.dx-selectbox')
      .filter({ hasText: /Plantilla|Básico/i })
      .first()
    if (await layoutSelect.isVisible().catch(() => false)) {
      await layoutSelect.click()
      const option = page.locator('.dx-overlay-content .dx-list-item').filter({ hasText: /Básico/i }).first()
      if (await option.isVisible().catch(() => false)) {
        await option.click()
        await page.waitForTimeout(2500)
        if (apiTotal > 0) {
          await expect(rows.first()).toBeVisible({ timeout: 45_000 })
        }
      }
    }
  })
})