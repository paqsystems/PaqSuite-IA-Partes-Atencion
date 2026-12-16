# SPEC-004-update — CC PQ #24 — Orden, totalizador y agrupación (carga diaria)

## Metadatos

| Campo | Valor |
|-------|--------|
| ID | SPEC-004-update-cc-pq-24-2026-12-16-carga-diaria-grid-sort-summary-group |
| Estado | **Pendiente de Revisión** (D+E 16/12/2026) |
| SPEC base | [SPEC-004-operacion-carga-diaria](../../100-SistemaPartes/SPEC-004-operacion-carga-diaria.md) |
| Origen | [CC #24](../../../00-ControlCalidad/00-ControlCalidad-PQ.md#control-de-calidad-24) |
| GEN | GEN-11 (`ProcessDataGrid`) |
| HU | [HU-004-update-cc-pq-24](../../../03-historias-usuario/updates/100-SistemaPartes/HU-004-update-cc-pq-24-2026-12-16-carga-diaria-grid-sort-summary-group.md) |
| TR | [TR-004-update-cc-pq-24](../../../04-tareas/updates/100-SistemaPartes/TR-004-update-cc-pq-24-2026-12-16-carga-diaria-grid-sort-summary-group.md) |

## Objetivo

Restaurar **orden por columna**, **pie de sumatoria de duración** y **agrupación** en la grilla de carga diaria tras la migración a paginación remota (CC #23), con paridad al contrato ya usado en **Proceso masivo** (`masivoGridLoadOptionsToQuery`).

## Alcance

- `CargaDiariaPage`: `RemoteOperations` con `sorting`, `filtering`, `grouping` remotos; `summary` local en página (`summary={false}` remoto).
- Reutilizar `GET /partes/tareas` (`sortField`, `sortOrder`, `distinctField`, filtros contains/eq).
- Pie duración: `customizeText` en host (sin depender de `displayFormat` `{0}` + `valueFormat` con paginador remoto).
- Sin cambio de backend salvo bug en verificación.

## Criterios de aceptación

Ver CA-24-01 … CA-24-04 en CC #24.