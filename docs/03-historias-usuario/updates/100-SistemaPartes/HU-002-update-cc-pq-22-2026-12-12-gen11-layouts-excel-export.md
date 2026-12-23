# HU-002-update — CC PQ #22 — Plantillas y Excel en grillas

## Metadatos

| Campo | Valor |
|-------|-------|
| Estado | **Finalizado** (F1/F 23/12/2026) |
| SPEC | [SPEC-002-update-cc-pq-22](../../../05-open-spec/updates/100-SistemaPartes/SPEC-002-update-cc-pq-22-2026-12-12-gen11-layouts-excel-export.md) |
| TR | [TR-002-update-cc-pq-22](../../../04-tareas/updates/100-SistemaPartes/TR-002-update-cc-pq-22-2026-12-12-gen11-layouts-excel-export.md) |

## Historia

Como usuario de procesos con `ProcessDataGrid`, quiero **guardar y recuperar** el diseño de la grilla (plantillas) y **exportar a Excel** desde la misma toolbar, para no reconfigurar columnas en cada sesión y sacar datos a planilla.

## Criterios de aceptación

- [x] **CA-PQ-22-01/02** — Reaplicación de layout activo tras carga (E2E `pageSize`).
- [x] **CA-PQ-22-03** — Descarga `.xlsx` (E2E).
- [x] **CA-PQ-22-06** — Contrato `stateJson` API mockeado coherente en E2E.
- [x] **CA-PQ-22-08** — E2E dedicado CC #22.
- [ ] **CA-PQ-22-04/05/07** — Humo manual en carga diaria + otro proceso + maestros (PQ).