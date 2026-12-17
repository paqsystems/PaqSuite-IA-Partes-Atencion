import { expect, type Page } from '@playwright/test'
import { loginLabUser } from './e2eLabAuth'

export const PAQ_CARGA_GLOBAL = {
  desde: '16/11/2026',
  hasta: '15/12/2026',
  desdeIso: '2026-11-16',
  hastaIso: '2026-12-15',
  asistenteOption: /MB — Mariela Barberena/i,
  expectedRows: 100,
  expectedMinutos: 4080,
  firstFechaAsc: '17/11/2026',
  firstFechaDesc: '15/12/2026',
  filterFechaCol: '02/12/2026',
  filterFechaColRows: 8,
  filterFechaColMinutos: 360,
} as const

export function cargaGrid(page: Page) {
  return page.getByTestId('partesCargaGrid')
}

let lastBuscarListUrl: URL | null = null
let lastGlobalMbListUrl: URL | null = null
let lastBuscarApiTotal: number | null = null
let trackTareasResponses = false

function isGlobalMbListRequest(url: URL): boolean {
  if (!url.pathname.includes('/partes/tareas')) {
    return false
  }
  const desde = url.searchParams.get('fechaDesde') ?? ''
  const hasta = url.searchParams.get('fechaHasta') ?? ''
  return desde === PAQ_CARGA_GLOBAL.desdeIso && hasta === PAQ_CARGA_GLOBAL.hastaIso
}

function isBuscarListRequest(url: URL): boolean {
  if (!isGlobalMbListRequest(url)) {
    return false
  }
  const pageNum = url.searchParams.get('page') ?? '1'
  return pageNum === '1'
}

function noteTareasResponse(url: string): void {
  if (!trackTareasResponses) {
    return
  }
  try {
    const parsed = new URL(url)
    if (!isGlobalMbListRequest(parsed)) {
      return
    }
    lastGlobalMbListUrl = parsed
    if (isBuscarListRequest(parsed) && parsed.searchParams.get('usuarioId')) {
      lastBuscarListUrl = parsed
    }
  } catch {
    /* ignore */
  }
}

export function enablePaqCargaTareasResponseTracking(page: Page): void {
  trackTareasResponses = true
  page.on('response', (res) => {
    if (res.request().method() !== 'GET' || !res.ok() || !res.url().includes('/partes/tareas')) {
      return
    }
    noteTareasResponse(res.url())
  })
}

export async function openProdPaqCargaDiaria(page: Page): Promise<void> {
  enablePaqCargaTareasResponseTracking(page)
  await loginLabUser(page, { postLoginUrl: /\/partes/, timeoutMs: 90_000 })
  await expect
    .poll(() => page.evaluate(() => localStorage.getItem('paqAuthSession')), { timeout: 30_000 })
    .not.toBeNull()

  await page.goto('/partes/carga-diaria?cliente=PAQ', { waitUntil: 'domcontentloaded' })
  if (await page.getByTestId('loginSubmit').isVisible().catch(() => false)) {
    await page.getByTestId('loginUsuario').locator('input').fill(process.env.PW_LOGIN_USER ?? 'PQ')
    await page.getByTestId('loginPassword').locator('input').fill(process.env.PW_LOGIN_PASSWORD ?? '')
    await page.getByTestId('loginSubmit').click()
    await expect(page).toHaveURL(/\/partes/, { timeout: 90_000 })
    await page.goto('/partes/carga-diaria?cliente=PAQ', { waitUntil: 'networkidle' })
  }

  const ready = page.getByTestId('partesCargaPage')
  if (!(await ready.isVisible().catch(() => false))) {
    await page.goto('/partes/carga-diaria?cliente=PAQ', { waitUntil: 'domcontentloaded' })
  }
  await expect(ready).toBeVisible({ timeout: 90_000 })
  await expect(page.getByTestId('partesCargaFiltros')).toBeVisible({ timeout: 30_000 })
}

async function commitDateBoxInput(input: import('@playwright/test').Locator, value: string): Promise<void> {
  await input.click()
  await input.fill(value)
  await input.press('Tab')
}

