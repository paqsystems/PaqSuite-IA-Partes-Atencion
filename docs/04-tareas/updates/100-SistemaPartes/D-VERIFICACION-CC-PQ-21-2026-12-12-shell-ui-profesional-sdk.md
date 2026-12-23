# Verificación F1 — CC PQ #21 — Shell UI profesional SDK

| Campo | Valor |
|-------|-------|
| Origen | [CC #21](../../../00-ControlCalidad/00-ControlCalidad-PQ.md#control-de-calidad-21) |
| Parte E | [E-CC-PQ-21-2026-12-12](./E-CC-PQ-21-2026-12-12.md) |
| SDK | `@paqsuite/react-core` **2.4.30-beta.37** |
| Veredicto F1/F | **Aprobado con observaciones** — 23/12/2026 (fix 13/12 + operación prod sin bloqueos reportados) |

## Criterios de aceptación

| CA | Resultado | Evidencia |
|----|-----------|-----------|
| **CA-PQ-21-01** | **Observación** | Dos apariencias `paqsuite.*` en lab — no bloquea cierre PQ |
| **CA-PQ-21-02** | **Observación** | Hover/selección menú + i18n — sin regresión bloqueante en prod |
| **CA-PQ-21-03** | **OK** | E2E: `shellFooterEmpresa` DEMO, `shellFooterCliente` Demo; chip `DEMO · Demo` |
| **CA-PQ-21-04** | **OK** | E2E: `pqShellSidebarCollapsed` tras toggle |
| **CA-PQ-21-05** | **Observación** | Preview ABM empresas — cableado host OK; humo formal diferido |
| **CA-PQ-21-06** | **OK** | E2E proceso masivo: cero LoadPanel visible; alineado CC #20 |
| **CA-PQ-21-07** | **OK** | E2E: `shellLayout` + clase `ps-app`; sin hoja `*ShellMenuFix*` en repo |
| **CA-PQ-21-08** | **OK** | Vitest `gen21ShellHostWiring` + `shellI18n` |

## Cambios host (resumen)

- Chip topbar: `empresaChipLabel` = código tenant + nombre visible (MONO).
- Volcado SDD SPEC/HU/TR-update CC #21.
- E2E dedicado CC #21.

## Observaciones

- **Parte I:** no fusionada en TR-002 identidad; cierre documental vía updates cc-pq-21 + esta D-VERIFICACION.
- CA-PQ-21-01/02/05: humo lab opcional en oleada UI prof. posterior.