/**
 * CC PQ #22 — aplica overrides GEN-11 (plantillas + Excel) sobre @paqsuite/react-core
 * hasta pin Framework ≥ 2.4.30-beta.38 (o release acordado).
 *
 * Ejecutar tras `npm ci`: `node scripts/apply-react-core-cc22-patch.mjs`
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const frontendRoot = path.resolve(__dirname, '..')
const vendorDir = path.join(frontendRoot, 'vendor', 'paqsuite-react-core-cc22')
const files = [
  'exportDataGridExcel.ts',
  'useGridLayouts.ts',
  'ProcessDataGrid.tsx',
  'GridLayoutsToolbarControls.tsx',
  'gridLayoutsClient.ts',
]

const frameworkGridDir = path.resolve(
  frontendRoot,
  '../../PaqSuite-IA-FRAMEWORK/packages/js/react-core/src/ui/grid',
)

function applyVendorPatch(targetDir) {
  if (!fs.existsSync(targetDir)) {
    return false
  }
  for (const file of files) {
    const from = path.join(vendorDir, file)
    const to = path.join(targetDir, file)
    if (!fs.existsSync(from)) {
      console.error(`[cc22-patch] Falta ${from}`)
      process.exit(1)
    }
    fs.copyFileSync(from, to)
    console.log(`[cc22-patch] OK ${path.relative(frontendRoot, to)}`)
  }
  return true
}

const nodeModulesGrid = path.join(
  frontendRoot,
  'node_modules',
  '@paqsuite',
  'react-core',
  'src',
  'ui',
  'grid',
)

let applied = false
if (applyVendorPatch(nodeModulesGrid)) {
  applied = true
}
if (fs.existsSync(frameworkGridDir)) {
  console.log('[cc22-patch] Modo repo labo: parche también en PaqSuite-IA-FRAMEWORK.')
  if (applyVendorPatch(frameworkGridDir)) {
    applied = true
  }
}

if (!applied) {
  console.warn('[cc22-patch] No hay destino @paqsuite/react-core; omitiendo.')
}