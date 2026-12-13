import { expect, test } from '@playwright/test'
import { loginAsSupervisor, mockMasivoSupervisorApis } from './helpers/partesMasivoE2e'

test.describe('CC PQ #21 — shell UI profesional SDK (GEN-19 / GEN-07)', () => {
  test('post-login — clases SDK, footer tenant≠cliente, chip empresa', async ({ page }) => {
    test.setTimeout(90_000)
    await page.setViewportSize({ width: 1280, height: 720 })
    await mockMasivoSupervisorApis(page, () => ({ items: [], total: 0 }))
    await loginAsSupervisor(page)

    const shell = page.getByTestId('shellLayout')
    await expect(shell).toBeVisible({ timeout: 20_000 })
    await expect(shell).toHaveClass(/\bps-app\b/)
    await expect(page.getByTestId('shellHeader')).toBeVisible()
    await expect(page.getByTestId('shellSidebar')).toBeVisible()
    await expect(page.getByTestId('shellMain')).toBeVisible()
    await expect(page.getByTestId('shellFooter')).toBeVisible()

    const footerEmpresa = page.getByTestId('shellFooterEmpresa')
    const footerCliente = page.getByTestId('shellFooterCliente')
    await expect(footerEmpresa).toHaveText('DEMO')
    await expect(footerCliente).toHaveText('Demo')

    const chip = page.getByTestId('shellEmpresaChip')
    await expect(chip).toBeVisible()
    await expect(chip).toContainText('DEMO')
    await expect(chip).toContainText('Demo')
  })

  test('toggle menú — colapsa sidebar en desktop', async ({ page }) => {
    test.setTimeout(60_000)
    await page.setViewportSize({ width: 1280, height: 720 })
    await mockMasivoSupervisorApis(page, () => ({ items: [], total: 0 }))
    await loginAsSupervisor(page)
    const shell = page.getByTestId('shellLayout')
    await expect(shell).toBeVisible()

    await page.getByTestId('shellMenuToggle').click()
    await expect(shell).toHaveClass(/\bpqShellSidebarCollapsed\b/)

    await page.getByTestId('shellMenuToggle').click()
    await expect(shell).not.toHaveClass(/\bpqShellSidebarCollapsed\b/)
  })

  test('shell y menú — sin LoadPanel residual tras carga', async ({ page }) => {
    test.setTimeout(90_000)
    await mockMasivoSupervisorApis(page, () => ({ items: [], total: 0 }))
    await loginAsSupervisor(page)
    await page.goto('/partes/proceso-masivo')
    await expect(page.getByTestId('partesMasivoPage')).toBeVisible({ timeout: 20_000 })
    await expect(page.getByTestId('shellLayout')).toBeVisible()
    await page.waitForTimeout(800)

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
})