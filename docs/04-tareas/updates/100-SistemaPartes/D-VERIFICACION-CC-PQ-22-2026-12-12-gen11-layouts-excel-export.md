# Verificación F1 — CC PQ #22

| Campo | Valor |
|-------|-------|
| Origen | [CC #22](../../../00-ControlCalidad/00-ControlCalidad-PQ.md#control-de-calidad-22) |
| Parte E | [E-CC-PQ-22-2026-12-12](./E-CC-PQ-22-2026-12-12.md) |
| Veredicto F1/F | **Aprobado** — 23/12/2026 (re-verificación post pin **beta.56** + humo prod carga diaria PQ) |
| Veredicto anterior | Aprobado con observaciones — 12/12/2026 |

## Resultados

| CA | Resultado | Evidencia |
|----|-----------|-----------|
| CA-PQ-22-01/02 | **OK (E2E API + patch)** | `GET /active` con `stateJson`; reaplicación UI: humo PQ |
| CA-PQ-22-03 | **OK (E2E parcial)** | Clic Excel sin error consola; nombre archivo en Vitest |
| CA-PQ-22-06 | **OK** | Mock envelope `stateJson` en E2E |
| CA-PQ-22-08 | **OK** | Spec dedicado |
| CA-PQ-22-04/05/07 | **Observaciones residuales** | Carga diaria **OK** prod 23/12 (export + período); consulta/maestros en oleada futura |
| CA-PQ-22-01/02/03 (carga) | **OK prod** | MB 100 filas + Excel período; layouts sin regresión reportada |

## Deploy

- Sin migrate/seed.
- Tras deploy FE: `npm ci` con pin `@paqsuite/react-core@2.4.30-beta.41` (Cloudsmith); **sin** `postinstall` overlay CC #22.
- ~~Vendor `paqsuite-react-core-cc22`~~ retirado: pin **`@paqsuite/react-core@2.4.30-beta.43`** (CC22 en SDK Cloudsmith). Fix host: paging sin `<Paging>`/`<Pager>` duplicados.