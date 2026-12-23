# HU-009-update — CC PQ #26 — Import Excel: popups UI profesional

## Metadatos

| Campo | Valor |
|-------|-------|
| Estado | **Pendiente** |
| HU base | [HU-009-importacion-partes-excel](../../100-SistemaPartes/HU-009-importacion-partes-excel.md) |
| SPEC | [SPEC-009-update-cc-pq-26](../../../05-open-spec/updates/100-SistemaPartes/SPEC-009-update-cc-pq-26-2026-12-19-excel-import-popup-ui-profesional.md) |
| TR | [TR-009-update-cc-pq-26](../../../04-tareas/updates/100-SistemaPartes/TR-009-update-cc-pq-26-2026-12-19-excel-import-popup-ui-profesional.md) |
| Origen | [CC #26](../../../00-ControlCalidad/00-ControlCalidad-PQ.md#control-de-calidad-26) · 19/12/2026 · PQ |
| Jira | [PIAPARTES-100](https://paqsystems.atlassian.net/browse/PIAPARTES-100) (Story) · Epic [PIAPARTES-99](https://paqsystems.atlassian.net/browse/PIAPARTES-99) |

## Estado de alcance

| Campo | Valor |
|-------|-------|
| Estado | Pendiente |

## Historia

Como asistente o supervisor que importa partes desde Excel en **Carga diaria**, quiero que los modales **Importar Excel** y **Errores de validación** se vean como el resto de la UI profesional PaqSuite (cabecera de apariencia y botones con jerarquía clara), para reconocer acciones primarias y secundarias sin confundirlos con controles DX genéricos.

## Criterios de aceptación

- [ ] **CA-26-01** Modal «Importar Excel»: cabecera con apariencia activa (`data-ps-theme`) — banda primaria o patrón `--accentTitle`.
- [ ] **CA-26-02** Ventana 1: **Cerrar** = cancelar suave (outlined); **Validar** = intermedio; **Procesar** = primario contained; orden y `disabled` sin regresión.
- [ ] **CA-26-03** Ventana 2 «Errores de validación»: misma cabecera; **Exportar a Excel** (intermedio, icono) · **Volver** (cancelar suave); `excelImport.exportErrors` y `excelImport.dataBack` estables.
- [ ] **CA-26-03b** Humo ventana 2: con errores de fila, botones distinguibles del stock DX en **es** y en segunda apariencia (p. ej. carmín).
- [ ] **CA-26-04** Popup error estructural: cabecera + **Volver** alineados al patrón.
- [ ] **CA-26-05** Partes sin CSS local sobre título/pie del modal Excel (regla **47**).
- [ ] **CA-26-06** Humo Carga diaria + checklist GEN-101 #10 (PW) tras pin — dos apariencias (p. ej. azul + carmín).

## Fuera de alcance

- i18n (`excelImport.*`, `partes.import.*`) — CC #25.
- Lógica validación / SP / handler.