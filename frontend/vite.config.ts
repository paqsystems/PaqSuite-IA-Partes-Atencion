import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import { loadEnv } from 'vite'
import { defineConfig } from 'vitest/config'
import { reportingCjsDefaultExportPlugin } from './vite-plugins/reportingCjsInterop.ts'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const versionFilePath = path.resolve(__dirname, '..', 'VERSION')
  const productVersion = fs.existsSync(versionFilePath)
    ? fs.readFileSync(versionFilePath, 'utf8').trim()
    : ''
  const appVersion = (productVersion || env.VITE_APP_VERSION || '0.1.0').trim()
  const apiProxyTarget =
    env.VITE_API_PROXY_TARGET ||
    process.env.VITE_API_PROXY_TARGET ||
    'http://127.0.0.1:8010'
  const dxReportingTarget = (
    env.VITE_DX_REPORTING_HOST ||
    process.env.VITE_DX_REPORTING_HOST ||
    'http://127.0.0.1:5055'
  ).replace(/\/+$/, '')

  const frameworkReactCoreRoot = path.resolve(
    __dirname,
    '../../PaqSuite-IA-FRAMEWORK/packages/js/react-core',
  )
  // Deploy / CI: consumir @paqsuite/react-core desde node_modules (Verdaccio). Lab local: PAQ_REPO_LAB=1.
  const repoLabEnv = (env.PAQ_REPO_LAB ?? process.env.PAQ_REPO_LAB ?? '').toLowerCase()
  const useRepoLabSdk = repoLabEnv === '1' || repoLabEnv === 'true'

  const aceShim = path.resolve(__dirname, 'src/features/partes/informes/aceViteShim.ts')
  const aceReal = path.resolve(__dirname, 'node_modules/ace-builds/src-noconflict/ace.js')

  const resolveAlias: Record<string, string> = {
        react: path.resolve(__dirname, 'node_modules/react'),
        'react-dom': path.resolve(__dirname, 'node_modules/react-dom'),
        'react/jsx-runtime': path.resolve(__dirname, 'node_modules/react/jsx-runtime.js'),
        'react/jsx-dev-runtime': path.resolve(
          __dirname,
          'node_modules/react/jsx-dev-runtime.js',
        ),
        devextreme: path.resolve(__dirname, 'node_modules/devextreme'),
        'devextreme-react': path.resolve(__dirname, 'node_modules/devextreme-react'),
        [path.resolve(
          __dirname,
          'node_modules/@paqsuite/react-core/src/features/emissions/normalizeEmissionReportCode.ts',
        )]: path.resolve(__dirname, 'src/features/partes/informes/emissionReportCatalog.ts'),
        'ace-builds/src-noconflict/ace': aceShim,
        'ace-builds/src-noconflict/ace.js': aceShim,
        'ace-builds-internal/ace.js': aceReal,
  }

  if (useRepoLabSdk) {
    resolveAlias['@paqsuite/react-core/paq.css'] = path.join(
      frameworkReactCoreRoot,
      'src/ui/professional/paq.css',
    )
    resolveAlias['@paqsuite/react-core/auth.css'] = path.join(
      frameworkReactCoreRoot,
      'src/ui/auth/authLayout.css',
    )
    resolveAlias['@paqsuite/react-core/shell.css'] = path.join(
      frameworkReactCoreRoot,
      'src/ui/shell/shellLayout.css',
    )
    resolveAlias['@paqsuite/react-core/paq.css'] = path.join(
      frameworkReactCoreRoot,
      'src/ui/professional/paq.css',
    )
    resolveAlias['@paqsuite/react-core'] = path.join(frameworkReactCoreRoot, 'src/index.ts')
  }

  return {
    define: {
      'import.meta.env.VITE_APP_VERSION': JSON.stringify(appVersion),
    },
    plugins: [react(), reportingCjsDefaultExportPlugin()],
    // Vite 8: CJS de Reporting/ace/prop-types rompe `import X from` sin este flag.
    legacy: { inconsistentCjsInterop: true },
    resolve: {
      dedupe: ['react', 'react-dom', 'devextreme', 'devextreme-react'],
      alias: resolveAlias,
    },
    server: {
      fs: useRepoLabSdk
        ? { allow: [path.resolve(__dirname), frameworkReactCoreRoot] }
        : undefined,
      port: 3102,
      /** Lab Partes: URL canónica `http://127.0.0.1:3102` (evitar 3000 si hay cookie/tenant viejo). */
      host: '127.0.0.1',
      /** Lab Partes: si el puerto está tomado, fallar (no saltar a 3001). */
      strictPort: true,
      proxy: {
        // TR-015-update-b D-11: apply layout al sidecar (antes del proxy /api → Laravel)
        '/api/layout': { target: dxReportingTarget, changeOrigin: true },
        '/api': {
          target: apiProxyTarget,
          changeOrigin: true,
        },
        // ASP.NET DevExpress Reporting (diseñador / viewer / query builder)
        '/DXXRD': { target: dxReportingTarget, changeOrigin: true },
        '/DXXRDV': { target: dxReportingTarget, changeOrigin: true },
        '/DXXQB': { target: dxReportingTarget, changeOrigin: true },
      },
    },
    optimizeDeps: {
      // Reporting se excluye (CJS/ace). Hay que prebundlear los módulos DX
      // que el diseñador importa: si aparecen en el primer Confirm, Vite
      // recarga y el widget queda en blanco.
      include: [
        'prop-types',
        'devextreme/common/core/events/pointer',
        'devextreme/common/core/events/transform',
        'devextreme/core/component_registrator',
        'devextreme/core/devices',
        'devextreme/core/trial_panel',
        'devextreme/core/utils/browser',
        'devextreme/core/version',
        'devextreme/data/array_store',
        'devextreme/data/custom_store',
        'devextreme/data/data_source',
        'devextreme/events',
        'devextreme/integration/knockout',
        'devextreme/localization',
        'devextreme/localization/date',
        'devextreme/ui/accordion',
        'devextreme/ui/button',
        'devextreme/ui/button_group',
        'devextreme/ui/check_box',
        'devextreme/ui/color_box',
        'devextreme/ui/color_box/color_view',
        'devextreme/ui/data_grid',
        'devextreme/ui/date_box',
        'devextreme/ui/drop_down_box',
        'devextreme/ui/drop_down_button',
        'devextreme/ui/gallery',
        'devextreme/ui/list',
        'devextreme/ui/load_indicator',
        'devextreme/ui/load_panel',
        'devextreme/ui/menu',
        'devextreme/ui/notify',
        'devextreme/ui/number_box',
        'devextreme/ui/popover',
        'devextreme/ui/popup',
        'devextreme/ui/radio_group',
        'devextreme/ui/scroll_view',
        'devextreme/ui/select_box',
        'devextreme/ui/slider',
        'devextreme/ui/tab_panel',
        'devextreme/ui/tag_box',
        'devextreme/ui/text_area',
        'devextreme/ui/text_box',
        'devextreme/ui/text_box/ui.text_editor.base',
        'devextreme/ui/validation_engine',
        'devextreme/ui/validation_group',
        'devextreme/ui/validation_summary',
        'devextreme/ui/validator',
      ],
      exclude: [
        'knockout',
        'ace-builds',
        '@devexpress/analytics-core',
        'devexpress-reporting',
        'devexpress-reporting-react',
      ],
    },
    test: {
      environment: 'jsdom',
      globals: true,
      setupFiles: ['./src/test/setupTests.ts'],
      include: ['src/**/*.test.ts', 'src/**/*.test.tsx', 'vite-plugins/**/*.test.ts'],
    },
  }
})
