import type { Page, Route } from '@playwright/test'
import { expect } from '@playwright/test'
import {
  envelope,
  loginAsSupervisor,
  mockMasivoSupervisorApis,
  type MasivoTareasListHandler,
} from './partesMasivoE2e'
import { waitCargaDiariaGridReady } from './partesCargaDiariaE2e'

export type LayoutFixture = {
  id: number
  layoutName: string
  stateJson: Record<string, unknown>
}

export function cargaGridItem(id: number): Record<string, unknown> {
  const dayOffset = (id - 1) % 20
  const fecha = `2026-11-${String(10 + dayOffset).padStart(2, '0')}`
  return {
    id,
    usuarioId: 1,
    clienteId: id % 2 === 0 ? 2 : 1,
    tipoTareaId: 1,
    fecha,
    duracionMinutos: 60,
    sinCargo: false,
    presencial: false,
    observacion: `obs-${id}`,
    cerrado: false,
    rowVersion: '1',
    usuarioCode: 'PQ',
    clienteNombre: id % 2 === 0 ? 'Beta Cliente' : 'Alpha Cliente',
    tipoTareaDescripcion: 'Atención',
    clienteCode: id % 2 === 0 ? 'BETA' : 'ALPHA',
    tipoTareaCode: 'ATC',
  }
}

function compareField(
  a: Record<string, unknown>,
  b: Record<string, unknown>,
  field: string,
  order: 'asc' | 'desc',
): number {
  const av = a[field]
  const bv = b[field]
  let cmp = 0
  if (typeof av === 'number' && typeof bv === 'number') {
    cmp = av - bv
  } else {
    cmp = String(av ?? '').localeCompare(String(bv ?? ''), 'es')
  }
  return order === 'desc' ? -cmp : cmp
}

/** Mock de listado con sort remoto coherente (fecha, clienteNombre) + paginación. */
export function cargaSmartListHandler(total: number): MasivoTareasListHandler {
  return (url: URL) => {
    const all = Array.from({ length: total }, (_, index) => cargaGridItem(index + 1))
    const distinctField = url.searchParams.get('distinctField')
    if (distinctField) {
      const unique = new Map<unknown, number>()
      for (const row of all) {
        const value = row[distinctField]
        unique.set(value, (unique.get(value) ?? 0) + 1)
      }
      const distinctItems = [...unique.entries()].map(([value, count]) => ({ value, count }))
      return { items: distinctItems, total: distinctItems.length }
    }
    const sortField = url.searchParams.get('sortField') ?? 'fecha'
    const sortOrder = url.searchParams.get('sortOrder') === 'asc' ? 'asc' : 'desc'
    if (sortField === 'fecha' || sortField === 'clienteNombre') {
      all.sort((a, b) => {
        const primary = compareField(a, b, sortField, sortOrder)
        if (primary !== 0) {
          return primary
        }
        return sortOrder === 'asc' ? a.id - b.id : b.id - a.id
      })
    }
    const nombreContains = url.searchParams.get('clienteNombre') ?? ''
    const filtered =
      nombreContains.trim() === ''
        ? all
        : all.filter((row) =>
            String(row.clienteNombre ?? '')
              .toLowerCase()
              .includes(nombreContains.toLowerCase()),
          )
    const pageNum = Number(url.searchParams.get('page') ?? '1')
    const take = Number(url.searchParams.get('pageSize') ?? '20')
    const start = (pageNum - 1) * take
    const items = filtered.slice(start, start + take)
    return { items, total: filtered.length }
  }
}

