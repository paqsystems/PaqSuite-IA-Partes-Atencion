# TR-002-update — CC PQ #22 — Implementación layouts + Excel

## Metadatos

| Campo | Valor |
|-------|-------|
| Estado | **Pendiente de Revisión** (D/E 12/12/2026) |
| Adoptar GEN-11. UI = `ProcessDataGrid` + `/grid-layouts*`. No reimplementar toolbar en host. |

## Corrección SDD 13/12/2026 (humo preview PQ — no OK)

| Causa | Fix |
|-------|-----|
| `instance.refresh()` tras `state()` en grillas **locales** (p. ej. carga diaria) revertía columnas/filtros guardados | Vendor `commitDxLayoutState`: `beginUpdate`/`endUpdate`; `refresh()` solo con `remoteOperations` |
| Excel: `showSaveFilePicker` previo al blob → cancelación / sin archivo percibido | Descarga `<a download>` por defecto; picker solo con `VITE_GRID_EXPORT_USE_SAVE_PICKER=1` |
| `stateJson` string o guardar sin reaplicar UI | `normalizeLayoutStateJson` + `applyState` tras PUT **Guardar** |
| Patch no aplicado en build Vercel | `prebuild` ejecuta `apply-react-core-cc22-patch.mjs` además de `postinstall` |
| Overlay CC #20 + export con datos aún cargando | `PartesProcessDataGrid`: `exportEnabled={!loading}` manteniendo `loading={false}` al SDK |

## Cambios SDK (vendor hasta bump Framework)

| Archivo vendor | Descripción |
|----------------|-------------|
| `ProcessDataGrid.tsx` | `pendingLayoutStateRef` + flush; layout sin `refresh` en grillas locales. |
| `exportDataGridExcel.ts` | Anchor download por defecto; picker opt-in por env. |
| `useGridLayouts.ts` | Normalización `stateJson`; reaplicación tras **Guardar**. |

Ruta: `frontend/vendor/paqsuite-react-core-cc22/`.  
Aplicación: `npm run patch:react-core-cc22` (también `postinstall`).

## Host

- Sin fork de toolbar; `PartesProcessDataGrid` mantiene overlay CC #20 (`loading={false}` al SDK).
- Backend `GridLayoutsController` — sin cambio en esta TR salvo regresión en humo.
- E2E: `tests/e2e/partes-cc-pq-22-grid-layouts-excel.spec.ts`.

## Verificación

```powershell
cd frontend
npm run patch:react-core-cc22
npm run test -- cargaDiariaGridExport
npx playwright test partes-cc-pq-22-grid-layouts-excel.spec.ts --workers=1
```

## Deuda Framework

Publicar fixes en `@paqsuite/react-core` > **2.4.30-beta.37**; eliminar vendor + `postinstall` patch en ritual bump (regla **43**).