export async function commitHeaderFiltersMb(page: Page): Promise<void> {
  const filtros = page.getByTestId('partesCargaFiltros')
  const dateInputs = filtros.locator('.dx-datebox .dx-texteditor-input')
  await commitDateBoxInput(dateInputs.nth(0), PAQ_CARGA_GLOBAL.desde)
  await commitDateBoxInput(dateInputs.nth(1), PAQ_CARGA_GLOBAL.hasta)
  const asistenteBox = filtros.locator('.dx-selectbox').nth(1)
  await asistenteBox.click()
  await page.getByRole('option', { name: PAQ_CARGA_GLOBAL.asistenteOption }).click({ timeout: 30_000 })
  await asistenteBox.locator('.dx-texteditor-input').press('Tab')
}

export async function applyHeaderFiltersMb(page: Page): Promise<void> {
  await commitHeaderFiltersMb(page)
}

export function getLastBuscarListUrl(): URL | null {
  return lastBuscarListUrl
}

export function getLastBuscarApiTotal(): number | null {
  return lastBuscarApiTotal
}

export async function clickBuscarWaitList(page: Page): Promise<URL> {
  const listWait = page
    .waitForResponse(
      (res) => {
        if (res.request().method() !== 'GET' || !res.ok()) {
          return false
        }
        try {
          return isBuscarListRequest(new URL(res.url()))
        } catch {
          return false
        }
      },
      { timeout: 25_000 },
    )
    .catch(() => null)

  await page.getByTestId('partesCargaSearch').click()
  const res = await listWait
  if (res) {
    lastBuscarListUrl = new URL(res.url())
    const body = (await res.json()) as { resultado?: { total?: number } }
    lastBuscarApiTotal = body.resultado?.total ?? null
  } else {
    await expect
      .poll(() => readUiTotalRecords(page), { timeout: 90_000 })
      .toBe(PAQ_CARGA_GLOBAL.expectedRows)
    if (!lastBuscarListUrl) {
      await page.getByTestId('partesCargaSearch').click()
      await expect.poll(() => readUiTotalRecords(page), { timeout: 60_000 }).toBe(PAQ_CARGA_GLOBAL.expectedRows)
    }
  }
  await expect(cargaGrid(page).locator('.dx-datagrid-rowsview')).toBeVisible({ timeout: 45_000 })
  return lastBuscarListUrl!
}

export async function readUiTotalRecords(page: Page): Promise<number> {
  const line = await page.getByText(/Total:\s*\d+/).first().textContent()
  return Number(line?.match(/(\d+)/)?.[1] ?? -1)
}

/** Suma minutos del pie «Sumar» de la página actual (columna duración). */
export async function readFooterSumMinutos(page: Page): Promise<number> {
  const grid = cargaGrid(page)
  const footer = grid.locator('.dx-datagrid-total-footer')
  const text = (await footer.innerText().catch(() => '')) || (await grid.innerText())
  const match = text.match(/Sumar:\s*([\d.,]+)\s*h/i)
  if (!match) {
    return 0
  }
  const hours = Number(match[1].replace(/\./g, '').replace(',', '.'))
  return Math.round(hours * 60)
}

export async function setGridPageSize(page: Page, size: 20 | 40 | 80): Promise<void> {
  const pager = cargaGrid(page).locator('.dx-datagrid-pager')
  const sizes = pager.locator('.dx-page-sizes .dx-page-size')
  const target = sizes.filter({ hasText: String(size) })
  if (await target.isVisible().catch(() => false)) {
    await target.click()
    await page.waitForResponse(
      (res) => res.url().includes('/api/v1/partes/tareas') && res.ok(),
      { timeout: 60_000 },
    )
  }
}

function parsePagerTotalRecords(infoText: string): number {
  const paren = infoText.match(/\((\d+)\s*registros?\)/i)
  if (paren) {
    return Number(paren[1])
  }
  const de = infoText.match(/de\s+\d+\s*\((\d+)\s*registros?\)/i)
  return de ? Number(de[1]) : -1
}

