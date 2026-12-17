import { expect, test } from '@playwright/test'
import {
  expectedTiposClienteSubtitle,
  mockProcessDescriptionApis,
} from './helpers/partesProcessDescriptionE2e'

/**
 * Cabecera §4.3 — párrafo bajo el título del proceso (GEN-101).
 * Usa PAQ_REPO_LAB=1 vía playwright.config webServer env + .env.local si existe.
 */
test.describe('descripción de proceso en cabecera', () => {
  test('Tipos de cliente muestra subtítulo desde menú / catálogo menu.desc.*', async ({
    page,
  }) => {
    test.setTimeout(90_000)
    await mockProcessDescriptionApis(page)

    await page.goto('/login')
    await page.getByTestId('loginUsuario').locator('input').fill('admin')
    await page.getByTestId('loginPassword').locator('input').fill('Paqsystems')
    await page.getByTestId('loginSubmit').click()

    await page.goto('/archivos/partes/tipos-cliente')

    await expect(page.getByTestId('processPageLayout')).toBeVisible({ timeout: 45_000 })
    await expect(page.getByTestId('processPageHead')).toBeVisible()
    await expect(page.getByTestId('processPageSubtitle')).toHaveText(expectedTiposClienteSubtitle, {
      timeout: 15_000,
    })
  })
})