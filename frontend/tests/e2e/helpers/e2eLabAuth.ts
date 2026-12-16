import type { Page } from '@playwright/test'
import { expect } from '@playwright/test'

/**
 * Credenciales lab GEN-34 (RDS dev / `start-dev.ps1 -All`).
 * Usuario `PQ` + `Paqsystems26*` en tenant `DEV` (`backend/.env` PAQSUITE_CLIENTE).
 * Override: `PW_LOGIN_USER`, `PW_LOGIN_PASSWORD`, `PW_TENANT`.
 */
export const e2eTenant =
  (process.env.PW_TENANT ?? process.env.VITE_TENANT_DEFAULT_CLIENT ?? 'DEV').trim() || 'DEV'

export const e2eLoginUser = process.env.PW_LOGIN_USER ?? 'PQ'
export const e2eLoginPassword = process.env.PW_LOGIN_PASSWORD ?? 'Paqsystems26*'

export function e2eTenantHeaders(extra: Record<string, string> = {}): Record<string, string> {
  return { 'X-Paq-Cliente': e2eTenant, ...extra }
}

export function labLoginPath(): string {
  return `/login?cliente=${encodeURIComponent(e2eTenant)}`
}

export async function loginLabUser(
  page: Page,
  options?: { postLoginUrl?: RegExp; timeoutMs?: number },
): Promise<void> {
  const postLogin = options?.postLoginUrl ?? /\/partes\/?(?:\?|$)/
  const timeout = options?.timeoutMs ?? 45_000
  await page.goto(labLoginPath())
  await page.getByTestId('loginUsuario').locator('input').fill(e2eLoginUser)
  await page.getByTestId('loginPassword').locator('input').fill(e2eLoginPassword)
  await page.getByTestId('loginSubmit').click()
  await expect(page).toHaveURL(postLogin, { timeout })
}