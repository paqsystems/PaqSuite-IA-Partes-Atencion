# SPEC-009-update — CC PQ #26 — Import Excel: popups UI profesional (GEN-14)

## Metadatos

| Campo | Valor |
|-------|-------|
| ID | SPEC-009-update-cc-pq-26-2026-12-19-excel-import-popup-ui-profesional |
| Estado | **Pendiente** |
| SPEC base | [SPEC-009-importacion-partes-excel](../../100-SistemaPartes/SPEC-009-importacion-partes-excel.md) |
| Origen | [CC #26](../../../00-ControlCalidad/00-ControlCalidad-PQ.md#control-de-calidad-26) · 19/12/2026 · PQ |
| Jira | Epic [PIAPARTES-99](https://paqsystems.atlassian.net/browse/PIAPARTES-99) |
| GEN | GEN-14 (`ExcelImportModal`) · UI profesional SPEC-001 · regla host **47** |
| HU | [HU-009-update-cc-pq-26](../../../03-historias-usuario/updates/100-SistemaPartes/HU-009-update-cc-pq-26-2026-12-19-excel-import-popup-ui-profesional.md) |
| TR | [TR-009-update-cc-pq-26](../../../04-tareas/updates/100-SistemaPartes/TR-009-update-cc-pq-26-2026-12-19-excel-import-popup-ui-profesional.md) |

## Objetivo

Completar la **paridad visual** del flujo de importación Excel en Carga diaria: los tres `Popup` GEN-14 deben usar el marco UI profesional del Framework (`pqProcessMessagePopup`, cabecera `--accentTitle`, `DialogActionButton` con jerarquía suave / intermedio / primario). **Sin** cambio de reglas de negocio, columnas, validación fila ni i18n (CC #25 cerrado).

## Alcance

### En alcance

- **Ventana 1** (`excelImport.modal`): cabecera apariencia activa; pie **Cerrar** (cancelar suave) · **Validar** (intermedio) · **Procesar** (primario).
- **Ventana 2** (`excelImport.dataPopup`): misma cabecera; pie **Exportar a Excel** (intermedio, icono `xlsxfile`) · **Volver** (cancelar suave); `data-testid` `excelImport.exportErrors` / `excelImport.dataBack` estables.
- **Ventana 3** (error estructural / formato): mínimo cabecera + **Volver** suave, mismo patrón.
- Implementación **Must** en `@paqsuite/react-core` (`ExcelImportModal.tsx`, CSS SDK); Partes solo **adopción pin** + humo CA-26 (sin CSS fork en `.dx-popup`).

### Fuera de alcance

- Nuevas claves i18n o textos (CC #25).
- Contenido de grilla de errores y mensajes `partes.import.*`.
- Mobile (exclusión Excel vigente).
- Reabrir contrato D-IMP / handler Partes salvo regresión.

## Criterios de aceptación (producto)

Ver **CA-26-01 … CA-26-06** en [CC #26](../../../00-ControlCalidad/00-ControlCalidad-PQ.md#control-de-calidad-26) y [HU-update](../../../03-historias-usuario/updates/100-SistemaPartes/HU-009-update-cc-pq-26-2026-12-19-excel-import-popup-ui-profesional.md).

## Trazabilidad Framework

SoT visual: Framework `INSTRUCCIONES_CURSOR_FRAMEWORK.md` §5; `paqsuite-framework.css` (`pqProcessMessagePopup`, `pqDialogAction`); referencia runtime `GridLayoutsToolbarControls` (guardar plantilla). SPEC-001-14 / SPEC UI profesional — delta de popup en oleada Framework (no duplicar motor en Partes).