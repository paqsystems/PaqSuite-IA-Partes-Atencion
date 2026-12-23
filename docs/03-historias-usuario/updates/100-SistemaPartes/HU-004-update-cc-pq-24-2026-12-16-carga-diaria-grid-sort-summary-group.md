# HU-004-update — CC PQ #24 — Grilla carga diaria: orden, total y agrupación

## Metadatos

| Campo | Valor |
|-------|--------|
| Estado | **Finalizado** (23/12/2026 — absorbido CC #23) |
| HU base | [HU-004-operacion-carga-diaria](../../100-SistemaPartes/HU-004-operacion-carga-diaria.md) |
| SPEC | [SPEC-004-update-cc-pq-24](../../../05-open-spec/updates/100-SistemaPartes/SPEC-004-update-cc-pq-24-2026-12-16-carga-diaria-grid-sort-summary-group.md) |
| TR | [TR-004-update-cc-pq-24](../../../04-tareas/updates/100-SistemaPartes/TR-004-update-cc-pq-24-2026-12-16-carga-diaria-grid-sort-summary-group.md) |
| Origen | [CC #24](../../../00-ControlCalidad/00-ControlCalidad-PQ.md#control-de-calidad-24) |

## Historia

Como usuario de **carga diaria**, quiero **ordenar columnas**, ver el **total de horas** en el pie de la grilla y **agrupar** sin errores, para analizar mis tareas paginadas igual que antes de la paginación remota.

## Criterios de aceptación

- [x] **CA-24-01** Orden de columna respeta asc/desc vía API.
- [x] **CA-24-02** Pie de duración muestra total numérico + sufijo `h`.
- [x] **CA-24-03** Agrupación sin E1037 (paridad masivo).
- [x] **CA-24-04** Tests Vitest actualizados.