# Verificación F1 — CC PQ #23 — Carga diaria período completo

| Campo | Valor |
|-------|-------|
| Origen | [CC #23](../../../00-ControlCalidad/00-ControlCalidad-PQ.md#control-de-calidad-23) |
| Artefactos (tras Parte I) | [HU-004](../../03-historias-usuario/100-SistemaPartes/HU-004-operacion-carga-diaria.md) · [TR-004](../../100-SistemaPartes/TR-004-operacion-carga-diaria.md) — delta CC #23 |
| Jira | [PIAPARTES-90](https://paqsystems.atlassian.net/browse/PIAPARTES-90) · [PIAPARTES-91](https://paqsystems.atlassian.net/browse/PIAPARTES-91) · [PIAPARTES-92](https://paqsystems.atlassian.net/browse/PIAPARTES-92) |
| SDK | `@paqsuite/react-core` **2.4.30-beta.56** |
| Veredicto F1/F | **Aprobado** — 23/12/2026 (humo prod PQ `paq.partesatencion…`) |
| **Parte I** | Ejecutada 23/12/2026 en HU-004 / TR-004 (§ historial) |

## Criterios de aceptación

| CA | Resultado | Evidencia |
|----|-----------|-----------|
| **CA-23-01** | **OK** | Prod PQ: MB 16/11–15/12 → **100** tareas del filtro (no corte en ~50 / ~30/11); navegación local por páginas. |
| **CA-23-02** | **OK** | Pie **Sumar** con horas del **período** (~70,25 h); red `pageSize=0`. Sin doble total GEN-11 (PR #212–#213). |
| **CA-23-03** | **N/A (deuda)** | Paginación **local** DX (20/40/80); no dispara `GET` por cambio de página (diferido vs TR-update remoto original). |
| **CA-23-04** | **OK** | Humo prod: editar/operar en páginas > 1 sobre dataset completo en memoria. |
| **CA-23-05** | **OK** | Vitest `cargaDiariaGridExport.test.ts`, `partesTareaApi.pageSize.test.ts`; blindaje API #210. |

## Solución cerrada (no CustomStore)

- `listTareas` con `PARTES_TAREA_LIST_FETCH_ALL` (`pageSize=0`).
- `defaultTotalItems` + `usePartesDuracionHorasSummaryItemsForRemoteGrid` (un solo **Sumar**).
- **Deuda:** paginación remota paridad masivo — ver nota en TR-004 historial; no bloquea cierre PQ del síntoma «faltan filas del inicio del rango».

## Deploy

- PR [#212](https://github.com/paqsystems/PaqSuite-IA-Partes-Atencion/pull/212) → `develop`; [#213](https://github.com/paqsystems/PaqSuite-IA-Partes-Atencion/pull/213) → `main`.
- Sin `migrate`/`seed` adicional.