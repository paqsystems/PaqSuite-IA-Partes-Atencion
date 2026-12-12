# Verificación F1 — CC PQ #20 — UI profesional (loading + booleanos)

| Campo | Valor |
|-------|-------|
| Origen | [CC #20](../../../00-ControlCalidad/00-ControlCalidad-PQ.md#control-de-calidad-20) |
| Parte E | [E-CC-PQ-20-2026-12-12](./E-CC-PQ-20-2026-12-12.md) |
| SDK | `@paqsuite/react-core` **2.4.30-beta.37** (Cloudsmith) |
| Veredicto F1/F | **Aprobado** — 12/12/2026 |

## Criterios de aceptación

| CA | Resultado | Evidencia |
|----|-----------|-----------|
| **CA-PQ-20-01** | **OK** | E2E: cero `.dx-loadpanel-wrapper` visible tras `waitForDxReady` en Asistentes |
| **CA-PQ-20-02** | **OK** | E2E: dos `.ps-bool-tag` en fila con `supervisor`+`activo`; sin checkbox DX en fila |
| **CA-PQ-20-03** | **OK** | E2E Clientes: un `.ps-bool-tag` para `activo: true` |
| **CA-PQ-20-04** | **OK** | Pin en `package.json` + `ritual-bump-sdk.md`; sin `cellTemplate` host |

## Cambios host

- Bump `@paqsuite/react-core` 2.4.30-beta.21 → **2.4.30-beta.37**
- E2E `partes-cc-pq-20-ui-profesional-maestros.spec.ts`
- SDD: SPEC/HU/TR-update CC #20

## Causa raíz (resumen)

El pin **beta.21** montaba `LoadingOverlay` con `position.of: 'window'` y `ProcessDataGrid` sin `enhancePsBoolColumnChildren` / `applyPsBoolColumnDefaults`. La oleada **beta.37** (Framework TR-UI-PROF-sdk-3) corrige ambos en el SDK.

## Pendientes

- Smoke manual en lab `PAQ_REPO_LAB=1` opcional (mismo pin registry).
- Deploy: Vercel requiere lock actualizado + `CLOUDSMITH_READ_TOKEN` en CI (sin migrate/seed).