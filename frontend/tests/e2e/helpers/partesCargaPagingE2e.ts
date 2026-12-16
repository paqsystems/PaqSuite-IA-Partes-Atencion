import type { Page } from '@playwright/test'
import { expect } from '@playwright/test'
import { loginAsSupervisor, mockMasivoSupervisorApis, type MasivoTareasListHandler } from './partesMasivoE2e'

export function cargaDiariaTareaItem(id: number): Record<string, unknown> {
  return {
    id,
    usuarioId: 1,
    clienteId: 1,
    tipoTareaId: 1,
    fecha: '2026-11-16',
    duracionMinutos: 15,
    sinCargo: false,
    presencial: false,
    observacion: `obs-${id}`,
    cerrado: false,
    rowVersion: '1',
    usuarioCode: 'admin',
    clienteNombre: 'Cliente',
    tipoTareaDescripcion: 'General',
  }
}

/** Mock paginado coherente: `total` filas lógicas, items por `page`/`pageSize`. */
export function pagedTareasHandler(total: number): MasivoTareasListHandler {
  return (url: URL) => {
    const pageNum = Number(url.searchParams.get('page') ?? '1')
    const take = Number(url.searchParams.get('pageSize') ?? '20')
    const startId = (pageNum - 1) * take + 1
    const count = Math.min(take, Math.max(0, total - (pageNum - 1) * take))
    const items = Array.from({ length: count }, (_, index) => cargaDiariaTareaItem(startId + index))
    return { items, total }
  }
}

export async function openCargaDiariaGrid(
  page: Page,
  listHandler: MasivoTareasListHandler,
): Promise<void> {
  await mockMasivoSupervisorApis(page, listHandler)
  await loginAsSupervisor(page)
  await page.goto('/partes/carga-diaria')
  await expect(page.getByTestId('partesCargaPage')).toBeVisible({ timeout: 20_000 })
  await expect(page.getByTestId('partesCargaGrid')).toBeVisible()
}

export function cargaGridLocator(page: Page) {
  return page.getByTestId('partesCargaGrid')
}