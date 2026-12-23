# HU-002-update — CC PQ #20 — UI profesional en grillas de maestros

## Metadatos

| Campo | Valor |
|-------|-------|
| Estado | **Finalizado** (F1/F 12/12/2026) |
| Origen | CC #20 · 10/12/2026 |
| SPEC | [SPEC-002-update-cc-pq-20](../../../05-open-spec/updates/100-SistemaPartes/SPEC-002-update-cc-pq-20-2026-12-10-ui-profesional-grilla-loading-boolean.md) |
| TR | [TR-002-update-cc-pq-20](../../../04-tareas/updates/100-SistemaPartes/TR-002-update-cc-pq-20-2026-12-10-ui-profesional-grilla-loading-boolean.md) |

## Historia

Como usuario de Partes que administra maestros (Asistentes, Clientes, …), quiero que la grilla cargue sin overlays «Cargando…» colgados y que los campos Sí/No de solo lectura se vean como etiquetas profesionales, para poder trabajar sin bloqueos visuales y con la misma estética PaqSuite que el resto del producto.

## Criterios de aceptación

- [x] **CA-PQ-20-01** — Sin LoadPanel residual tras cargar Asistentes.
- [x] **CA-PQ-20-02** — Tags en Supervisor/Activo cuando el valor es verdadero.
- [x] **CA-PQ-20-03** — Al menos Clientes `activo` con el mismo comportamiento.
- [x] **CA-PQ-20-04** — Adopción solo vía SDK; sin forks en Partes.