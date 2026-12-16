import type { Page } from '@playwright/test'
import { expect } from '@playwright/test'

/**
 * Overlay Partes: el host `partesLoadingOverlay` permanece en DOM con `position:absolute; inset:0`
 * y Playwright lo considera "visible" aunque `aria-hidden=true`. Usar aria-hidden + ausencia de LoadPanel.
 */
export async function waitPartesGridOverlaySettled(page: Page, timeoutMs = 90_000): Promise<void> {
  const overlay = page.getByTestId('partesLoadingOverlay')
  if ((await overlay.count()) === 0) {
    return
  }
  await expect
    .poll(async () => overlay.getAttribute('aria-hidden'), {
      timeout: timeoutMs,
      message: 'overlay partesLoadingOverlay aria-hidden=true',
    })
    .toBe('true')
  await expect(overlay.locator('.dx-loadpanel-wrapper')).toHaveCount(0, { timeout: 10_000 })
}