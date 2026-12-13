# SPEC-002-update — CC PQ #22 — Plantillas de grilla y export Excel (GEN-11)

## Metadatos

| Campo | Valor |
|-------|-------|
| ID | SPEC-002-update-cc-pq-22-2026-12-12-gen11-layouts-excel-export |
| Estado | **Especificado** (12/12/2026) |
| Origen | [CC #22](../../../00-ControlCalidad/00-ControlCalidad-PQ.md#control-de-calidad-22) |
| GEN | GEN-11 · GEN-20 · regla **29** · regla **43** |
| Pin base | `@paqsuite/react-core` **2.4.30-beta.37** + vendor CC #22 hasta bump Framework |
| HU | [HU-002-update-cc-pq-22](../../../03-historias-usuario/updates/100-SistemaPartes/HU-002-update-cc-pq-22-2026-12-12-gen11-layouts-excel-export.md) |
| TR | [TR-002-update-cc-pq-22](../../../04-tareas/updates/100-SistemaPartes/TR-002-update-cc-pq-22-2026-12-12-gen11-layouts-excel-export.md) |

## Objetivo

Corregir en Partes:

1. **Plantillas** — `stateJson` de `/grid-layouts/active` debe reaplicarse al DataGrid aunque la carga del layout ocurra antes de `onContentReady`.
2. **Excel** — el botón GEN-11 debe producir un `.xlsx` descargable (Chromium con `showSaveFilePicker`; resto vía enlace `download` tras generar el archivo).

## Alcance

- Overrides versionados en `frontend/vendor/paqsuite-react-core-cc22/` + script `patch:react-core-cc22`.
- API host `/grid-layouts*` sin cambio de contrato (salvo bugs detectados en humo).
- E2E CC #22 (layout `pageSize` + descarga Excel).

## Criterios de aceptación

Ver CA-PQ-22-01 … 08 en CC #22.