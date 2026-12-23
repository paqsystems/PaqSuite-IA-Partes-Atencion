# TR-004-update — CC PQ #24 — Carga diaria: sort, summary, group remotos

## Metadatos

| Campo | Valor |
|-------|--------|
| Estado | **Finalizado** (23/12/2026 — absorbido CC #23; sin implementar; [D-VERIFICACION](./D-VERIFICACION-CC-PQ-24-2026-12-23-absorbido-cc23.md)) |
| TR base | [TR-004-operacion-carga-diaria](../../100-SistemaPartes/TR-004-operacion-carga-diaria.md) |
| Origen | [CC #24](../../../00-ControlCalidad/00-ControlCalidad-PQ.md#control-de-calidad-24) |

## Cambios FE

| Archivo | Cambio |
|---------|--------|
| `CargaDiariaPage.tsx` | `masivoGridLoadOptionsToQuery` en `CustomStore.load`; rama `distinctField`; `<RemoteOperations paging filtering sorting grouping summary={false} />` |
| `partesGridSummary.ts` | `customizeText` para pie `duracionHoras` |
| Tests | `cargaDiariaGridExport.test.ts`, `partesGridSummary.test.ts` |

## Regresión conocida (sin ampliar alcance)

- La suma de duración es sobre la **página visible** (igual que masivo CC #11/#23); total del filtro sigue en `partes.common.total` bajo la grilla.

## Tests (E)

```powershell
cd frontend
npm run test -- partesGridSummary cargaDiaria masivoTareasPaging
npx playwright test partes-cc-pq-24-carga-diaria-grid-exhaustive.spec.ts --workers=1
```