import { expect, test } from '@playwright/test'
import { e2eLoginPassword, e2eLoginUser } from './helpers/e2eLabAuth'
import { withTenantQuery } from './helpers/uiScreenshotCapture'

const baseUrl = (process.env.PW_BASE_URL ?? process.env.PLAYWRIGHT_BASE_URL ?? '').trim()
const isPreview =
  process.env.PW_E2E_PREVIEW === '1' ||
  /dev\.partesatencion\.paqsystems\.com|partesatencion-dev\.paqsystems\.com/i.test(baseUrl)

test.describe('CC PQ #26 — Excel import popup UI (preview)', () => {
  test.skip(!isPreview, 'PW_BASE_URL=partesatencion-dev.paqsystems.com + PW_VERCEL_SHARE si hay SSO')

  test('modal importar Excel: cabecera acento y botones visibles (P-08)', async ({ page }) => {
    test.setTimeout(120_000)

    await page.goto(withTenantQuery('/login'))
    await page.getByTestId('loginUsuario').locator('input').fill(e2eLoginUser)
    await page.getByTestId('loginPassword').locator('input').fill(e2eLoginPassword)
    await page.getByTestId('loginSubmit').click()
    await expect(page).toHaveURL(/\/partes/, { timeout: 90_000 })
    await expect
      .poll(() => page.evaluate(() => localStorage.getItem('paqAuthSession')), { timeout: 30_000 })
      .not.toBeNull()

    await page.goto(withTenantQuery('/partes/carga-diaria'), { waitUntil: 'networkidle' })
    if (await page.getByTestId('loginSubmit').isVisible().catch(() => false)) {
      await page.getByTestId('loginUsuario').locator('input').fill(e2eLoginUser)
      await page.getByTestId('loginPassword').locator('input').fill(e2eLoginPassword)
      await page.getByTestId('loginSubmit').click()
      await expect(page).toHaveURL(/\/partes/, { timeout: 90_000 })
      await page.goto(withTenantQuery('/partes/carga-diaria'), { waitUntil: 'networkidle' })
    }

    const cargaReady = page.getByTestId('partesCargaPage')
    if (!(await cargaReady.isVisible().catch(() => false))) {
      await page.getByRole('link', { name: /carga diaria/i }).click({ timeout: 30_000 })
    }
    await expect(cargaReady).toBeVisible({ timeout: 90_000 })
    await expect(page.getByTestId('excelImport.toolbar')).toBeVisible({ timeout: 30_000 })

    await page.getByTestId('excelImport.import').click()
    await expect(page.getByTestId('excelImport.modal')).toBeVisible({ timeout: 20_000 })
    await expect(page.locator('.pqProcessMessagePopup--accentTitle').first()).toBeVisible()

    for (const testId of ['excelImport.close', 'excelImport.validate', 'excelImport.process']) {
      await expect(page.getByTestId(testId)).toBeVisible()
    }

    const closeBtn = page.getByTestId('excelImport.close')
    const borderWidth = await closeBtn.evaluate((el) => {
      const btn = el.closest('.dx-button') ?? el
      return Number.parseFloat(getComputedStyle(btn as Element).borderTopWidth || '0')
    })
    expect(borderWidth).toBeGreaterThan(0)

    const selectFile = page.getByTestId('excelImport.selectFile')
    if (await selectFile.isVisible().catch(() => false)) {
      const selectBorder = await selectFile.evaluate((el) => {
        const btn = el.closest('.dx-button') ?? el
        return Number.parseFloat(getComputedStyle(btn as Element).borderTopWidth || '0')
      })
      expect(selectBorder).toBeGreaterThan(0)
    }
  })
})