export function createCargaGridLayoutsHandler(
  layouts: LayoutFixture[],
  initialActiveId: number | null,
) {
  let activeLayoutId: number | null = initialActiveId
  let nextId = Math.max(200, ...layouts.map((l) => l.id), 0) + 1

  const resolveActive = () => {
    if (activeLayoutId == null) {
      return {
        layoutId: null,
        layoutName: null,
        isSystem: null,
        isOwner: null,
        stateJson: null,
      }
    }
    const layout = layouts.find((item) => item.id === activeLayoutId)
    if (!layout) {
      return {
        layoutId: null,
        layoutName: null,
        isSystem: null,
        isOwner: null,
        stateJson: null,
      }
    }
    return {
      layoutId: layout.id,
      layoutName: layout.layoutName,
      isSystem: false,
      isOwner: true,
      stateJson: layout.stateJson,
    }
  }

  return async (route: Route) => {
    const url = route.request().url()
    const method = route.request().method()
    const fulfill = (resultado: unknown, status = 200) =>
      route.fulfill({
        status,
        contentType: 'application/json',
        body: JSON.stringify(envelope(resultado)),
      })

    if (url.includes('/active') && method === 'GET') {
      await fulfill(resolveActive())
      return
    }

    if (url.includes('/active') && method === 'PUT') {
      const body = route.request().postDataJSON() as { layoutId?: number | null }
      const next = body.layoutId == null ? null : Number(body.layoutId)
      activeLayoutId = Number.isFinite(next) ? next : null
      await fulfill(resolveActive())
      return
    }

    const putMatch = url.match(/\/grid-layouts\/(\d+)(?:\?|$)/)
    if (putMatch && method === 'PUT') {
      const id = Number(putMatch[1])
      const body = route.request().postDataJSON() as {
        layoutName?: string
        stateJson?: Record<string, unknown>
      }
      const layout = layouts.find((item) => item.id === id)
      if (layout) {
        if (body.layoutName) {
          layout.layoutName = body.layoutName
        }
        if (body.stateJson) {
          layout.stateJson = body.stateJson
        }
        await fulfill({
          id: layout.id,
          layoutName: layout.layoutName,
          stateJson: layout.stateJson,
          isOwner: true,
        })
        return
      }
      await fulfill({ respuesta: 'notFound' }, 404)
      return
    }

    if (method === 'POST' && url.includes('/grid-layouts')) {
      const body = route.request().postDataJSON() as {
        layoutName: string
        stateJson?: Record<string, unknown>
      }
      const id = nextId++
      const created: LayoutFixture = {
        id,
        layoutName: body.layoutName,
        stateJson: body.stateJson ?? {},
      }
      layouts.push(created)
      activeLayoutId = id
      await fulfill({
        item: {
          id: created.id,
          layoutName: created.layoutName,
          stateJson: created.stateJson,
          isOwner: true,
          isSystem: false,
        },
      })
      return
    }

    if (method === 'GET') {
      await fulfill({
        items: layouts.map((layout) => ({
          id: layout.id,
          layoutName: layout.layoutName,
          isSystem: false,
          isOwner: true,
        })),
      })
      return
    }

    await fulfill({ items: [] })
  }
}

export async function openCargaDiariaExhaustive(
  page: Page,
  listHandler: MasivoTareasListHandler,
  gridLayouts?: (route: Route) => Promise<void>,
): Promise<void> {
  await page.addInitScript(() => {
    delete (window as Window & { showSaveFilePicker?: unknown }).showSaveFilePicker
  })
  await mockMasivoSupervisorApis(page, listHandler, { gridLayouts })
  await loginAsSupervisor(page)
  await page.goto('/partes/carga-diaria')
  await expect(page.getByTestId('partesCargaPage')).toBeVisible({ timeout: 30_000 })
  await waitCargaDiariaGridReady(page, 90_000)
}

export function cargaGrid(page: Page) {
  return page.getByTestId('partesCargaGrid')
}

export async function clickColumnSort(page: Page, caption: string): Promise<void> {
  const grid = cargaGrid(page)
  const header = grid
    .locator('.dx-datagrid-headers')
    .getByRole('columnheader', { name: new RegExp(caption, 'i') })
  await expect(header).toBeVisible({ timeout: 15_000 })
  await header.click()
}

/** Agrupación remota (`distinctField=clienteNombre`); usa hook E2E (`VITE_PAQ_E2E_GRID_HOOKS`). */
export async function groupCargaGridByCliente(page: Page): Promise<void> {
  await page.evaluate(() => {
    const api = (window as Window & { __paqE2eGrid?: { groupByDataField: (host: string, field: string) => void } })
      .__paqE2eGrid
    if (!api) {
      throw new Error('__paqE2eGrid no cargado (VITE_PAQ_E2E_GRID_HOOKS)')
    }
    api.groupByDataField('partesCargaGrid', 'clienteNombre')
  })
}

export async function assertNoDxE1037(page: Page): Promise<void> {
  await expect(page.getByText(/E1037/)).toHaveCount(0)
  await expect(page.locator('.dx-datagrid-error')).toHaveCount(0)
}