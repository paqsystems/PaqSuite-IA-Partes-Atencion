import { expect, test } from '@playwright/test'
import { loginLabUser } from './helpers/e2eLabAuth'
import { mockCargaDiariaTareasEmpty, waitCargaDiariaGridReady } from './helpers/partesCargaDiariaE2e'

/**
 * TR-009: Carga diaria muestra toolbar Excel GEN (plantilla + importar).
 * Requiere backend lab (GEN-34).
 */
test('carga diaria muestra toolbar importacion excel', async ({ page }) => {
  test.setTimeout(90_000)
  await mockCargaDiariaTareasEmpty(page)
  await loginLabUser(page)

  await page.goto('/partes/carga-diaria')
  await expect(page.getByTestId('partesCargaPage')).toBeVisible({ timeout: 20_000 })
  await waitCargaDiariaGridReady(page)
  await expect(page.getByTestId('excelImport.toolbar')).toBeVisible({ timeout: 15_000 })
  await expect(page.getByTestId('excelImport.template')).toBeVisible()
  await expect(page.getByTestId('gridExport')).toBeVisible({ timeout: 15_000 })
  await expect(page.getByText('toolbar.items[1].template')).toHaveCount(0)
})
