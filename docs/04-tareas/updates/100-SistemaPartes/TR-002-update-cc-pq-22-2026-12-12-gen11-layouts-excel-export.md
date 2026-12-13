# TR-002-update — CC PQ #22 — Implementación layouts + Excel

## Metadatos

| Campo | Valor |
|-------|-------|
| Estado | **Pendiente de Revisión** (D/E 12/12/2026) |
| Adoptar GEN-11. UI = `ProcessDataGrid` + `/grid-layouts*`. No reimplementar toolbar en host. |

## Cambios SDK (vendor hasta bump Framework)

| Archivo vendor | Descripción |
|----------------|-------------|
| `ProcessDataGrid.tsx` | `pendingLayoutStateRef` + flush en `onContentReady`. |
| `exportDataGridExcel.ts` | Picker al inicio si existe; `triggerAnchorDownload` sin picker. |
| `useGridLayouts.ts` | `setActiveGridLayout` tras **Guardar como…**. |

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