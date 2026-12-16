import { expect, test } from '@playwright/test'
import { loginLabUser } from './helpers/e2eLabAuth'
import {
  mockCargaDiariaCatalogosAlta,
  mockCargaDiariaTareasEmpty,
  waitCargaDiariaGridReady,
} from './helpers/partesCargaDiariaE2e'

test('alta de carga diaria precarga tipo de tarea default', async ({ page }) => {
  test.setTimeout(90_000)
  const defaultId = 601
  await mockCargaDiariaTareasEmpty(page)
  await mockCargaDiariaCatalogosAlta(page)
  await page.route('**/api/v1/partes/catalogos/tipos-tarea**', async (route) => {
    if (route.request().method() !== 'GET') {
      await route.continue()
      return
    }
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        error: 0,
        respuesta: 'ok',
        resultado: {
          items: [
            { id: 500, code: 'AAA', descripcion: 'Primero', isDefault: false, isGenerico: true },
            {
              id: defaultId,
              code: 'GEN',
              descripcion: 'General',
              isDefault: true,
              isGenerico: true,
            },
          ],
        },
      }),
    })
  })
  await loginLabUser(page)
  await page.goto('/partes/carga-diaria')
  await waitCargaDiariaGridReady(page)
  await page.getByTestId('partesCargaAdd').click()
  await expect(page.getByTestId('partesCargaForm')).toBeVisible({ timeout: 10_000 })
  await expect(page.getByTestId('partesCargaTipoTarea').locator('input[type="hidden"]')).toHaveValue(
    String(defaultId),
    { timeout: 10_000 }
  )
})

test('Guardar alta incompleta muestra el error dentro del formulario', async ({ page }) => {
  test.setTimeout(90_000)
  await mockCargaDiariaTareasEmpty(page)
  await mockCargaDiariaCatalogosAlta(page)
  await loginLabUser(page)
  await page.goto('/partes/carga-diaria')
  await waitCargaDiariaGridReady(page)
  await page.getByTestId('partesCargaAdd').click()
  await expect(page.getByTestId('partesCargaForm')).toBeVisible({ timeout: 10_000 })
  await page.getByTestId('partesCargaSave').click()
  await expect(page.getByTestId('partesCargaError')).toBeVisible({ timeout: 5_000 })
  await expect(page.getByTestId('partesCargaForm')).toBeVisible()
})
