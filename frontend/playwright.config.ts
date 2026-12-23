import { defineConfig, devices } from '@playwright/test'

const remoteBaseUrl = (process.env.PW_BASE_URL ?? process.env.PLAYWRIGHT_BASE_URL ?? '').trim()
const isRemoteE2e = /^https?:\/\//i.test(remoteBaseUrl) && !/localhost|127\.0\.0\.1/i.test(remoteBaseUrl)
const uiCaptureEnabled = process.env.PW_UI_CAPTURE === '1'

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.PW_E2E_WORKERS
    ? Number(process.env.PW_E2E_WORKERS)
    : process.env.CI
      ? 1
      : 4,
  reporter: 'list',
  use: {
    baseURL: isRemoteE2e ? remoteBaseUrl : 'http://localhost:3101',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      testIgnore: /ui-screenshot-catalog\.spec\.ts/,
      use: { ...devices['Desktop Chrome'] },
    },
    ...(uiCaptureEnabled
      ? [
          {
            name: 'ui-screenshots',
            testMatch: /ui-screenshot-catalog\.spec\.ts/,
            use: {
              ...devices['Desktop Chrome'],
              viewport: { width: 1440, height: 900 },
            },
            timeout: Number(process.env.PW_UI_CAPTURE_TEST_TIMEOUT_MS ?? 360_000),
          },
        ]
      : []),
  ],
  ...(isRemoteE2e
    ? {}
    : {
        webServer: {
          command: 'npm run dev:e2e',
          url: 'http://localhost:3101',
          reuseExistingServer: !process.env.CI,
          timeout: 180_000,
          env: {
            ...process.env,
            PAQ_REPO_LAB: process.env.PAQ_REPO_LAB ?? '1',
            VITE_API_PROXY_TARGET: process.env.VITE_API_PROXY_TARGET ?? 'http://127.0.0.1:8010',
            VITE_DX_REPORTING_HOST: process.env.VITE_DX_REPORTING_HOST ?? 'http://127.0.0.1:5055',
            VITE_TENANT_DEFAULT_CLIENT:
              process.env.VITE_TENANT_DEFAULT_CLIENT ?? process.env.PW_TENANT ?? 'DEV',
            VITE_PAQ_E2E_GRID_HOOKS: '1',
          },
        },
      }),
})
