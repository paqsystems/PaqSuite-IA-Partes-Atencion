import { expect, test } from '@playwright/test'
import { loginLabUser } from './helpers/e2eLabAuth'
import { waitPartesGridOverlaySettled } from './helpers/partesGridOverlayE2e'

test('supervisor abre carga de paquetes y el error de alta queda en el formulario', async ({
  page,
}) => {
  test.setTimeout(90_000)
  await loginLabUser(page)
  await page.goto('/partes/carga-paquetes')
  await expect(page.getByTestId('partesCargaPaquetesPage')).toBeVisible({ timeout: 30_000 })
  await expect(page.getByTestId('partesCargaPaquetesGrid')).toBeVisible({ timeout: 30_000 })
  await waitPartesGridOverlaySettled(page)
  await expect(page.getByTestId('partesCargaPaquetesAdd')).toBeVisible()
  await page.getByTestId('partesCargaPaquetesAdd').click()
  await expect(page.getByTestId('partesCargaPaquetesForm')).toBeVisible({ timeout: 10_000 })
  await page.getByTestId('partesCargaPaquetesSave').click()
  await expect(page.getByTestId('partesCargaPaquetesFormError')).toBeVisible({ timeout: 5_000 })
  await expect(page.getByTestId('partesCargaPaquetesForm')).toBeVisible()
  await expect(page.getByTestId('partesCargaPaquetesSmartCapture')).toBeVisible()
})
