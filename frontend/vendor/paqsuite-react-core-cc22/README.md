# Overrides `@paqsuite/react-core` — CC PQ #22

Parches locales a **GEN-11** (pin **2.4.30-beta.37**) hasta publicación en Cloudsmith:

| Archivo | Fix |
|---------|-----|
| `ProcessDataGrid.tsx` | Cola `pendingLayoutStateRef` + flush; `commitDxLayoutState` con `beginUpdate`/`endUpdate` y `refresh()` **solo** si `remoteOperations`. |
| `exportDataGridExcel.ts` | Descarga vía `<a download>` por defecto; `showSaveFilePicker` solo con `VITE_GRID_EXPORT_USE_SAVE_PICKER=1`. |
| `useGridLayouts.ts` | Normaliza `stateJson` string; reaplica estado tras **Guardar** (PUT). |
| `exportDataGridExcel.ts` | Con `showSaveFilePicker`: diálogo al inicio del gesto; sin picker: `triggerAnchorDownload` tras generar el blob (Firefox / fallback). |
| `useGridLayouts.ts` | Tras **Guardar como…**: `setActiveGridLayout` + `applyState`. |

Aplicar: `node scripts/apply-react-core-cc22-patch.mjs` (tras `npm ci`).

SoT Framework: incorporar en **react-core** siguiente oleada; quitar este vendor al bump documentado en `docs/06-operacion/adopcion-sdk-registry.md` / ritual bump.