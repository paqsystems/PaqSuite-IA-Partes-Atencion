import type { Page } from '@playwright/test'
import { expect } from '@playwright/test'
import { waitPartesGridOverlaySettled } from './partesGridOverlayE2e'

/** Grilla remota: esperar fin del overlay global de proceso antes de clickear acciones. */
export async function waitCargaDiariaGridReady(page: Page, timeoutMs = 90_000): Promise<void> {
  const tareasDone = page
    .waitForResponse(
      (res) => res.url().includes('/partes/tareas') && res.request().method() === 'GET' && res.ok(),
      { timeout: timeoutMs },
    )
    .catch(() => null)
  await expect(page.getByTestId('partesCargaGrid')).toBeVisible({ timeout: 30_000 })
  await waitPartesGridOverlaySettled(page, timeoutMs)
  await tareasDone
}

/** Catálogos mínimos para que `openCreate` no espere RDS en el modal de alta. */
export async function mockCargaDiariaCatalogosAlta(page: Page): Promise<void> {
  await page.route('**/api/v1/partes/catalogos/**', async (route) => {
    if (route.request().method() !== 'GET') {
      await route.continue()
      return
    }
    const url = route.request().url()
    let items: Record<string, unknown>[] = []
    if (url.includes('tipos-tarea')) {
      items = [
        { id: 601, code: 'GEN', descripcion: 'General', isDefault: true, isGenerico: true },
      ]
    }
    if (url.includes('clientes')) {
      items = [{ id: 1, code: 'CLI', nombre: 'Cliente E2E', activo: true }]
    }
    if (url.includes('asistentes')) {
      items = [{ id: 1, code: 'PQ', nombre: 'PQ Lab', activo: true }]
    }
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ error: 0, respuesta: 'ok', resultado: { items } }),
    })
  })
}

/** Evita carga remota lenta contra RDS en tests que solo abren el modal de alta. */
export async function mockCargaDiariaTareasEmpty(page: Page): Promise<void> {
  await page.route('**/api/v1/partes/tareas**', async (route) => {
    if (route.request().method() !== 'GET') {
      // `continue()` iría a red y no invoca handlers POST registrados antes; `fallback` delega al siguiente match.
      await route.fallback()
      return
    }
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        error: 0,
        respuesta: 'ok',
        resultado: { items: [], total: 0 },
      }),
    })
  })
}