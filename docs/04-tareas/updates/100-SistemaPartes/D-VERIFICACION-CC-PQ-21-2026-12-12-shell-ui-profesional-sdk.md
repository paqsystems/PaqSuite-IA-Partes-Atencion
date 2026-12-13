# Verificación F1 — CC PQ #21 — Shell UI profesional SDK

| Campo | Valor |
|-------|-------|
| Origen | [CC #21](../../../00-ControlCalidad/00-ControlCalidad-PQ.md#control-de-calidad-21) |
| Parte E | [E-CC-PQ-21-2026-12-12](./E-CC-PQ-21-2026-12-12.md) |
| SDK | `@paqsuite/react-core` **2.4.30-beta.37** |
| Veredicto F1/F | **Aprobado con observaciones** — 12/12/2026 · **Re-verificación D (fix 13/12/2026)** pendiente humo PQ tras deploy |

## Criterios de aceptación

| CA | Resultado | Evidencia |
|----|-----------|-----------|
| **CA-PQ-21-01** | **Pendiente humo PQ** | Dos apariencias `paqsuite.*` en lab — no automatizado |
| **CA-PQ-21-02** | **Pendiente humo PQ** | Hover/selección menú + ES→EN/FR |
| **CA-PQ-21-03** | **OK** | E2E: `shellFooterEmpresa` DEMO, `shellFooterCliente` Demo; chip `DEMO · Demo` |
| **CA-PQ-21-04** | **OK** | E2E: `pqShellSidebarCollapsed` tras toggle |
| **CA-PQ-21-05** | **Pendiente humo PQ** | Preview ABM empresas (ya cableado en host; sin regresión automática) |
| **CA-PQ-21-06** | **OK** | E2E proceso masivo: cero LoadPanel visible; alineado CC #20 |
| **CA-PQ-21-07** | **OK** | E2E: `shellLayout` + clase `ps-app`; sin hoja `*ShellMenuFix*` en repo |
| **CA-PQ-21-08** | **OK** | Vitest `gen21ShellHostWiring` + `shellI18n` |

## Cambios host (resumen)

- Chip topbar: `empresaChipLabel` = código tenant + nombre visible (MONO).
- Volcado SDD SPEC/HU/TR-update CC #21.
- E2E dedicado CC #21.

## Observaciones

- Cerrar humo manual **CA-PQ-21-01 / 02 / 05** en lab `PAQ_REPO_LAB=1` antes de **Parte I** / prod.
- CC #22 (layouts + Excel) queda como siguiente hito de control.