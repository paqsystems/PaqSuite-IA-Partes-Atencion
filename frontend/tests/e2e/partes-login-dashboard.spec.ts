import { expect, test } from '@playwright/test'
import { loginLabUser } from './helpers/e2eLabAuth'

/**
 * Requiere backend en VITE_API_PROXY_TARGET (lab GEN-34).
 */
test('login admin llega al dashboard Partes', async ({ page }) => {
  test.setTimeout(90_000)
  await loginLabUser(page)
  await expect(page.getByTestId('partesDashboardRoot')).toBeVisible({ timeout: 30_000 })
})