import { expect, test } from '@playwright/test'
import { loginAsSupervisor } from './helpers/partesMasivoE2e'
import { mockMaestrosAdminApis } from './helpers/partesMaestrosFilterRowE2e'
import { waitForDxReady } from './helpers/uiScreenshotCapture'

test.describe('CC PQ #20 — UI profesional maestros (loading + booleanos)', () => {
  test('asistentes — sin LoadPanel residual y tags .ps-bool-tag en Supervisor/Activo', async ({
    page,
  }) => {
    test.setTimeout(90_000)
    await mockMaestrosAdminApis(page, {
      asistentes: [
        {
          id: 1,
          code: 'A1',
          usuarioCodigo: 'pq-asist',
          nombre: 'Asist Con Flags',
          supervisor: true,
          activo: true,
        },
        {
          id: 2,
          code: 'A2',
          usuarioCodigo: 'pq-asist-2',
          nombre: 'Asist Sin Flags',
          supervisor: false,
          activo: false,
        },
      ],
    })
    await loginAsSupervisor(page)
    await page.goto('/archivos/partes/asistentes')
    const grid = page.getByTestId('partesMaestrosAsistentesGrid')
    await expect(grid).toBeVisible({ timeout: 20_000 })
    await expect(grid.locator('.dx-data-row')).toHaveCount(2, { timeout: 20_000 })
    await waitForDxReady(page)

    const visibleLoadPanels = await page
      .locator('.dx-loadpanel-wrapper, .dx-overlay-wrapper .dx-loadpanel')
      .evaluateAll((nodes) => {
        const isVisible = (el: Element) => {
          const rect = el.getBoundingClientRect()
          if (rect.width < 2 && rect.height < 2) return false
          const style = window.getComputedStyle(el)
          if (style.visibility === 'hidden' || style.display === 'none') return false
          if (Number(style.opacity) < 0.05) return false
          return true
        }
        return nodes.filter((el) => isVisible(el)).length
      })
    expect(visibleLoadPanels).toBe(0)

    const boolTags = grid.locator('.ps-bool-tag')
    await expect(boolTags).toHaveCount(2)

    const rowWithFlags = grid.locator('.dx-data-row').filter({ hasText: 'Asist Con Flags' })
    await expect(rowWithFlags.locator('.dx-select-checkbox, .dx-checkbox')).toHaveCount(0)
    await expect(rowWithFlags.locator('.ps-bool-tag')).toHaveCount(2)

    const rowPlain = grid.locator('.dx-data-row').filter({ hasText: 'Asist Sin Flags' })
    await expect(rowPlain.locator('.ps-bool-tag')).toHaveCount(0)
  })

  test('navegación asistentes → clientes — sin LoadPanel residual en documento', async ({ page }) => {
    test.setTimeout(90_000)
    await mockMaestrosAdminApis(page, {
      asistentes: [
        {
          id: 1,
          code: 'A1',
          usuarioCodigo: 'pq-asist',
          nombre: 'Asist Nav',
          supervisor: true,
          activo: true,
        },
      ],
      clientes: [
        {
          id: 1,
          code: 'C1',
          nombre: 'Cliente Nav',
          tipoClienteCode: 'TC',
          usuarioCodigo: 'cli-1',
          email: 'nav@test.local',
          activo: true,
        },
      ],
    })
    await loginAsSupervisor(page)
    await page.goto('/archivos/partes/asistentes')
    const asistentesGrid = page.getByTestId('partesMaestrosAsistentesGrid')
    await expect(asistentesGrid).toBeVisible({ timeout: 20_000 })
    await waitForDxReady(page)

    await page.goto('/archivos/partes/clientes')
    const clientesGrid = page.getByTestId('partesMaestrosClientesGrid')
    await expect(clientesGrid).toBeVisible({ timeout: 20_000 })
    await waitForDxReady(page)

    const visibleLoadPanels = await page
      .locator('.dx-loadpanel-wrapper, .dx-overlay-wrapper .dx-loadpanel')
      .evaluateAll((nodes) => {
        const isVisible = (el: Element) => {
          const rect = el.getBoundingClientRect()
          if (rect.width < 2 && rect.height < 2) return false
          const style = window.getComputedStyle(el)
          if (style.visibility === 'hidden' || style.display === 'none') return false
          if (Number(style.opacity) < 0.05) return false
          return true
        }
        return nodes.filter((el) => isVisible(el)).length
      })
    expect(visibleLoadPanels).toBe(0)
  })

  test('clientes — columna Activo usa tag profesional cuando es true', async ({ page }) => {
    test.setTimeout(90_000)
    await mockMaestrosAdminApis(page, {
      clientes: [
        {
          id: 1,
          code: 'C1',
          nombre: 'Cliente Activo',
          tipoClienteCode: 'TC',
          usuarioCodigo: 'cli-1',
          email: 'a@test.local',
          activo: true,
        },
      ],
    })
    await loginAsSupervisor(page)
    await page.goto('/archivos/partes/clientes')
    const grid = page.getByTestId('partesMaestrosClientesGrid')
    await expect(grid).toBeVisible({ timeout: 20_000 })
    await waitForDxReady(page)
    await expect(grid.locator('.ps-bool-tag')).toHaveCount(1)
    await expect(grid.locator('.dx-data-row').first().locator('.dx-select-checkbox, .dx-checkbox')).toHaveCount(
      0,
    )
  })
})