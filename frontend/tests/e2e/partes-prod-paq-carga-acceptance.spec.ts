import { expect, test } from '@playwright/test'
import {
  applyHeaderFiltersMb,
  assertFilteredDay,
  assertGlobalCounts,
  clearGridColumnFilters,
  clickBuscarWaitList,
  firstRowFechaText,
  getActiveLayoutName,
  openProdPaqCargaDiaria,
  PAQ_CARGA_GLOBAL,
  setFechaColumnFilter,
  sortGridByFecha,
  switchLayout,
} from './helpers/partesProdPaqCargaE2e'

const baseUrl = (process.env.PW_BASE_URL ?? process.env.PLAYWRIGHT_BASE_URL ?? '').trim()
const isProdPaq =
  process.env.PW_E2E_PROD === '1' || /partesatencion\.paqsystems\.com/i.test(baseUrl)

async function runSteps1To4(page: import('@playwright/test').Page) {
  await applyHeaderFiltersMb(page)
  await clickBuscarWaitList(page)

  await test.step('1) 100 filas y 4080 minutos globales', async () => {
    await assertGlobalCounts(page)
  })

  await test.step('2) Orden fecha ascendente — primer registro 17/11/2026', async () => {
    await sortGridByFecha(page, 'asc')
    expect(await firstRowFechaText(page)).toBe(PAQ_CARGA_GLOBAL.firstFechaAsc)
  })

  await test.step('3) Orden fecha descendente — primer registro 15/12/2026', async () => {
    await sortGridByFecha(page, 'desc')
    expect(await firstRowFechaText(page)).toBe(PAQ_CARGA_GLOBAL.firstFechaDesc)
  })

  await test.step('4) Filtro columna fecha 02/12/2026 — 8 filas y 360 minutos', async () => {
    await clearGridColumnFilters(page)
    await clickBuscarWaitList(page)
    await setFechaColumnFilter(page, PAQ_CARGA_GLOBAL.filterFechaCol)
    await assertFilteredDay(page)
  })
}

test.describe('Aceptación PAQ prod — carga diaria MB (datos globales SQL)', () => {
  test.skip(!isProdPaq, 'PW_BASE_URL + PW_E2E_PROD=1 + PW_TENANT=PAQ')

  test('pasos 1–4 (cabecera MB)', async ({ page }) => {
    test.setTimeout(240_000)
    await openProdPaqCargaDiaria(page)
    await clearGridColumnFilters(page).catch(() => undefined)
    await runSteps1To4(page)
  })

  test('paso 5 — cambio plantilla MABy ↔ Pablo y recuenta global', async ({ page }) => {
    test.setTimeout(240_000)
    await openProdPaqCargaDiaria(page)
    await clearGridColumnFilters(page).catch(() => undefined)
    await applyHeaderFiltersMb(page)
    await clickBuscarWaitList(page)
    const layoutBefore = await getActiveLayoutName(page)
    const target = /maby/i.test(layoutBefore) ? 'Pablo' : 'MABy'
    await switchLayout(page, target)
    await clearGridColumnFilters(page).catch(() => undefined)
    await applyHeaderFiltersMb(page)
    await clickBuscarWaitList(page)
    await assertGlobalCounts(page)
  })

  test('paso 6 — sin filtro columna fecha, reiterar 1–4', async ({ page }) => {
    test.setTimeout(240_000)
    await openProdPaqCargaDiaria(page)
    await clearGridColumnFilters(page).catch(() => undefined)
    await runSteps1To4(page)
  })
})