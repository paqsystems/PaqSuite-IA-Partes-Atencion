# TR-002-update — CC PQ #22 — Implementación layouts + Excel

## Metadatos

| Campo | Valor |
|-------|-------|
| Estado | **Finalizado** (F1/F 23/12/2026 — [D-VERIFICACION](./D-VERIFICACION-CC-PQ-22-2026-12-12-gen11-layouts-excel-export.md)) |
| Adoptar GEN-11. UI = `ProcessDataGrid` + `/grid-layouts*`. No reimplementar toolbar en host. |

## Corrección SDD 13/12/2026 (humo preview PQ — no OK)

| Causa | Fix |
|-------|-----|
| `instance.refresh()` tras `state()` en grillas **locales** (p. ej. carga diaria) revertía columnas/filtros guardados | Vendor `commitDxLayoutState`: `beginUpdate`/`endUpdate`; `refresh()` solo con `remoteOperations` |
| Excel: `showSaveFilePicker` previo al blob → cancelación / sin archivo percibido | Descarga `<a download>` por defecto; picker solo con `VITE_GRID_EXPORT_USE_SAVE_PICKER=1` |
| `stateJson` string o guardar sin reaplicar UI | `normalizeLayoutStateJson` + `applyState` tras PUT **Guardar** |
| Vendor CC22 duplicaba SDK y drift en merges | Retirado: pin `@paqsuite/react-core` **≥ 2.4.30-beta.42** (republish **beta.43** alinea tarball export). |
| Overlay CC #20 + export con datos aún cargando | `PartesProcessDataGrid`: `exportEnabled={!loading}` manteniendo `loading={false}` al SDK |

## Cambios SDK (Framework `@paqsuite/react-core`)

GEN-11 CC22 en react-core **2.4.30-beta.41+** (`useGridLayouts`, `ProcessDataGrid`, `exportDataGridExcel`). Host **no** copia `packages/js/react-core` al repo.

**Host Partes (adicional):** sin `<Paging>` / `<Pager>` hijos en `PartesProcessDataGrid`; `pageSizes` + `partesDefaultPageSizes.ts`.

## Host

- Sin fork de toolbar; `PartesProcessDataGrid` mantiene overlay CC #20 (`loading={false}` al SDK).
- Backend `GridLayoutsController` — sin cambio en esta TR salvo regresión en humo.
- E2E: `tests/e2e/partes-cc-pq-22-grid-layouts-excel.spec.ts`.

## Verificación

```powershell
cd frontend
npm run test -- cargaDiariaGridExport
npx playwright test partes-cc-pq-22-grid-layouts-excel.spec.ts --workers=1
```

## Deuda Framework

Publicar fixes en `@paqsuite/react-core` > **2.4.30-beta.37**; eliminar vendor + `postinstall` patch en ritual bump (regla **43**).