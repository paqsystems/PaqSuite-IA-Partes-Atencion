# Verificación F1 — CC PQ #25 — i18n GEN-14 modal import Excel

| Campo | Valor |
|-------|-------|
| Origen | [CC #25](../../../00-ControlCalidad/00-ControlCalidad-PQ.md#control-de-calidad-25) |
| Artefactos (tras Parte I) | [HU-009](../../../03-historias-usuario/100-SistemaPartes/HU-009-importacion-partes-excel.md) · [TR-009](../../100-SistemaPartes/TR-009-importacion-partes-excel.md) — delta CC #25 fusionado; `*-update-cc-pq-25` **eliminados** 19/12/2026 |
| SDK | `@paqsuite/react-core` **2.4.30-beta.53** |
| Veredicto F1/F | **Aprobado** — 19/12/2026 (cierre PQ) |
| **Parte I** | Ejecutada 19/12/2026: CA-I18N-06…10, RN-TR-13/14 en HU/TR-009 |

## Criterios de aceptación

| CA | Resultado | Evidencia |
|----|-----------|-----------|
| **CA-25-01** | **OK** | Humo PQ: nota bajo drop zone legible en es (no clave cruda). |
| **CA-25-02** | **OK** | Humo PQ: popup «Errores de validación» — botones «Exportar a Excel» y «Volver»; mensajes de fila `partes.import.*` traducidos. |
| **CA-25-03** | **OK** | `excelImportI18n.test.ts` (2 tests, 5 locales); claves ampliadas incl. `excelImport.error.transport`, envelope 4601/4602/4610, `process.notValidated`. |
| **CA-25-04** | **OK** | Catálogo host completo para `formatError.title`, `templateError`, `archivoCorrupto`, `cargaError`; humo estructural no bloqueante (PQ acepta cierre). |
| **CA-25-05** | **OK** | Sin regresión dominio en grilla de errores (capturas 19/12/2026). |

## Tests automatizados

| Suite | Resultado |
|-------|-----------|
| Vitest `excelImportI18n.test.ts` | 2/2 |
| PHPUnit `ApiV1ExcelImportPartesTest` | 4/4 |

## Cambios incluidos (resumen)

- `frontend/src/i18n/locales/{es,en,pt,fr,it}/common.json` — familia `excelImport.*` alineada al pin GEN-14.
- `backend`: `set_time_limit(180)` en upload Excel; cache por request en `PartesTareasImportHandler` (mitigación timeout validación DEV).

## Fuera de alcance / follow-up

- Estilo popup UI profesional (cabecera apariencia, jerarquía botones) → **[CC #26](../../../00-ControlCalidad/00-ControlCalidad-PQ.md#control-de-calidad-26)**.
- Framework `registerExcelImportI18nResources` — deuda documentada en CC #25 triage.

## Deploy

Sin migrate/seed nuevos por este CC; smoke post-deploy: Carga diaria → Importar → Validar (planilla con errores).