export async function fetchGlobalMinutosMb(page: Page): Promise<number> {
  const usuarioId =
    lastBuscarListUrl?.searchParams.get('usuarioId') ??
    lastGlobalMbListUrl?.searchParams.get('usuarioId')
  return page.evaluate(
    async ({ desdeIso, hastaIso, usuarioId: uid }) => {
      const raw = localStorage.getItem('paqAuthSession')
      const session = raw ? (JSON.parse(raw) as { token?: string }) : null
      const token = session?.token ?? ''
      const cliente = new URLSearchParams(window.location.search).get('cliente') ?? 'PAQ'
      const params = new URLSearchParams({
        fechaDesde: desdeIso,
        fechaHasta: hastaIso,
        estadoCerrado: 'todas',
        pageSize: '0',
      })
      if (uid) {
        params.set('usuarioId', uid)
      }
      const res = await fetch(`/api/v1/partes/tareas?${params.toString()}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          'X-Paq-Cliente': cliente,
        },
      })
      const body = (await res.json()) as { resultado?: { items?: Array<{ duracionMinutos?: number }> } }
      return (body.resultado?.items ?? []).reduce(
        (acc, row) => acc + (row.duracionMinutos ?? 0),
        0,
      )
    },
    { desdeIso: PAQ_CARGA_GLOBAL.desdeIso, hastaIso: PAQ_CARGA_GLOBAL.hastaIso, usuarioId },
  )
}

export async function sumAllGridPages(page: Page): Promise<{ rows: number; minutos: number }> {
  await setGridPageSize(page, 80)
  let rows = 0
  let minutos = 0
  const grid = cargaGrid(page)
  const expectedTotal = await readUiTotalRecords(page)

  for (let pageIdx = 0; pageIdx < 10; pageIdx += 1) {
    const rowLoc = grid.locator('.dx-datagrid-rowsview .dx-data-row')
  const rowCount = await rowLoc.count()
    if (rowCount === 0) {
      break
    }
    rows += rowCount
    minutos += await readFooterSumMinutos(page)
    if (rows >= expectedTotal) {
      break
    }
    const nextBtn = grid.locator('.dx-datagrid-pager .dx-navigate-button').last()
    if ((await nextBtn.getAttribute('aria-disabled')) === 'true') {
      break
    }
    const infoBefore = await grid.locator('.dx-datagrid-pager .dx-info').innerText()
    await nextBtn.click()
    await page.waitForResponse(
      (res) => res.url().includes('/api/v1/partes/tareas') && res.ok(),
      { timeout: 60_000 },
    )
    await expect
      .poll(async () => grid.locator('.dx-datagrid-pager .dx-info').innerText(), { timeout: 30_000 })
      .not.toBe(infoBefore)
  }
  return { rows, minutos }
}

export async function firstRowFechaText(page: Page): Promise<string> {
  const grid = cargaGrid(page)
  const headerCells = grid.locator('.dx-header-row td')
  let fechaIndex = 0
  const count = await headerCells.count()
  for (let i = 0; i < count; i += 1) {
    const t = (await headerCells.nth(i).innerText()).trim()
    if (/^fecha$/i.test(t)) {
      fechaIndex = i
      break
    }
  }
  const cell = grid.locator('.dx-datagrid-rowsview .dx-data-row').first().locator('td').nth(fechaIndex)
  return (await cell.innerText()).trim()
}

function expectedFechaIso(order: 'asc' | 'desc'): string {
  return order === 'asc' ? '2026-11-17' : '2026-12-15'
}

export async function sortGridByFecha(page: Page, order: 'asc' | 'desc'): Promise<void> {
  const header = cargaGrid(page)
    .locator('.dx-datagrid-headers')
    .getByRole('columnheader', { name: /fecha/i })
  await expect(header).toBeVisible({ timeout: 15_000 })
  const wantOrder = order === 'asc' ? 'asc' : 'desc'
  const wantFirstIso = expectedFechaIso(order)
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const listWait = page.waitForResponse((res) => {
      if (!res.ok() || res.request().method() !== 'GET') {
        return false
      }
      const u = new URL(res.url())
      return (
        isGlobalMbListRequest(u) &&
        u.searchParams.get('sortField') === 'fecha' &&
        u.searchParams.get('sortOrder') === wantOrder
      )
    })
    await header.click()
    const res = await listWait.catch(() => null)
    if (res) {
      const body = (await res.json()) as { resultado?: { items?: Array<{ fecha?: string }> } }
      const firstIso = String(body.resultado?.items?.[0]?.fecha ?? '').slice(0, 10)
      if (firstIso === wantFirstIso) {
        return
      }
    }
  }
  const uiFirst = await firstRowFechaText(page)
  const target =
    order === 'asc' ? PAQ_CARGA_GLOBAL.firstFechaAsc : PAQ_CARGA_GLOBAL.firstFechaDesc
  expect(uiFirst).toBe(target)
}

export async function setFechaColumnFilter(page: Page, ddMmYyyy: string): Promise<void> {
  const grid = cargaGrid(page)
  const headerRow = grid.locator('.dx-datagrid-headers .dx-header-row')
  let fechaCol = 0
  const headers = headerRow.locator('td')
  for (let i = 0; i < (await headers.count()); i += 1) {
    if (/fecha/i.test(await headers.nth(i).innerText())) {
      fechaCol = i
      break
    }
  }
  const filterCell = grid.locator('.dx-datagrid-filter-row td').nth(fechaCol)
  const input = filterCell.locator('input').first()
  await input.click()
  await input.fill(ddMmYyyy)
  await input.press('Enter')
  await page.waitForResponse(
    (res) => res.url().includes('/api/v1/partes/tareas') && res.ok(),
    { timeout: 60_000 },
  )
}

export async function clearGridColumnFilters(page: Page): Promise<void> {
  await cargaGrid(page)
    .locator('.dx-datagrid')
    .first()
    .evaluate((node) => {
      const host = node.closest('[data-testid="partesCargaGrid"]') ?? node
      const dx = (window as unknown as { DevExpress?: { ui?: { dxDataGrid?: { getInstance: (el: Element) => { clearFilter: () => void } } } } })
        .DevExpress?.ui?.dxDataGrid
      if (!dx) {
        return
      }
      const instance = dx.getInstance(host.querySelector('.dx-datagrid') as Element)
      instance?.clearFilter?.()
    })
  await page.waitForResponse(
    (res) => res.url().includes('/api/v1/partes/tareas') && res.ok(),
    { timeout: 60_000 },
  ).catch(() => undefined)
}

export async function getActiveLayoutName(page: Page): Promise<string> {
  const input = page.getByTestId('gridLayouts.select').locator('.dx-texteditor-input')
  return ((await input.inputValue().catch(async () => input.innerText())) || '').trim()
}

export async function switchLayout(page: Page, target: 'MABy' | 'Pablo'): Promise<void> {
  const layoutSelect = page.getByTestId('gridLayouts.select').getByRole('combobox')
  await expect(layoutSelect).toBeVisible({ timeout: 30_000 })
  await layoutSelect.click()
  await page.getByRole('option', { name: new RegExp(target, 'i') }).click({ timeout: 30_000 })
  await page
    .waitForResponse((res) => res.url().includes('/partes/tareas') && res.ok(), { timeout: 90_000 })
    .catch(() => undefined)
  await commitHeaderFiltersMb(page)
  await clickBuscarWaitList(page)
}

export async function assertGlobalCounts(page: Page): Promise<void> {
  const apiUrl = getLastBuscarListUrl()
  const uiTotal = await readUiTotalRecords(page)
  if (apiUrl?.searchParams.get('usuarioId')) {
    expect(apiUrl.searchParams.get('distinctField')).toBeNull()
  }
  expect(
    uiTotal,
    `API=${apiUrl?.toString() ?? 'sin-captura'} usuarioId=${apiUrl?.searchParams.get('usuarioId') ?? '∅'}`,
  ).toBe(PAQ_CARGA_GLOBAL.expectedRows)
  await expect(cargaGrid(page).locator('.dx-datagrid-rowsview .dx-data-row').first()).toBeVisible({
    timeout: 30_000,
  })
  const minutos = await fetchGlobalMinutosMb(page)
  expect(minutos).toBe(PAQ_CARGA_GLOBAL.expectedMinutos)
}

export async function assertFilteredDay(page: Page): Promise<void> {
  const uiTotal = await readUiTotalRecords(page)
  expect(uiTotal).toBe(PAQ_CARGA_GLOBAL.filterFechaColRows)
  const rowCount = await cargaGrid(page).locator('.dx-datagrid-rowsview .dx-data-row').count()
  expect(rowCount).toBe(PAQ_CARGA_GLOBAL.filterFechaColRows)
  expect(await readFooterSumMinutos(page)).toBe(PAQ_CARGA_GLOBAL.filterFechaColMinutos)
}