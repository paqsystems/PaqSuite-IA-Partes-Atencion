# Control de Calidad — PQ

| Campo | Valor |
|-------|--------|
| **ID archivo** | `00-ControlCalidad-PQ` |
| **Responsable** | Pablo Quarracino (PQ) |
| **Alcance** | Hallazgos de pruebas manuales y mejoras solicitadas por cliente en PaqSuite Partes de Atención |
| **Metodología** | Open-Spec / SDD — [`_OPEN-SPEC-METODOLOGIA.md`](../_base/_OPEN-SPEC-METODOLOGIA.md) |
| **Dispatcher** | Parte **G** (volcado), **H** (cierre opcional), ciclo **G → D → E → F → I** |

## Propósito

Registro operativo de **incidencias y mejoras** detectadas fuera del flujo automatizado de tests. Cada sesión de control se numera secuencialmente y conserva trazabilidad hasta su derivación a **SPEC-update**, **HU-update** y **TR-update** en `docs/.../updates/`.

Este archivo **no sustituye** SPEC, HU ni TR: es la **entrada** del circuito de correcciones (Parte G).

## Convenciones

| Tema | Regla |
|------|-------|
| **Fecha** | Formato `dd/MM/yyyy` en todo el documento |
| **Bloques** | `## Control de Calidad #N` — numeración incremental |
| **Ítems** | Preferir `### HU-XXX-slug` cuando la HU sea identificable |
| **Marcas de gestión** | `*Procesado*` tras volcado G; `*Sugerencia: HU-…*` si aún no hay HU asociable |
| **Comando de volcado** | `Corrige los errores del dd/MM/yyyy de PQ` (o *Realiza las mejoras…* / *Procesa las solicitudes…*) |

## Estados del bloque (*Referencia del control*)

| Estado | Significado |
|--------|-------------|
| **Pendiente** | Control registrado; ítems sin volcar a `updates/` |
| **Con Sugerencias** | Volcado parcial: quedan ítems con sugerencia de HU sin archivo generado |
| **A Programar** | Todas las entradas marcadas `*Procesado*`; pendiente cierre formal G/H |
| **Especificado** | Parte G (o H) cerró el bloque: volcado documental completo; cola activa en `docs/.../updates/` — **no** implica código implementado ni **`Finalizado`** en metadatos de HU/TR |

> El **Estado** bajo *Referencia del control* es independiente del **Estado** en metadatos de HU/TR ([`07-estado-hu-tr.md`](../../.cursor/rules/base/00-arquitectura/07-estado-hu-tr.md)). Tras **Parte I**, los originales unificados quedan en **Finalizado**; el CC permanece como referencia histórica.

## Flujo tras registrar un control

1. Registrar hallazgos en el bloque `#N` con estado **Pendiente**.
2. Ejecutar **Parte G** (`Corrige… dd/MM/yyyy de PQ`): §0 SPEC-update si cambia el alcance; HU-update / TR-update.
3. Implementar (**D**), tests (**E**), verificación (**F**).
4. Marcar updates **`Finalizado`** (manual) y **Parte I** (unificar).

## Índice de controles

| # | Fecha | Estado | Resumen |
|---|-------|--------|---------|
| 1 | 31/07/2026 | Especificado | `es_tarea` + Paquete de Horas — F1/F Aprobado · **Parte I unificada** ([D-VERIFICACION](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-01-2026-07-31.md)) |
| 2 | 01/08/2026 | Especificado | ERP clientes + informes — F1/F Aprobado · **Parte I unificada** ([D-VERIFICACION](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-02-2026-08-01.md)) |
| 3 | 09/08/2026 | Especificado | Masivo tilde + carga decimal/Excel/plantillas/tipo default + Smart Capture controles — **F1/F Aprobado 16/09/2026** · **Parte I unificada** ([D-VERIFICACION](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-03-2026-09-16.md)) |
| 4 | 04/10/2026 | Especificado | ABM asistentes/clientes + Paquete de Horas tipo cliente — **F1/F Aprobado 11/10/2026** · **Parte I unificada** ([D-VERIFICACION](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-04-2026-10-04.md)) |
| 5 | 05/10/2026 | Especificado | Errores de validación en modal — **F1/F Aprobado 11/10/2026** · **Parte I unificada** ([D-VERIFICACION](../04-tareas/updates/001-Generalidades/D-VERIFICACION-CC-PQ-05-2026-10-05.md)) |
| 6 | 11/10/2026 | Especificado | Deuda cableado SDK — PA-01…14 **F+I** (PA-03/04/14: 12/10/2026, pin 2.4.25-beta.1) |
| 7 | 19/10/2026 | Especificado | Mail acceso ABM Usuarios + informar clientes desde Proceso masivo (GEN Mail Engine; cola updates 002/005) |
| 8 | 25/10/2026 | Especificado · **F1/F Aprobado** · **Parte I** | Carga de paquetes desde 1 hora + destaque de paquetes + cálculo de saldo por renglón · [PIAPARTES-52](https://paqsystems.atlassian.net/browse/PIAPARTES-52) · [D-VERIFICACION](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-8-2026-10-25.md) |
| 9 | 30/10/2026 | Especificado | **Hito FRAMEWORK** — compatibilizar tablas de seguridad MONO vs MULTI (`users`, `pq_empresa`, roles, permisos) + GEN-34 |
| 10 | 30/10/2026 | Especificado | Tareas programadas (historial / próxima ejecución) + saldo informe Paquete de horas — [D-VERIFICACION](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-10-2026-10-30.md) |
| 11 | 01/11/2026 | Especificado | Proceso masivo paginación grilla — **F1/F Aprobado** · **Parte I unificada** · **Prod OK** (PR #117/#118) ([D-VERIFICACION](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-11-2026-11-01.md)) |
| 12 | 02/11/2026 | Especificado | ABM maestros paginación · menú sin agrupadas · Emitir Paquete de Horas — **F1/F Aprobado** · **Preview OK** · **Prod OK** (PR #123 → `main`) — [D-VERIFICACION](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-12-2026-11-02.md) |
| 13 | 02/11/2026 | Especificado | Diseñador Paquete de Horas (dataset) · FilterRow maestros + Proceso masivo — **F1/F Aprobado** · **Parte I** · **Preview OK** 03/11/2026 (`88c46ea`) — [D-VERIFICACION](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-13-2026-11-03.md) |
| 14 | 03/11/2026 | Especificado | ABM Clientes — columnas usuario/mail + FilterRow usuario — **F1/F Aprobado** · **Parte I** · manual DEV OK — [D-VERIFICACION](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-14-2026-11-03.md) |
| 15 | 04/11/2026 | Especificado · **F1/F Aprobado** · **Parte I** cerrada | Informar por mail a clientes desde Proceso masivo (asistencias / revisar / observaciones) — refino CC #7 (URL tenant, i18n destinatario, guard salida, plantilla v1 hardcode) |
| 16 | 07/11/2026 | Especificado · **F1/F Aprobado con observaciones** | ABM Usuarios — notificar acceso **por usuario** (no masivo): ícono junto al mail, alta sin contraseña manual + envío automático, reenvío en edición — [D-VERIFICACION](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-16-2026-11-07.md) |
| 17 | 14/11/2026 | Especificado · **F1/F Aprobado** · **Parte I** | **GEN-37** — catálogo semántico en `emission-designer-schemas` (labels; IA = description+synonyms) — [D-VERIFICACION](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-17-2026-11-14-gen37.md) |
| 18 | 15/11/2026 | **Pendiente** | Alineación GEN-13 (chrome `ProcessPageLayout` + i18n SDK) — auditoría cableado vs Partes referencia operativa · [CC #18](#control-de-calidad-18) |
| 19 | 28/11/2026 | **Finalizado · F1/F/I** | **MOBILE FLUTTER** — filtros de escritura en listboxes de carga de partes + asistente/tipo de tarea en detalle de Consulta detallada · [PIAPARTES-87](https://paqsystems.atlassian.net/browse/PIAPARTES-87) · [D-VERIFICACION](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-19-2026-11-28.md) |
| 20 | 10/12/2026 | **Finalizado · F1/F** | UI profesional — «Cargando…» colgado (LoadPanel) + booleanos de grilla en tilde DX (Asistentes/maestros Partes) · pin `@paqsuite/react-core` **2.4.30-beta.37** · [D-VERIFICACION](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-20-2026-12-12-ui-profesional-grilla-loading-boolean.md) · [CC #20](#control-de-calidad-20) |
| 21 | 12/12/2026 | **Especificado** · **F1 con observaciones** · **Corrección D 13/12** | UI principal — cableado SDK shell + `useEmpresaAppearanceBridge` post-login · humo CA-01/02/05 tras deploy · [TR-update](../04-tareas/updates/100-SistemaPartes/TR-002-update-cc-pq-21-2026-12-12-shell-ui-profesional-sdk.md#corrección-sdd-13122026-humo-preview-pq--shell-sin-paleta--menú-stock) · [CC #21](#control-de-calidad-21) |
| 22 | 12/12/2026 | **Especificado** · **F1 con observaciones** · **Corrección D 13/12** | GEN-11 — layout sin `refresh` local · Excel anchor · `prebuild` patch · [TR-update](../04-tareas/updates/100-SistemaPartes/TR-002-update-cc-pq-22-2026-12-12-gen11-layouts-excel-export.md#corrección-sdd-13122026-humo-preview-pq--no-ok) · [CC #22](#control-de-calidad-22) |
| 23 | 15/12/2026 | **Especificado** | Carga diaria — paginación remota grilla (paridad Proceso masivo / CC #11) · [PIAPARTES-90](https://paqsystems.atlassian.net/browse/PIAPARTES-90) · D/E 15/12 · [CC #23](#control-de-calidad-23) |
| 24 | 16/12/2026 | **Especificado** · **D/E** | Carga diaria — orden remoto, pie duración y agrupación GEN-11 tras CC #23 · [CC #24](#control-de-calidad-24) |
| 25 | 19/12/2026 | **Finalizado · F1/F · Parte I** | GEN-14 import Excel — i18n modal `excelImport.*` · [PIAPARTES-96](https://paqsystems.atlassian.net/browse/PIAPARTES-96) · [D-VERIFICACION](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-25-2026-12-19-excel-import-gen14-i18n.md) · [CC #25](#control-de-calidad-25) |
| 26 | 19/12/2026 | **Especificado** (G 19/12/2026) | GEN-14 import Excel — popup UI profesional · [PIAPARTES-99](https://paqsystems.atlassian.net/browse/PIAPARTES-99) · [CC #26](#control-de-calidad-26) |

---

## Control de Calidad #26

### Referencia del control

| Campo | Valor |
|-------|--------|
| **Fecha** | 19/12/2026 |
| **Responsable** | Pablo Quarracino (PQ) |
| **Estado** | **Especificado** (Parte G 19/12/2026) |
| **Jira** | Epic [PIAPARTES-99](https://paqsystems.atlassian.net/browse/PIAPARTES-99) · Story [PIAPARTES-100](https://paqsystems.atlassian.net/browse/PIAPARTES-100) · Task [PIAPARTES-101](https://paqsystems.atlassian.net/browse/PIAPARTES-101) |
| **Updates** | [SPEC-009-update-cc-pq-26](../05-open-spec/updates/100-SistemaPartes/SPEC-009-update-cc-pq-26-2026-12-19-excel-import-popup-ui-profesional.md) · [HU-009-update-cc-pq-26](../03-historias-usuario/updates/100-SistemaPartes/HU-009-update-cc-pq-26-2026-12-19-excel-import-popup-ui-profesional.md) · [TR-009-update-cc-pq-26](../04-tareas/updates/100-SistemaPartes/TR-009-update-cc-pq-26-2026-12-19-excel-import-popup-ui-profesional.md) · [E preview smoke](../04-tareas/updates/100-SistemaPartes/E-CC-PQ-26-2026-12-20-excel-import-popup-preview-smoke.md) |
| **Deploy** | Preview **#204** · Productiva **#205** (20/12/2026) · SDK **beta.54** Cloudsmith |
| **Origen** | Humo **Carga diaria** → **Importar Excel** y popup **Errores de validación**: el flujo funciona (i18n CC #25) pero el **marco del modal** no coincide con la UI profesional del Framework (cabecera y botones de apariencia). |
| **Proceso** | **Carga diaria** · `partes.carga.diaria` · `ExcelImportToolbar` / `ExcelImportModal` (GEN-14) |
| **Evidencia** | Capturas PQ 19/12/2026 — **ventana 1** «Importar Excel»: cabecera sin banda de apariencia; **Cerrar** y **Validar** planos; **Procesar** único primario. **Ventana 2** «Errores de validación» (`data-testid="excelImport.dataPopup"`): misma cabecera; pie **Exportar a Excel** (`excelImport.exportErrors`) y **Volver** (`excelImport.dataBack`) con `Button` outlined DX genérico, sin `DialogActionButton` ni roles suave/intermedio. |
| **Pin SDK** | `@paqsuite/react-core` **≥ 2.4.30-beta.53** (`ExcelImportModal.tsx`) |
| **SoT visual** | Framework `docs/02-producto/ui-professional/INSTRUCCIONES_CURSOR_FRAMEWORK.md` §5 (dxPopup 14px, título display); prototipo Partes `openModal('Importar Excel', …)` — pie `Cerrar` (`.btn`) · `Validar` (`.btn.sec`) · `Procesar` (`.btn.pri`); patrón runtime **`pqProcessMessagePopup`** + **`pqProcessMessagePopup--accentTitle`** + **`pqDialogAction`** en `paqsuite-framework.css` (cabecera `--ps-primary`; cancelar **outlined** con `--ps-primary-soft`). |
| **GEN** | GEN-14 (`ExcelImportModal`) · UI profesional SPEC-001-ui-profesional · regla host **47** (no CSS fork en host salvo dominio) |
| **Implementación** | **Solo Framework** (`PaqSuite-IA-FRAMEWORK` / `@paqsuite/react-core` **≥ 2.4.30-beta.54**). Partes = bump pin + humo. Auditoría transversal hosts: PedidosWeb [CC #41](https://github.com/paqsystems/PaqSuite-IA-PedidosWeb/blob/develop/docs/00-ControlCalidad/00-ControlCalidad-PQ.md#control-de-calidad-41) · Tango [CC #19](https://github.com/paqsystems/PaqSuite-IA-TANGO/blob/develop/docs/00-ControlCalidad/00-ControlCalidad-PQ.md#control-de-calidad-19). |

### ¿Está implementado en Framework?

| Capa | Estado real | Evidencia |
|------|-------------|-----------|
| **Norma / prototipo** | **Sí** | Prototipo navegable Partes: modal import 600px con tres botones (`sec` = intermedio, `pri` = primario). |
| **Motor popup transversal** | **Sí (parcial)** | `pqProcessMessagePopup` usado p. ej. en guardar plantilla de grilla (`GridLayoutsToolbarControls.tsx`); estilos título acento y `DialogActionButton` outlined/contained. |
| **GEN-14 Excel** | **Parcial — no alineado** | `ExcelImportModal` usa `Popup` DX **sin** clases `pqProcessMessagePopup`; CSS en `shellLayout.css` solo estiliza cuerpo (drop, nota, acciones flex). **No** aplica `--accentTitle` ni reglas `pqDialogAction` del pie. Popup formato/errores usa `Button` outlined genérico, no `DialogActionButton` + contenedor `pqProcessMessagePopup__actions`. |
| **Verificación GEN-101 #10 (PW)** | **Aprobado ≠ paridad modal** | Checklist PedidosWeb valida toolbar + tokens en cuerpo; **no** exige cabecera acento ni jerarquía de botones del prototipo Partes. |

**Conclusión:** la definición de ventanas popup **sí está implementada en el SDK** para algunos flujos (mensajes / plantillas), pero **GEN-14 aún no la adopta** en los tres `Popup` del import (principal, error estructural, errores de fila).

### Triage Partes vs Framework

| Ámbito | Veredicto |
|--------|-----------|
| **PaqSuite-IA-FRAMEWORK** | **Corrección principal (Must).** Tres `Popup` del import sobre `pqProcessMessagePopup` / `--accentTitle`. **Ventana 1:** `DialogActionButton` — Cerrar suave · Validar intermedio · Procesar primario. **Ventana 2 (errores de fila):** sustituir `Button` por `DialogActionButton` — **Exportar a Excel** intermedio · **Volver** suave; contenedor `pqProcessMessagePopup__actions`. Popup formato (ventana 3): cabecera + **Volver** suave. CSS vía `paqsuite-framework.css` / selector común, sin duplicar en host. |
| **PaqSuite-IA-Partes-Atencion** | **Adopción:** bump pin react-core tras release Framework; humo en `CargaDiariaPage` sin CSS local en `.dx-popup` (regla **47** / **19**). |

### Pantallas y botones (alcance Must)

| Ventana | `data-testid` (referencia) | Botones pie (orden visual esperado) | Rol UI profesional |
|---------|----------------------------|-------------------------------------|--------------------|
| **1 — Importar Excel** | `excelImport.modal` | **Cerrar** · **Validar** · **Procesar** | Cerrar = cancelar suave (outlined, `--ps-primary-soft` / borde suave) · Validar = **intermedio** (`.btn.sec`: borde/color `--ps-primary`, hover `--ps-primary-soft`) · Procesar = primario contained (`--ps-primary`) |
| **2 — Errores de validación** | `excelImport.dataPopup` | **Exportar a Excel** · **Volver** | Exportar a Excel = **intermedio** (misma familia que Validar: acción secundaria útil antes de salir; icono `xlsxfile` conservado) · **Volver** = cancelar suave (paridad con Cerrar / «Volver» del popup error estructural) |

Implementación prevista: reemplazar `Button` outlined del popup 2 por **`DialogActionButton`** dentro de **`pqProcessMessagePopup__actions`**, con los mismos `stylingMode` / clases que el popup 1 y el resto de mensajes de proceso.

Código actual (pin): ventana 2 en `ExcelImportModal.tsx` — `Button` `stylingMode="outlined"` para `excelImport.exportExcel` y `excelImport.back`; no hereda reglas `pqProcessMessagePopup .pqDialogAction`.

### Hallazgos

1. **Cabecera (ambas ventanas):** títulos «Importar Excel» y «Errores de validación» sin fondo `--ps-primary` ni texto `--ps-primary-text` (contraste con `pqProcessMessagePopup--accentTitle`).
2. **Pie ventana 1:** **Validar** comparte estilo neutro con **Cerrar**; falta rol **intermedio** y **Cerrar** como cancelación suave.
3. **Pie ventana 2:** **Exportar a Excel** y **Volver** no siguen la jerarquía anterior (hoy ambos outlined gris DX); **Volver** debe verse como cancelar; **Exportar a Excel** como intermedio de apariencia.
4. **Cuerpo ventana 2:** grilla de errores y mensajes `partes.import.*` OK (fuera de alcance salvo regresión).

### Criterios de aceptación (previstos)

- [ ] **CA-26-01** Modal «Importar Excel»: cabecera con apariencia activa (`data-ps-theme`) — título en banda primaria o patrón documentado equivalente a `--accentTitle`.
- [ ] **CA-26-02** Ventana 1: **Cerrar** = cancelar (outlined suave); **Validar** = intermedio (estilo `.btn.sec` / outlined primario); **Procesar** = primario contained — orden y estados disabled sin regresión.
- [ ] **CA-26-03** Ventana 2 «Errores de validación»: **misma cabecera** que ventana 1; pie **Exportar a Excel** (intermedio, con icono) · **Volver** (cancelar suave); orden izquierda→derecha como hoy; `data-testid` `excelImport.exportErrors` y `excelImport.dataBack` estables.
- [ ] **CA-26-03b** Humo ventana 2: tras validar planilla con errores de fila, los dos botones se distinguen claramente del estilo stock DX en **es** y en una segunda apariencia (p. ej. carmín).
- [ ] **CA-26-04** Popup error estructural (formato): alineado al mismo patrón (mínimo cabecera + **Volver**).
- [ ] **CA-26-05** Sin overrides CSS en Partes sobre `.dx-popup-title` / botones del modal Excel; cambio en **react-core**.
- [ ] **CA-26-06** Humo Partes + smoke GEN-101 punto 10 (PW) tras bump — dos apariencias (p. ej. azul + carmín) para validar tokens.

### Derivación SDD

| Artefacto | Ruta |
|-----------|------|
| SPEC-update | [SPEC-009-update-cc-pq-26](../05-open-spec/updates/100-SistemaPartes/SPEC-009-update-cc-pq-26-2026-12-19-excel-import-popup-ui-profesional.md) |
| HU-update | [HU-009-update-cc-pq-26](../03-historias-usuario/updates/100-SistemaPartes/HU-009-update-cc-pq-26-2026-12-19-excel-import-popup-ui-profesional.md) |
| TR-update | [TR-009-update-cc-pq-26](../04-tareas/updates/100-SistemaPartes/TR-009-update-cc-pq-26-2026-12-19-excel-import-popup-ui-profesional.md) |
| TR Framework (Must) | `ExcelImportModal.tsx` + CSS SDK — ver § TR-update §1 |

### HU-009-importacion-partes-excel

*Procesado* — **Parte G** 19/12/2026: volcado a SPEC/HU/TR-update cc-pq-26. Independiente de CC #25 (i18n cerrado).

**Parte E (20/12/2026):** Playwright preview `partesatencion-dev` — **1/1 OK** ventana 1 import (cabecera acento + botones P-08). Ver [E-CC-PQ-26](../04-tareas/updates/100-SistemaPartes/E-CC-PQ-26-2026-12-20-excel-import-popup-preview-smoke.md). Pendiente humo manual ventanas 2–3 y F1.

---

## Control de Calidad #25

### Referencia del control

| Campo | Valor |
|-------|--------|
| **Fecha** | 19/12/2026 |
| **Responsable** | Pablo Quarracino (PQ) |
| **Estado** | **Finalizado · F1/F · Parte I** (19/12/2026 — cierre PQ) |
| **Jira** | Epic [PIAPARTES-96](https://paqsystems.atlassian.net/browse/PIAPARTES-96) · Story [PIAPARTES-97](https://paqsystems.atlassian.net/browse/PIAPARTES-97) · Task [PIAPARTES-98](https://paqsystems.atlassian.net/browse/PIAPARTES-98) |
| **Updates** | **Parte I 19/12/2026** — fusionado en [HU-009](../03-historias-usuario/100-SistemaPartes/HU-009-importacion-partes-excel.md) / [TR-009](../04-tareas/100-SistemaPartes/TR-009-importacion-partes-excel.md); archivos `*-update-cc-pq-25` eliminados. [D-VERIFICACION](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-25-2026-12-19-excel-import-gen14-i18n.md) |
| **Origen** | Humo manual **Carga diaria** → **Importar Excel** (`processCode=partes.tareas.import`): en el modal GEN y en el popup de errores de validación aparecen **literales de clave i18n** en lugar de texto en español. |
| **Proceso** | **Carga diaria** · `partes.carga.diaria` · `CargaDiariaPage.tsx` · `ExcelImportToolbar` (GEN-14) |
| **Evidencia** | Capturas PQ 19/12/2026: banda informativa bajo drop zone muestra `excelImport.dropZone.note`; popup «Errores de validación» muestra botones `excelImport.exportExcel` y `excelImport.back`. Los mensajes de **dominio** por fila (p. ej. «Cliente inexistente o no usable») **sí** se traducen — no es el mismo defecto que Framework [CC #12](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/00-ControlCalidad/00-ControlCalidad-PQ.md#control-de-calidad-12) (claves `partes.import.*` en grilla/export). |
| **Pin SDK** | `@paqsuite/react-core` **2.4.30-beta.53** (`ExcelImportModal.tsx` invoca claves nuevas no presentes en catálogo host) |
| **SoT** | [HU-009](../03-historias-usuario/100-SistemaPartes/HU-009-importacion-partes-excel.md) · [TR-009](../04-tareas/100-SistemaPartes/TR-009-importacion-partes-excel.md) · [SPEC-009](../05-open-spec/100-SistemaPartes/SPEC-009-importacion-partes-excel.md) · GEN-14 · regla cableado **44** (catálogo `excelImport.*` en host, 5 locales) |
| **Comando G** | `Corrige los errores del 19/12/2026 de PQ` |

### Triage Partes vs Framework

| Ámbito | Veredicto |
|--------|-----------|
| **PaqSuite-IA-Partes-Atencion** | **Corrección principal (Must).** El host ya mantiene `excelImport.*` en `frontend/src/i18n/locales/{es,en,pt,fr,it}/common.json` (TR-009-update / `excelImportI18n.test.ts`), pero el catálogo quedó **atrás** respecto al modal del pin actual: faltan claves que `ExcelImportModal` / `ExcelImportToolbar` resuelven vía `t(key)`. i18next devuelve la clave cruda cuando no hay recurso. |
| **PaqSuite-IA-FRAMEWORK** | **Deuda documental / oleada futura (Should).** Aún no existe `registerExcelImportI18nResources` (ficha GEN-14 regla **44**); el SDK añadió UI (nota bajo drop zone, popup de error estructural, renombre de botón export) sin catálogo empaquetado ni actualización obligatoria del template `create-app`. No bloquea el fix del host; conviene alinear SPEC-001-14 / CHANGELOG con inventario canónico de claves y, a medio plazo, export `register*` como en GEN grillas (**43**). |

**Referencias código (pin instalado):**

- `node_modules/@paqsuite/react-core/src/features/excelImport/ExcelImportModal.tsx` — `excelImport.dropZone.note`, `excelImport.formatError.title`, `excelImport.back`, `excelImport.exportExcel`
- `node_modules/@paqsuite/react-core/src/features/excelImport/ExcelImportToolbar.tsx` — `excelImport.templateError`
- Conjunto `formatErrorKeys` en el mismo modal — además `excelImport.archivoCorrupto`, `excelImport.cargaError` (ausentes hoy en JSON Partes)

**Claves GEN ausentes en los cinco locales Partes (mínimo este CC):**

| Clave SDK | Uso UI | Notas para TR-update |
|-----------|--------|----------------------|
| `excelImport.dropZone.note` | Aviso bajo zona de arrastre | Copy alineado a SPEC-009: usar plantilla del proceso y no alterar encabezados de columnas |
| `excelImport.back` | Volver al modal principal (popup errores / error estructural) | Etiqueta accesible; paridad con `excelImport.close` |
| `excelImport.exportExcel` | Botón exportar errores a `.xlsx` | Host tiene `excelImport.exportErrors` (legacy); **mantener** `exportErrors` solo si algún test/documentación lo cita; el botón del SDK lee `exportExcel` |
| `excelImport.formatError.title` | Título popup error de formato/estructura | Distinto de `excelImport.errorsTitle` |
| `excelImport.templateError` | `alert` al fallar descarga de plantilla | |
| `excelImport.archivoCorrupto` | Mensaje error estructural (set format) | Verificar texto con envelope 4606 |
| `excelImport.cargaError` | Idem | |

### Hallazgos

1. **Modal importar:** la banda `data-testid="excelImport.dropNote"` muestra la clave `excelImport.dropZone.note` en lugar de una frase operativa.
2. **Popup errores de validación:** botones de pie muestran `excelImport.exportExcel` y `excelImport.back` (el título «Errores de validación» y columnas Fila/Error están OK — claves ya en host).
3. **Regresión por bump SDK:** coherente con oleada UI Excel post CC #22 (pin `2.4.30-beta.*`); el test `excelImportI18n.test.ts` no cubre las claves nuevas del modal.

### Criterios de aceptación

- [x] **CA-25-01** En **es**, modal importar: la nota bajo el drop zone es texto legible (no clave `excelImport.dropZone.note`).
- [x] **CA-25-02** Popup de errores de fila: botones muestran caption traducido (p. ej. «Exportar a Excel» / «Volver» en es) — claves `excelImport.exportExcel` y `excelImport.back`.
- [x] **CA-25-03** Los **cinco** locales (`es`, `en`, `pt`, `fr`, `it`) definen las claves de la tabla anterior; Vitest `excelImportI18n.test.ts` (o equivalente) falla si falta alguna o si `t(key) === key`.
- [x] **CA-25-04** Catálogo para error estructural / plantilla (`formatError.title`, `templateError`, `formatErrorKeys`); humo estructural opcional — cierre PQ 19/12/2026.
- [x] **CA-25-05** Sin cambio de comportamiento de dominio: mensajes `partes.import.*` en grilla de errores siguen resolviéndose (no reabrir CC Framework #12 salvo regresión).

### Alcance por repo (implementación prevista)

| Repo | Acción |
|------|--------|
| **Partes** | Completar `common.json` (5 locales); extender `requiredKeys` en `excelImportI18n.test.ts`; humo carga diaria; TR-update / HU-update ligados a TR-009 |
| **Framework** | Opcional en otra TR: inventario oficial claves `excelImport.*` + `registerExcelImportI18nResources`; no requerido para cerrar CA-25 en Partes |

### Derivación SDD

| Artefacto | Resultado |
|-----------|-----------|
| SPEC-update | **Omitido** (sin cambio alcance SPEC-009) |
| HU-update / TR-update | Volcados en **Parte G**; **Parte I** 19/12/2026 fusionó delta en [HU-009](../03-historias-usuario/100-SistemaPartes/HU-009-importacion-partes-excel.md) / [TR-009](../04-tareas/100-SistemaPartes/TR-009-importacion-partes-excel.md); archivos update eliminados |

### HU-009-importacion-partes-excel

*Procesado* — **Parte I** 19/12/2026: delta en [HU-009](../03-historias-usuario/100-SistemaPartes/HU-009-importacion-partes-excel.md) (CA-I18N-06…10) y [TR-009](../04-tareas/100-SistemaPartes/TR-009-importacion-partes-excel.md) (RN-TR-13/14). **§0 SPEC-update omitido.** [D-VERIFICACION-CC-PQ-25](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-25-2026-12-19-excel-import-gen14-i18n.md). UI popup → **CC #26**.

---

## Control de Calidad #24

### Referencia del control

| Campo | Valor |
|-------|--------|
| **Fecha** | 16/12/2026 |
| **Responsable** | Pablo Quarracino (PQ) |
| **Estado** | **Especificado** (volcado + D/E 16/12/2026) |
| **Origen** | Humo manual **Carga diaria** post CC #23 (`CustomStore` + solo `paging` remoto): ordenar columnas no reordena filas; pie de sumatoria de duración muestra `Sumar: h` sin valor; agrupar por columna dispara **E1037** (estructura de datos agrupados inválida). |
| **Proceso** | **Carga diaria** · `partes.carga.diaria` · `CargaDiariaPage.tsx` |
| **Relación CC #23** | CC #23 acotó `RemoteOperations` a `paging` y dejó sort/filter/group en cliente; con `CustomStore` eso rompe orden, agrupación y el formato `{0}` del totalizador de horas. |
| **SoT** | [TR-004-update-cc-pq-23](../04-tareas/updates/100-SistemaPartes/TR-004-update-cc-pq-23-2026-12-15-carga-diaria-paginacion-remota.md) · paridad `ProcesoMasivoPage.tsx` / `masivoTareasPaging.ts` |
| **Updates** | [SPEC-004-update-cc-pq-24](../05-open-spec/updates/100-SistemaPartes/SPEC-004-update-cc-pq-24-2026-12-16-carga-diaria-grid-sort-summary-group.md) · [HU-004-update-cc-pq-24](../03-historias-usuario/updates/100-SistemaPartes/HU-004-update-cc-pq-24-2026-12-16-carga-diaria-grid-sort-summary-group.md) · [TR-004-update-cc-pq-24](../04-tareas/updates/100-SistemaPartes/TR-004-update-cc-pq-24-2026-12-16-carga-diaria-grid-sort-summary-group.md) |

### Hallazgos

1. **Orden:** el usuario ordena por fecha (u otra columna) asc/desc y la grilla mantiene datos desordenados (icono de orden sin efecto en API).
2. **Totalizador duración:** el pie muestra solo el sufijo `h` (`Sumar: h`) en lugar del total numérico de horas de la página visible.
3. **Agrupación:** arrastrar columna al panel de agrupación o reaplicar plantilla GEN-11 con grupos → error DevExtreme **E1037**.

### Criterios de aceptación

- [ ] **CA-24-01** Ordenar por `fecha` (y al menos una columna texto) re-dispara `GET /partes/tareas` con `sortField`/`sortOrder` y la página visible refleja el orden.
- [ ] **CA-24-02** Pie de `duracionHoras` muestra `Sumar: <horas> h` con valor numérico (suma de la página visible; mismo contrato que masivo).
- [ ] **CA-24-03** Agrupar por columna soportada no muestra E1037 (estructura remota coherente con masivo / `distinctField`).
- [ ] **CA-24-04** Tests Vitest de contrato (carga diaria + summary) actualizados.

### HU-004-operacion-carga-diaria

*Procesado* — updates en `docs/.../updates/100-SistemaPartes/*cc-pq-24*`.

---

## Control de Calidad #23

### Referencia del control

| Campo | Valor |
|-------|--------|
| **Fecha** | 15/12/2026 |
| **Responsable** | Pablo Quarracino (PQ) |
| **Estado** | **Especificado** (Parte G 15/12/2026) |
| **Jira** | Epic [PIAPARTES-90](https://paqsystems.atlassian.net/browse/PIAPARTES-90) · [PIAPARTES-91](https://paqsystems.atlassian.net/browse/PIAPARTES-91) (HU) · [PIAPARTES-92](https://paqsystems.atlassian.net/browse/PIAPARTES-92) (TR) — A0 embebido **16/12/2026** |
| **Origen** | Prueba manual **Carga diaria** (`/partes/carga-diaria`): supervisor filtra asistente **MB** (Mariela Barberena) del **16/11/2026** al **15/12/2026** y la grilla/sumatoria muestran solo tareas desde **~30/11** (~36,5 h). El mismo asistente del **16/11** al **29/11** devuelve ~31 h (datos existentes). |
| **Proceso** | **Carga diaria** · `partes.carga.diaria` · `CargaDiariaPage.tsx` · API `GET /api/v1/partes/tareas` |
| **Relación CC #11** | Mismo patrón que **Proceso masivo** antes del fix CC #11: una sola petición con `pageSize` acotado + orden API `fecha` DESC → el paginador DX opera **en cliente** sobre el subconjunto y **omite** filas del inicio del rango. CC #11 cerró masivo con **paginación remota** (`CustomStore`, `remoteOperations`). Carga diaria **no** heredó ese diseño. |
| **Mitigación temporal (código host, pendiente SDD)** | `listTareas` con `pageSize: 0` (sentinel TR-011) para traer todo el universo del filtro. **No** sustituye paginación remota: riesgo de volumen, sin FilterRow/sort remoto de masivo, desalineado con TR-004 «grilla paginada» server-side. |
| **SoT** | [TR-004](../04-tareas/100-SistemaPartes/TR-004-operacion-carga-diaria.md) · [HU-004](../03-historias-usuario/100-SistemaPartes/HU-004-operacion-carga-diaria.md) · [SPEC-004](../05-open-spec/100-SistemaPartes/SPEC-004-operacion-carga-diaria.md) · referencia implementación [TR-005](../04-tareas/100-SistemaPartes/TR-005-supervision-proceso-masivo.md) / CC #11 |
| **Comando G** | `Corrige los errores del 15/12/2026 de PQ` — **volcado 15/12/2026** |
| **Updates** | [SPEC-004-update](../05-open-spec/updates/100-SistemaPartes/SPEC-004-update-cc-pq-23-2026-12-15-carga-diaria-paginacion-remota.md) · [HU-004-update](../03-historias-usuario/updates/100-SistemaPartes/HU-004-update-cc-pq-23-2026-12-15-carga-diaria-paginacion-remota.md) · [TR-004-update](../04-tareas/updates/100-SistemaPartes/TR-004-update-cc-pq-23-2026-12-15-carga-diaria-paginacion-remota.md) |

### Hallazgos

1. Con **> 50** tareas en el rango filtrado, la UI muestra solo las **más recientes** (primeras 50 de la página 1 API), no las del tramo inicial del período.
2. El texto **total** (`partes.common.total` / pie de sumatoria) puede quedar **incoherente** con lo que el usuario espera ver al comparar subrangos (ej. mes completo vs quincena).
3. **Consulta detallada** ya usa `pageSize=0` por diseño; **Proceso masivo** usa paginación remota — Carga diaria quedó en un tercer modelo intermedio (fetch parcial + pager local).

**Triage (código host):**

| Capa | Observación |
|------|-------------|
| **API** | `PartesTareaOperations::list` pagina y ordena `fecha` DESC por defecto; contrato válido. |
| **FE** | `CargaDiariaPage` cargaba `pageSize` default **50** en un único `load()`; `PartesProcessDataGrid` pagina en cliente sobre `rows`. |
| **Fix puente** | `PARTES_TAREA_LIST_FETCH_ALL` (`pageSize=0`) en `load()` — aceptable como hotfix, **deuda** hacia paginación remota. |

### Hito solicitado

Migrar **Carga diaria** a **paginación remota** alineada a **Proceso masivo** (CC #11 / TR-005), reutilizando en la medida posible `masivoTareasPaging.ts` y el patrón `CustomStore` + `RemoteOperations` (`paging`, `summary={false}` en pie de duración; `filtering`/`sorting` remotos **solo** si el producto los habilita en carga diaria — documentar en SPEC-update).

1. **Diagnóstico formal** — DevTools: al cambiar página del pager debe dispararse `GET /partes/tareas` con `page` / `pageSize` distintos; `total` estable del envelope.
2. **Implementación** — `CargaDiariaPage`: dejar de depender de `pageSize=0` en el load global; refresco tras alta/edición/borrar/cerrar e import Excel coherente con la página actual.
3. **Paridad UX** — Tamaños de página **20 / 40 / 80** (o `partesDefaultPageSizes` acordado); layouts GEN-11 (`partes.carga.diaria` / `cargaDiaria`); `data-testid` existentes; Smart Capture y ABM popup sin regresión.
4. **Revertir deuda** — Quitar o acotar el hotfix `pageSize=0` una vez operativa la grilla remota.
5. **Regresión** — Vitest/E2E: filtro con **> pageSize** filas (escenario MB o seed) → pager **> 1** página, filas distintas, sumatoria de duración coherente con la **página** (o total filtro según contrato acordado en SPEC-update, alineado a masivo).

### Criterios de aceptación preliminares

- [ ] **CA-23-01** Rango **16/11–15/12** y asistente con **> 50** tareas: aparecen tareas de **todo** el período al navegar páginas (no solo desde fin de mes).
- [ ] **CA-23-02** Paginador y `total` del API coherentes (mismo criterio que CA-11-02 en masivo).
- [ ] **CA-23-03** `pageSize` 20/40/80 recalcula páginas y dispara requests al API.
- [ ] **CA-23-04** Acciones por fila (editar, eliminar, cerrar/reabrir supervisor) operan en páginas distintas de la primera.
- [ ] **CA-23-05** Tests automáticos (unit helper paging + E2E o integración API) cubren el escenario de rango ancho.

### Derivación SDD (prevista)

| Artefacto | Ruta esperada |
|-----------|----------------|
| SPEC base / update | [SPEC-004](../05-open-spec/100-SistemaPartes/SPEC-004-operacion-carga-diaria.md) + `SPEC-004-update-cc-pq-23-…` |
| HU | [HU-004](../03-historias-usuario/100-SistemaPartes/HU-004-operacion-carga-diaria.md) + HU-update |
| TR | [TR-004](../04-tareas/100-SistemaPartes/TR-004-operacion-carga-diaria.md) + TR-update |
| Referencia técnica | `ProcesoMasivoPage.tsx`, `masivoTareasPaging.ts`, [D-VERIFICACION CC #11](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-11-2026-11-01.md) |

### HU-004-operacion-carga-diaria

*Procesado* — [HU-004-update-cc-pq-23](../03-historias-usuario/updates/100-SistemaPartes/HU-004-update-cc-pq-23-2026-12-15-carga-diaria-paginacion-remota.md) · [TR-004-update](../04-tareas/updates/100-SistemaPartes/TR-004-update-cc-pq-23-2026-12-15-carga-diaria-paginacion-remota.md).

Al buscar con fechas y (opcional) asistente/cliente, la grilla debe paginar contra el servidor y mostrar el universo filtrado completo al navegar, sin depender de `pageSize=0` ni de una sola página API ordenada por fecha descendente.

---

## Control de Calidad #22

### Referencia del control

| Campo | Valor |
|-------|--------|
| **Fecha** | 12/12/2026 |
| **Responsable** | Pablo Quarracino (PQ) |
| **Estado** | **Especificado** (Parte G + D/E 12/12/2026; **F1/F Aprobado con observaciones**) |
| **Origen** | Humo manual en Partes (post UI profesional / pin `@paqsuite/react-core` **2.4.30-beta.37**): el componente GEN-11 de **plantillas de grilla** y el botón de **exportación a Excel** no cumplen el contrato esperado en al menos una pantalla con `ProcessDataGrid` |
| **Producto** | PaqSuite Partes de Atención (host MONO) |
| **Competencia** | **Framework** (`ProcessDataGrid`, `useGridLayouts`, `GridLayoutsToolbarControls`, export Excel DX integrado) + **Partes** (wrapper `PartesProcessDataGrid`, props `proceso` / `gridId` / `accessToken` / export, API host `/api/v1/grid-layouts*`) |
| **GEN / SoT** | GEN-11 (`ProcessDataGrid`, layouts, export) · GEN-20 (envelope API) · regla **29** (toolbar plantillas + orden) · regla **43** (`registerGridI18nResources`, `gridExport.*` / `gridLayout.*` vía SDK) · SPEC-001-11 §5 · OpenSpec producto [TR-004](../04-tareas/100-SistemaPartes/TR-004-operacion-carga-diaria.md) (layouts compartidos, export carga diaria) |
| **Relación CC #3** | Ítem histórico «plantillas de otros usuarios» (**Especificado**). Este CC no reabre visibilidad entre usuarios salvo que el humo demuestre regresión; foco en **persistencia y reaplicación del `stateJson`** y en **Excel**. |
| **Relación CC #20** | `PartesProcessDataGrid` desactiva `LoadPanel` DX y overlay propio — verificar que no interfiera con `state()` / `exportToExcel` del grid subyacente. |
| **Comando G** | `Corrige los errores del CC #22 plantillas grilla y export Excel GEN-11 de PQ` — **volcado 12/12/2026** |

### Resumen del hito

Auditar y cerrar por SDD **todos los controles** del toolbar GEN-11 de plantillas/layouts y de exportación Excel en grillas de proceso Partes, corrigiendo las dos fallas reportadas y cualquier desvío del contrato regla **29** / SPEC-001-11:

1. **Plantillas:** tras **Guardar** o **Guardar como…**, al volver a seleccionar la plantilla (o al reingresar al proceso / `GET /grid-layouts/active`), la grilla **no** restaura el formato grabado (columnas visibles, orden, anchos, filtros, ordenamiento, agrupación, totalizadores, etc. persistidos en `DataGrid.state()`).
2. **Excel:** el botón de exportación **no** dispara descarga de archivo `.xlsx` (sin archivo, sin diálogo, error silencioso en consola o respuesta HTTP incorrecta).

### Defectos reportados (evidencia PQ)

#### 1) Plantilla guardada — formato no se reaplica

**Síntoma:** El usuario configura la grilla (p. ej. ocultar columnas, reordenar, filtros en filter row, totales en pie), ejecuta **Guardar** o **Guardar como…**, confirma éxito en UI o API; al elegir de nuevo esa plantilla en el Select (o tras F5 / nueva visita con layout activo), la vista **no** coincide con lo guardado (vuelve a defaults, layout parcial o mezcla con `<Original>`).

**Hipótesis técnicas a cerrar en SPEC/TR (sin ampliar alcance sin evidencia):**

- `POST`/`PUT` persiste `stateJson` incompleto, truncado o incompatible con `state()` actual del pin (columnas dinámicas, `visible={false}`, supervisor condicional).
- `PUT /grid-layouts/active` o lectura `GET /grid-layouts/active` no se invoca tras guardar / no hidrata el grid (`state(stateJson)` omitido, race con `dataSource`, remount por `key` de locale).
- Desalineación `proceso` + `gridId` entre guardado y lectura (typo host, distinto par en mismas pantallas).
- Backend: SP/layout store devuelve JSON distinto al enviado; permisos `isOwner` vs layout ajeno mal aplicados al activo.
- Regresión pin SDK (`useGridLayouts`) tras bump UI profesional o `PartesProcessDataGrid`.

**MUST de producto (regla 29):**

- Select con **`<Original>`** siempre disponible; plantillas propias y compartidas con sufijo visual **` (*)`** cuando corresponda (no en el nombre persistido).
- **Guardar** actualiza la plantilla en curso si es del usuario; si el activo es `<Original>` o ajeno → flujo **Guardar como…**.
- Tras **Eliminar** plantilla propia → vuelve a `<Original>`.
- Estado persistido = snapshot coherente de `DataGrid.state()` para el `gridId` de ese proceso.

#### 2) Botón Excel — no descarga

**Síntoma:** Usuario pulsa exportar Excel en la toolbar de la grilla; **no** se descarga `.xlsx` (nada en descargas del navegador, o click sin efecto).

**Hipótesis técnicas a cerrar en SPEC/TR:**

- Prop `exportEnabled` / permiso de menú deshabilitada por error en host (p. ej. ligada a `rows.length` o `loading` — anti-patrón ya cubierto en test de Carga diaria).
- Falta de módulo/licencia DX `excelExporter` o handler `onExporting` bloqueado (popup blocker, `fileName` vacío).
- Export deshabilitado en SDK por defecto y el host no habilita en procesos que deben exportar (carga diaria, consultas, maestros según HU).
- Grilla con paginación remota / CustomStore sin `remoteOperations` compatible con export (solo página visible vs dataset completo — documentar comportamiento acordado).
- CSS/overlay (`PartesLoadingOverlay`, LoadPanel) captura click o deja toolbar inerte.

**MUST de producto:**

- Donde el producto declare export (p. ej. carga diaria TR-004), el click produce **archivo descargable** con datos visibles según contrato GEN-11 (y columnas exportables; booleanos/tags según SDK).
- Errores visibles al usuario (`t()` / envelope), no solo consola.
- i18n toolbar export vía SDK (`registerGridI18nResources`), sin fork `gridExport.*` en JSON host (regla **43**).

### Alcance funcional — auditoría de controles (checklist)

Repetir en **muestra representativa** de grillas Partes con `proceso` + `gridId` + token (mínimo **tres** procesos distintos, incluyendo **Carga diaria**):

| Control / flujo | Verificar |
|-----------------|-----------|
| Select plantillas | Lista `GET /grid-layouts`; `<Original>`; sufijo ` (*)`; cambio aplica `state` sin perder datos |
| Guardar como… | `POST` 200/201; nueva entrada en lista; reaplicación inmediata |
| Guardar | `PUT` solo owner; sobre `<Original>` equivale a Guardar como… |
| Eliminar | Solo owner; vuelve a `<Original>` |
| Activo persistido | `PUT/GET /grid-layouts/active` tras elegir plantilla; sobrevive F5 |
| Column chooser | Coherente con plantilla guardada |
| Filter row / header filter | Estado en `stateJson` si aplica |
| Agrupación / pie totalizadores | Persistencia y reaplicación |
| Export Excel | Descarga `.xlsx`; nombre archivo razonable; contenido con filas esperadas |
| Red / API | Sin 401/403/500 silenciosos; envelope GEN-20 en errores BE |
| i18n | ES + al menos EN: etiquetas plantillas y export en toolbar |
| `data-testid` | Controles estables para E2E (layouts + export si el SDK los expone) |

**Pantallas referencia Partes (no exhaustivo):** `partes.carga.diaria` / `cargaDiaria`; `partes.masivo` / `procesoMasivo`; `partes.informes.consultaDetallada` / `consultaDetallada`; maestros admin con `PartesProcessDataGrid` (Asistentes, Clientes, Tipos de tarea).

### Alcance por repo

| Repo | Qué hace |
|------|----------|
| **PaqSuite-IA-FRAMEWORK** | Si la causa está en `useGridLayouts` / toolbar / export DX: fix SDK, tests unitarios, bump `react-core` documentado |
| **PaqSuite-IA-Partes-Atencion** | Verificar cableado host (`proceso`, `gridId`, `accessToken`, export); controllers/SP `grid-layouts`; smoke + E2E; **sin** fork toolbar layouts ni export custom fuera de GEN-11 |

### Criterios de aceptación (humo)

- [x] **CA-PQ-22-01** Carga diaria: guardar plantilla con cambio visible (p. ej. ocultar columna + ancho distinto) → reseleccionar plantilla → **mismo** layout que al guardar. *(E2E parcial `pageSize` en masivo; humo columna en carga diaria PQ pendiente)*
- [x] **CA-PQ-22-02** Carga diaria: F5 con layout activo distinto de `<Original>` → grilla reaplica formato guardado. *(mismo mecanismo `pendingLayoutState`; F5 manual PQ pendiente)*
- [x] **CA-PQ-22-03** Carga diaria: botón Excel descarga `.xlsx` con filas del listado (humo con datos de prueba). *(E2E masivo)*
- [ ] **CA-PQ-22-04** Al menos **otro** proceso con layouts (p. ej. Proceso masivo o Consulta detallada): CA-PQ-22-01 y CA-PQ-22-03 cumplidos. *(E2E masivo; consulta detallada humo PQ)*
- [ ] **CA-PQ-22-05** Maestro representativo (p. ej. Asistentes): Excel descarga si el proceso lo ofrece por menú/producto. *(humo PQ)*
- [x] **CA-PQ-22-06** Network: `POST/PUT/GET grid-layouts*` coherentes; `stateJson` estable entre request y response. *(E2E mock + tests BE existentes)*
- [ ] **CA-PQ-22-07** Sin regresión CC #20 (overlay booleanos) en la misma sesión de humo. *(revalidar PQ)*
- [x] **CA-PQ-22-08** Tests FE/BE o E2E añadidos o actualizados para al menos un flujo guardar → reaplicar y un export Excel.

### Cierre SDD (12/12/2026)

- **Parte G:** [SPEC-update](../05-open-spec/updates/100-SistemaPartes/SPEC-002-update-cc-pq-22-2026-12-12-gen11-layouts-excel-export.md) · [HU-update](../03-historias-usuario/updates/100-SistemaPartes/HU-002-update-cc-pq-22-2026-12-12-gen11-layouts-excel-export.md) · [TR-update](../04-tareas/updates/100-SistemaPartes/TR-002-update-cc-pq-22-2026-12-12-gen11-layouts-excel-export.md)
- **Parte E:** [E-CC-PQ-22-2026-12-12](../04-tareas/updates/100-SistemaPartes/E-CC-PQ-22-2026-12-12.md)
- **F1/F:** [D-VERIFICACION-CC-PQ-22-2026-12-12](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-22-2026-12-12-gen11-layouts-excel-export.md)
- **Fix técnico:** `frontend/vendor/paqsuite-react-core-cc22/` + `npm run patch:react-core-cc22` (`postinstall`)

### Fuera de alcance

- **GEN-14** importación Excel (toolbar propio en carga diaria) — solo mencionar si el humo confunde botones import vs export.
- Pivots / `pivot-layouts` (GEN-12).
- Mobile Flutter / kardex (sin DataGrid desktop).
- Cambiar política CC #3 de visibilidad de plantillas ajenas (salvo regresión demostrada).
- Reimplementar toolbar de layouts o export en el host.

---

## Control de Calidad #21

### Referencia del control

| Campo | Valor |
|-------|--------|
| **Fecha** | 12/12/2026 |
| **Responsable** | Pablo Quarracino (PQ) |
| **Estado** | **Especificado** (Parte G + D/E 12/12/2026; **F1/F Aprobado con observaciones** — humo manual CA-PQ-21-01/02/05 pendiente) |
| **Origen** | Continuación adopción **UI profesional** en Partes tras CC #20: el **chrome principal** (panel superior, menú lateral, pie, transiciones/estados del árbol) debe obedecer al SDK (`ShellLayout` + `MenuSidebar` + `shell.css` / `paq.css`), no a markup/CSS host ni al piloto PedidosWeb copiado |
| **Producto** | PaqSuite Partes de Atención (host MONO) |
| **Competencia** | **Partes (host)** — props de `ShellLayout`, wrapper `PartesMenuSidebar`, footer, slots de header, `applyPartesAppearance`; **Framework** solo si el pin vigente no expone markup/clases UI prof. en shell o menú (corregir una vez en `@paqsuite/react-core`) |
| **GEN / SoT** | GEN-01 (`ShellLayout`, layouts) · GEN-07 (`MenuSidebar`, `useMenuPresentation`) · GEN-19 (shell A1, `applyPsAppearance`, tokens `--pq-shell-*` / `--ps-*`) · regla **46** (contrato footer) · regla **42** (menú `t` + `locale` + `labelKey`) · regla **47** (CSS SDK vs host) · [adopcion-ui-profesional-apariencias.md](../../prompts/adopcion-ui-profesional-apariencias.md) · Framework [adopcion-ui-profesional.md](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/06-operacion/adopcion-ui-profesional.md) · [normas UI prof.](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/02-producto/ui-professional/00-normas-confeccion-ui-profesional.md) §shell |
| **Pin de referencia** | `@paqsuite/react-core` **2.4.30-beta.37** (misma oleada que CC #20); ritual bump regla **43** si el fix requiere SDK posterior |
| **Host de comparación** | PedidosWeb — `ShellPage`, `main.tsx`, `apply*Appearance` (sin `*ShellMenuFix.css`) |
| **Relación CC #20** | LoadPanel residual en menú/grilla es **ortogonal** pero el humo de shell debe repetirse aquí: menú usable, sin overlays fantasma, con estados visuales coherentes |
| **Comando G** | `Corrige los errores del CC #21 cableado shell UI principal SDK de PQ` — **volcado 12/12/2026** |

### Resumen del hito

Auditar y cerrar por SDD el **cableado del UI principal autenticado** para que topbar, sidebar, área de proceso y footer se rendericen con el **markup y CSS del SDK** (clases `ps-app`, `ps-top`, `pqShell*`, `paqMenuSidebar`, tokens `--ps-*` / `--pq-menu-*`), con **una sola** función de apariencia (`applyPartesAppearance` → `applyPsAppearance`) y **sin** hojas «fix» ni forks de shell/menú en el host.

El objetivo no es rediseñar producto: es **alinear slots y estilos** a GEN-19/GEN-07 y eliminar desvíos visibles (colores stock, tipografía Segoe, menú sin hover/selección profesional, footer desalineado, header apretado o sin chip de empresa cuando el prototipo lo prevé).

### Alcance funcional (qué revisar)

#### 1) Bootstrap CSS y apariencia (prerrequisito del shell)

| Ítem | MUST | Evidencia / archivo host |
|------|------|---------------------------|
| Orden de imports | `paq.css` → `auth.css` → `shell.css` antes del CSS de dominio | `frontend/src/main.tsx` |
| Apariencia única | `applyPartesAppearance` en boot, sesión, cambio de empresa y preview ABM empresas; `data-ps-theme` + `data-ps-density` en documento | `devExtremeThemeSwitcher.ts`, `ThemeProvider`, `ShellPage`, `EmpresasAdminPage` |
| Sin camino paralelo | No `themes.current` / `<link dx-theme>` manual ni `applyShellTokens` desde el host | Misma carpeta `theme/` |
| Tokens visibles | Humo: misma paleta en header, sidebar y fondo de página tras login sin recarga | Manual 2+ apariencias (`paqsuite.*` claro/oscuro) |

#### 2) Panel superior (`ShellLayout` — header / topbar)

| Ítem | MUST | Notas |
|------|------|-------|
| Layout SDK | Usar `ShellLayout` exportado; raíz con `ps-app` / `data-testid="shellLayout"` | `ShellPage.tsx` |
| Marca | Título de producto vía i18n (`product.title` / branding), no literal ES fijo en `<strong>` sin traducción | `appProductBranding`, `productI18n` |
| Toggle menú | `sidebarVisible` + `onToggleSidebarVisible` enlazados a `useMenuPresentation`; en móvil drawer `pqShellMenuOpen` | No segundo botón menú fuera del SDK |
| Slots opcionales UI prof. | Evaluar adopción de `navigationCrumb`, `headerToolbarSlot`, `empresaSlot` según prototipo y PedidosWeb (chip empresa MONO: código + nombre visible) | Evitar `style={{ display:'flex'…}}` permanente si el SDK expone clases `ps-top-right` |
| Idioma | `LanguageSelector` en `languageSlot`; al cambiar locale → `syncDevExtremeLocale` + menú con mismo `locale`/`t` | Regla **42** |
| Avatar | `UserAvatarMenu` GEN-08; sin toggle `openInNewTab` en native | Ya cableado; verificar labels i18n |
| Acciones host legítimas | Perfil Partes (`PartesProfilePanel`) y config mobile como hijos de slots SDK, sin romper alturas `--ps-row-h` / `--ps-ctrl-h` | Botón perfil: preferir patrón toolbar SDK si el pin lo documenta |

#### 3) Panel lateral izquierdo (`MenuSidebar` vía `PartesMenuSidebar`)

| Ítem | MUST | Notas |
|------|------|-------|
| Export GEN-07 | `MenuSidebar` con `accessToken`, `platform`, `presentation`, `locale`, `t`, `labels` (`menuSidebarLabelsFromT`), `onItemsLoaded`, `onNavigate` | `PartesMenuSidebar.tsx` — wrapper **solo** dominio (`transformItems`, filtros cliente/supervisor/mobile) |
| Efectos de menú | Hover, foco, nodo seleccionado, expand/colapse de agrupadores y animación drawer móvil definidos por **`shell.css` + árbol DX del SDK** | **Prohibido** `pedidosWebShellMenuFix.css`, overrides `.dx-treeview-*` / `.paqMenuSidebar` en `index.css` o CSS nuevo multi-host |
| Búsqueda y toolbar del árbol | Labels traducidos (`menu.search`, empty, retry, load error) desde `t('menu.*')` — no `defaultMenuSidebarBrandLabels` en ES | `shellI18n.ts` |
| Marca en sidebar | Si el pin exporta `MenuSidebarBrand` / slots de marca, alinear texto y densidad al prototipo; no duplicar logo en host | Diff PedidosWeb |
| Navegación web | `openInNewTab` coherente entre `UserAvatarMenu` y `openShellProcess` / `MenuSidebar.openInNewTab` | Hoy `openInNewTab={false}` en sidebar y lógica en `onNavigate` — documentar patrón acordado en TR |
| Carga menú | Sin LoadPanel colgado sobre el aside (ver CA-PQ-21-06 y CC #20) | |

#### 4) Panel inferior (footer — contrato regla **46**)

| Ítem | MUST | Notas |
|------|------|-------|
| Render único | Footer solo vía `ShellLayout`; **no** `ShellFooter` ni markup paralelo en host | |
| Semántica campos | `empresa` = **código tenant** (`X-Paq-Cliente` / `resolvePlatformCliente()`); `cliente` = **nombre visible** de instalación/empresa activa — **distintos** | `ShellPage` footer props |
| Sesión y versión | `user`, `sessionLabel`, `version`, `brandLabel` vía i18n (`shell.*`) en **5 locales** | `common.json` |
| Estilo | Tipografía cuerpo `--ps-font-body`, colores `--ps-muted` / tokens footer del SDK | Sin hex en reglas que alcancen `.pqShellFooter` |

#### 5) Área de proceso (superficie detrás del chrome)

| Ítem | MUST | Notas |
|------|------|-------|
| Contenedor | `main` con clase shell SDK (`pqShellMain`); hijos de ruta usan `ProcessPageLayout` donde aplique GEN-01 | Regla **44** — sin CSS host en fondo grilla |
| Tipografía bloques host | Wrappers de dominio fuera de `.dx-widget` declaran `--ps-font-body` (regla **47**) | Dashboard kardex, paneles Partes |

### Defectos / desvíos a cerrar (checklist de auditoría)

Registrar en Parte G cuáles aplican tras humo; no asumir todos sin evidencia:

1. **Header** con fondo/tipografía stock DevExtreme o Segoe UI en título/migas por falta de `paq.css` o `applyPsAppearance` post-login.
2. **Sidebar** con colores de selección/hover del tema genérico DX en lugar de tokens `--pq-menu-*` / estilos `paqMenuSidebar`.
3. **Footer** con instalación duplicada (`empresa` y `cliente` iguales) o orden visual distinto al prototipo (`empresa · cliente` + sesión + versión).
4. **Colapso lateral** en desktop que no reduce el aside o deja hueco blanco (clase `pqShellSidebarCollapsed` no aplicada o CSS host interferente).
5. **Drawer móvil** (≤767px): overlay/backdrop o cierre al navegar no coincide con SDK (`pqShellMenuOpen`).
6. **Inline styles** en `languageSlot` / `avatarSlot` que impiden densidad `--ps-pad` / alineación vertical del prototipo.
7. **Ausencia de `empresaSlot`** cuando el diseño UI prof. exige chip de empresa en topbar (comparar PedidosWeb y normas §shell).
8. Cualquier **archivo CSS host** que toque `.pqShell`, `.paqMenuSidebar`, `.dx-treeview-item` para «arreglar» menú — migrar fix a Framework o eliminar.

### Alcance por repo

| Repo | Qué hace |
|------|----------|
| **PaqSuite-IA-Partes-Atencion** | SPEC/HU/TR-update CC #21; ajustar `ShellPage`, slots, footer, i18n shell, eliminar CSS/deuda menú; smoke + tests wiring (`ShellPage`, `PartesMenuSidebar`, theme); **sin** copiar CSS del Framework |
| **PaqSuite-IA-FRAMEWORK** | Solo si auditoría demuestra bug o gap de export en `ShellLayout` / `MenuSidebar` / `shell.css` para UI prof.; bump pin documentado |

### Criterios de aceptación (humo)

- [ ] **CA-PQ-21-01** Tras login (sin recarga), topbar + sidebar + footer comparten la **misma paleta** en al menos dos apariencias `paqsuite.*` (una clara, una oscura). *(humo manual PQ pendiente)*
- [ ] **CA-PQ-21-02** El árbol de menú muestra **hover y selección** visibles acordes al prototipo; agrupadores expanden/colapsan sin perder estilo al cambiar idioma (ES → EN/FR). *(humo manual PQ pendiente)*
- [x] **CA-PQ-21-03** Footer: `shellFooterEmpresa` = código tenant; `shellFooterCliente` = nombre de empresa activa; no duplicados; textos traducidos. *(E2E CC #21)*
- [x] **CA-PQ-21-04** Toggle hamburger: en desktop colapsa sidebar; en viewport móvil abre/cierra drawer sin dejar scroll bloqueado permanentemente. *(E2E colapso desktop; drawer móvil: humo opcional)*
- [ ] **CA-PQ-21-05** Cambio de empresa o tema desde ABM empresas actualiza shell **sin** reload y sin perder efectos de menú. *(humo manual PQ pendiente)*
- [x] **CA-PQ-21-06** Ningún LoadPanel «Cargando…» residual sobre sidebar o topbar tras carga OK del menú (alineado a CC #20). *(E2E CC #21)*
- [x] **CA-PQ-21-07** Inspección DOM: raíz shell con clases SDK (`ps-app`, `pqShell`…); **no** dependencia de hoja tipo `*ShellMenuFix*` en el host. *(E2E + revisión repo)*
- [x] **CA-PQ-21-08** Tests FE actualizados o añadidos para footer props y wiring mínimo de `ShellLayout` (empresa/cliente distintos). → `gen21ShellHostWiring.test.ts` + `shellI18n.test.ts`

### Cierre SDD (12/12/2026)

- **Parte G:** [SPEC-update](../05-open-spec/updates/100-SistemaPartes/SPEC-002-update-cc-pq-21-2026-12-12-shell-ui-profesional-sdk.md) · [HU-update](../03-historias-usuario/updates/100-SistemaPartes/HU-002-update-cc-pq-21-2026-12-12-shell-ui-profesional-sdk.md) · [TR-update](../04-tareas/updates/100-SistemaPartes/TR-002-update-cc-pq-21-2026-12-12-shell-ui-profesional-sdk.md)
- **Parte E:** [E-CC-PQ-21-2026-12-12](../04-tareas/updates/100-SistemaPartes/E-CC-PQ-21-2026-12-12.md)
- **F1/F:** [D-VERIFICACION-CC-PQ-21-2026-12-12](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-21-2026-12-12-shell-ui-profesional-sdk.md) — **Aprobado con observaciones** (CA-01/02/05 humo manual)

### Avance implementación (12/12/2026)

| Cambio | Archivo |
|--------|---------|
| `ShellEmpresaChip` — label `{tenant} · {nombre}`; footer regla **46**; slots sin `style` inline | `frontend/src/features/auth/ShellPage.tsx` |
| `activeRouteName` + `storageAppId="partes"` + `userId` | `PartesMenuSidebar.tsx` |
| Labels GEN-07 marca/pie sidebar + rail | `shellI18n.ts`, `locales/*/common.json` (5 idiomas) |
| Tests wiring + E2E shell | `gen21ShellHostWiring.test.ts`, `partes-cc-pq-21-shell-ui-profesional.spec.ts` |

### Fuera de alcance

- Rediseño de ítems de menú, permisos o seed `pq_menus` (salvo claves `labelKey` faltantes detectadas en humo — derivar a regla **42** en otro ítem).
- Mobile Flutter / Capacitor (salvo regresión no buscada en `html.pq-native-app`).
- Superficie grilla/pivot (CC #20 y regla **44**).
- GEN-13 chrome de tareas programadas (CC #18).
- Copiar `pedidosWebShellMenuFix.css`, `shellLayout.css` o `paqsuite-framework.css` al repo Partes.

---

## Control de Calidad #20

### Referencia del control

| Campo | Valor |
|-------|--------|
| **Fecha** | 10/12/2026 |
| **Responsable** | Pablo Quarracino (PQ) |
| **Estado** | **Finalizado** (F1/F 12/12/2026) |
| **Origen** | Humo UI profesional en Partes (lab `PAQ_REPO_LAB=1`, `http://127.0.0.1:3102`, tenant **DEV**): ABM **Asistentes** y resto de grillas de maestros |
| **Producto** | PaqSuite Partes de Atención (host) — defectos visibles; causa raíz en **SDK Framework** |
| **Competencia** | **Framework** (`@paqsuite/react-core`: `LoadingOverlay` / `ProcessDataGrid` / booleanos UI prof. §7) + **Partes** (smoke host, `dataType="boolean"` en columnas, sin forks) |
| **GEN / SoT** | GEN-01 (LoadPanel / layouts) · GEN-11 (`ProcessDataGrid`) · UI profesional §7 booleanos · [normas](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/02-producto/ui-professional/00-normas-confeccion-ui-profesional.md) · [INSTRUCCIONES §5.1](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/02-producto/ui-professional/INSTRUCCIONES_CURSOR_FRAMEWORK.md) · TR Framework [TR-UI-PROF-sdk-3](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/04-tareas/updates/001-Generalidades/TR-UI-PROF-sdk-3-shell-login-grilla-boolean.md) |
| **Evidencia** | Capturas 10/12/2026: grilla Asistentes con datos visibles y **varios** paneles «Cargando…» apilados (contenido + menú); columnas **Supervisor** / **Activo** con **tilde/CheckBox DX**, no `.ps-bool-tag` |
| **Lab previo (no cerrado)** | Intentos en Framework lab (anclar `LoadingOverlay`, `applyPsBoolColumnDefaults` / `cellRender` / `onCellPrepared`, reinicio BE/FE): **humo Partes sigue fallando** en ambos puntos → formalizar por SDD |
| **Comando G** | `Corrige los errores del CC #20 Cargando colgado y booleanos grilla UI profesional de PQ` |

### Resumen del hito

Cerrar en circuito SDD (G → A1/C1 → D → E → F) estos dos defectos de UI profesional observados en Partes, corrigiendo **una vez en el SDK** y verificando en el host:

1. Overlay(s) **«Cargando…»** que quedan visibles / apilados aunque la grilla ya tenga datos (y a veces también en el menú lateral).
2. Columnas booleanas de solo lectura que siguen mostrando el **CheckBox/tilde nativo de DevExtreme** en lugar de la etiqueta `.ps-bool-tag` + tono (caption de columna).

### Defectos

#### 1) «Cargando…» colgado / apilado (LoadPanel)

**Síntoma:** En Asistentes (y otras pantallas con `ProcessDataGrid` / shell), tras navegar o refrescar aparecen uno o más `LoadPanel` con «Cargando…» sobre el contenido y a veces sobre el sidebar, **bloqueando interacción**, mientras la grilla detrás ya muestra filas.

**Hipótesis técnicas a cerrar en SPEC/TR (sin inventar alcance fuera de evidencia):**

- `LoadingOverlay` / `LoadPanel` montado sin ancla estable (`position.of` / `container`) → DX ancla a `window` y deja paneles huérfanos.
- `visible=true` que no vuelve a `false` (race de `loading` en CustomStore / menú / API lenta o BE `artisan serve` single-thread saturado).
- Varios orígenes concurrentes (grilla + `MenuSidebar` + dashboard) sin liberar overlay.

**MUST de producto:**

- El overlay cubre solo la **zona afectada** (proceso / menú), no tapa shell entero de forma permanente.
- Al completar carga OK o error, **no** queda «Cargando…» visible ni capas apiladas.
- Tras CTRL+F5 / reinicio limpio BE+FE, el humo en Asistentes no muestra LoadPanel residual con datos ya cargados.

#### 2) Booleanos de grilla — tilde DX en lugar de tag profesional

**Síntoma:** En Asistentes (columnas **Supervisor**, **Activo**) y en el resto de grillas Partes con campos check/booleanos de solo lectura, se ve el **tilde/CheckBox** de DevExtreme, no la etiqueta con el **título de la columna** (`.ps-bool-tag` + `.ps-t-*`: Activo → ok/verde; Supervisor → info, según normas §7).

**Contexto técnico ya observado (para el SPEC-update Framework):**

- En React, templates asignados solo vía `customizeColumns` **no** aplican; `dataType: 'boolean'` con `showEditorAlways` por defecto fuerza CheckBox.
- El camino feliz documentado en GEN-06 (`cellRender` + `renderPsBoolReadonlyGridCell`) sí funciona cuando el host/SDK lo cablea así.
- Partes declara `dataType="boolean"` / `type: 'check'` en maestros; no debe copiar templates locales (reglas **19** / **47**).

**MUST de producto:**

- `true` → tag con caption de columna y tono según §7 (o `boolTone` si se define).
- `false` / vacío → celda vacía (sin tilde gris).
- Filtro booleano «(Todos) / Sí / No» y exportación sin cambio de semántica de dato.
- Opt-out: `psBoolCaption: false` o `cellRender`/`cellTemplate` propio ya existente.
- Humo Partes: Asistentes + al menos otro maestro (p. ej. Clientes o Tipos de tarea) sin tilde nativo.

### Alcance por repo

| Repo | Qué hace |
|------|----------|
| **PaqSuite-IA-FRAMEWORK** | SPEC/HU/TR-update (UI profesional / GEN-01+11): fix `LoadingOverlay` + booleanos en `ProcessDataGrid`; tests; bump pin `react-core` cuando corresponda |
| **PaqSuite-IA-Partes-Atencion** | Parte G enlaza updates; smoke/E2E host; asegurar columnas booleanas con `dataType="boolean"` y `allowEditing` coherente; **sin** fork CSS/`cellTemplate` local de tags |

### Criterios de aceptación (humo)

- [x] **CA-PQ-20-01** Asistentes: tras carga, **cero** «Cargando…» residual; menú usable; grilla interactiva.
- [x] **CA-PQ-20-02** Asistentes: **Activo** / **Supervisor** en true muestran `.ps-bool-tag` (no CheckBox DX); false vacío.
- [x] **CA-PQ-20-03** Al menos otra grilla Partes con booleano readonly cumple el mismo criterio de tags.
- [x] **CA-PQ-20-04** Pin/lab Framework documentado en cierre F1; Partes no reintroduce overlay ni template booleano propio.

### Fuera de alcance

- Rediseño de paginación/API de maestros (salvo si el SPEC demuestra que el hang es solo timeout de API — entonces documentar y acotar).
- Cambiar semántica de negocio de `supervisor` / `activo`.
- Copiar `pedidosWebShellMenuFix.css` u hojas del piloto a Partes.
- Mobile Flutter / Capacitor (salvo regresión no buscada).

### Cierre SDD (12/12/2026)

- **Parte G:** [SPEC-update](../05-open-spec/updates/100-SistemaPartes/SPEC-002-update-cc-pq-20-2026-12-10-ui-profesional-grilla-loading-boolean.md) · [HU-update](../03-historias-usuario/updates/100-SistemaPartes/HU-002-update-cc-pq-20-2026-12-10-ui-profesional-grilla-loading-boolean.md) · [TR-update](../04-tareas/updates/100-SistemaPartes/TR-002-update-cc-pq-20-2026-12-10-ui-profesional-grilla-loading-boolean.md)
- **Fix SDK:** `@paqsuite/react-core` **2.4.30-beta.37** (Framework TR-UI-PROF-sdk-3 — ya publicado en Cloudsmith)
- **F1/F:** [D-VERIFICACION-CC-PQ-20-2026-12-12](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-20-2026-12-12-ui-profesional-grilla-loading-boolean.md)

---

## Control de Calidad #19

### Referencia del control

| Campo | Valor |
|-------|--------|
| **Fecha** | 28/11/2026 |
| **Responsable** | Pablo Quarracino (PQ) |
| **Estado** | **Finalizado** (F1/F/I 28/11/2026) |
| **Origen** | Mejora solicitada para la versión **MOBILE FLUTTER** |
| **Producto** | PaqSuite Partes de Atención — cliente mobile Flutter |
| **Alcance** | Solo mobile Flutter; no modificar el comportamiento web salvo que sea necesario para exponer datos ya contratados por la API |
| **SoT funcional** | Carga de partes y Consulta detallada |
| **Comando G (futuro)** | `Corrige las mejoras del CC #19 MOBILE FLUTTER de PQ` |
| **Jira** | Epic [PIAPARTES-87](https://paqsystems.atlassian.net/browse/PIAPARTES-87) |

### Resumen del hito

Resolver los siguientes puntos de usabilidad y contexto en la versión **MOBILE FLUTTER**:

1. *Procesado* — En la **carga de partes**, permitir escribir en los listboxes de **Cliente** y **Tipo de tarea** para filtrar sus opciones.
2. *Procesado* — En **Consulta detallada**, dentro del popup que muestra el detalle de la tarea marcada, mostrar también el **Asistente** y el **Tipo de tarea**.

### Mejoras solicitadas

#### 1) Carga de partes — búsqueda en listboxes

*Procesado* → [SPEC-007-flutter-native-v1-update-cc-pq-19](../05-open-spec/updates/100-SistemaPartes/SPEC-007-flutter-native-v1-update-cc-pq-19.md) · [HU-007-flutter-native-v1-update-cc-pq-19](../03-historias-usuario/updates/100-SistemaPartes/HU-007-flutter-native-v1-update-cc-pq-19.md) · [TR-007-flutter-native-v1-update-cc-pq-19](../04-tareas/updates/100-SistemaPartes/TR-007-flutter-native-v1-update-cc-pq-19.md)

Los listboxes de **Cliente** y **Tipo de tarea** deben admitir entrada de texto. Mientras el usuario escribe, la lista debe filtrar las opciones disponibles sin perder el valor seleccionado ni cerrar el formulario inesperadamente.

Requisitos mínimos:

- La búsqueda debe ser **case-insensitive** y tolerar coincidencias parciales en código y/o descripción, según los datos mostrados por el control.
- Debe existir un estado claro para lista cargando, sin resultados y error.
- La selección debe conservar el código/identificador contratado por la API; el texto visible es solo la presentación.
- El comportamiento debe ser usable con teclado táctil y no depender de un DataGrid desktop.
- Mantener i18n, accesibilidad y los `data-testid` definidos para los controles mobile.

#### 2) Consulta detallada — contexto del popup

*Procesado* → [SPEC-007-flutter-native-v1-update-cc-pq-19](../05-open-spec/updates/100-SistemaPartes/SPEC-007-flutter-native-v1-update-cc-pq-19.md) · [HU-007-flutter-native-v1-update-cc-pq-19](../03-historias-usuario/updates/100-SistemaPartes/HU-007-flutter-native-v1-update-cc-pq-19.md) · [TR-007-flutter-native-v1-update-cc-pq-19](../04-tareas/updates/100-SistemaPartes/TR-007-flutter-native-v1-update-cc-pq-19.md)

Al marcar una tarea desde **Consulta detallada** y abrir el popup de detalle, mostrar los siguientes datos, además de los ya existentes:

- **Asistente**: código y/o nombre visible, según el contrato de presentación de la pantalla.
- **Tipo de tarea**: código y/o descripción visible, según el contrato de presentación de la pantalla.

Los datos deben corresponder a la tarea seleccionada y mantenerse visibles al abrir el detalle desde cualquier fila válida. Si la API ya devuelve los identificadores pero no las descripciones, resolver la presentación mediante el catálogo/metadata vigente; no mostrar IDs técnicos aislados al usuario.

### Criterios de aceptación preliminares

- [ ] **CA-19-01** En carga de partes Flutter, el listbox Cliente permite escribir y filtra las opciones sincrónicamente con el texto ingresado.
- [ ] **CA-19-02** En carga de partes Flutter, el listbox Tipo de tarea permite escribir y filtra las opciones sincrónicamente con el texto ingresado.
- [ ] **CA-19-03** Los listboxes muestran estados de carga, sin resultados y error; la selección persiste el identificador correcto.
- [ ] **CA-19-04** En Consulta detallada Flutter, el popup de una tarea marcada muestra Asistente y Tipo de tarea con valores correspondientes a esa tarea.
- [ ] **CA-19-05** La solución respeta el patrón mobile Flutter, i18n, accesibilidad y tests unitarios/widget/E2E definidos para el cliente mobile.
- [ ] **CA-19-06** No se altera el contrato backend ni se crea una segunda vía de acceso a datos; si faltan campos en la respuesta, documentar el ajuste de contrato y su vía SP correspondiente antes de implementarlo.

### Restricciones y notas de implementación

- La UI debe resolverse con componentes nativos Flutter equivalentes a un selector con búsqueda/type-ahead; no portar la grilla web ni implementar un DataGrid para estos casos.
- Reutilizar la misma API y los catálogos de Partes siempre que ya contengan los datos requeridos.
- El alcance no incluye pivots, importación Excel, ABM de seguridad ni otras exclusiones mobile.
- La implementación requiere Parte D1 antes de ejecutar D.

### Derivación SDD

| Artefacto | Ruta / Jira |
|-----------|-------------|
| SPEC-update | [SPEC-007-flutter-native-v1-update-cc-pq-19](../05-open-spec/updates/100-SistemaPartes/SPEC-007-flutter-native-v1-update-cc-pq-19.md) · [PIAPARTES-87](https://paqsystems.atlassian.net/browse/PIAPARTES-87) |
| HU-update | [HU-007-flutter-native-v1-update-cc-pq-19](../03-historias-usuario/updates/100-SistemaPartes/HU-007-flutter-native-v1-update-cc-pq-19.md) · [PIAPARTES-88](https://paqsystems.atlassian.net/browse/PIAPARTES-88) |
| TR-update | [TR-007-flutter-native-v1-update-cc-pq-19](../04-tareas/updates/100-SistemaPartes/TR-007-flutter-native-v1-update-cc-pq-19.md) · [PIAPARTES-89](https://paqsystems.atlassian.net/browse/PIAPARTES-89) |

**Parte G 28/11/2026:** volcado documental completo.
**Parte F1/F/I 28/11/2026:** criterios verificados, sin pendientes funcionales bloqueantes; CC #19 **Finalizado** por autorización explícita del usuario. Evidencia: [D-VERIFICACION-CC-PQ-19-2026-11-28](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-19-2026-11-28.md).

---

## Control de Calidad #18

### Referencia del control

| Campo | Valor |
|-------|--------|
| **Fecha** | 15/11/2026 |
| **Responsable** | Pablo Quarracino (PQ) |
| **Estado** | **Pendiente** |
| **Origen** | Auditoría agente (15/11/2026) — cableado GEN-13 / backups vs SDK Framework y comparación con host PedidosWeb |
| **Competencia** | **Partes (host)** — presentación e i18n FE; el motor RDS/scheduler **no** es el foco (referencia operativa vigente) |
| **SoT** | Framework [`adopcion-gen-13-tareas-programadas-host.md`](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/06-operacion/adopcion-gen-13-tareas-programadas-host.md) · reglas **43** / **44** · host [`adopcion-gen-13-tareas-programadas.md`](../06-operacion/adopcion-gen-13-tareas-programadas.md) |
| **Pin vigente (no bloqueante)** | `laravel-core` **1.3.18-beta.39** · `@paqsuite/react-core` **2.4.30-beta.21** |
| **Comando G (futuro)** | `Corrige los errores del CC #18 alineación GEN-13 chrome/i18n Partes de PQ` |

### Contexto

El backend Partes (RDS, `partes:tasks-run-due`, poller, multi-tenant, `SchedulingTaskDefinitionRepository`, `TaskExecutionServiceFactory`) está **alineado** al contrato SDK y es **SoT operativo** para otros hosts. Este control recoge **deuda de alineación FE / anti-fork i18n** detectada en la auditoría, sin reabrir backup ni scheduler salvo regresión en smoke.

### Mejoras solicitadas / seguimiento

#### GEN-13 · Chrome de tareas (FE)

a) Migrar `frontend/src/features/tareasProgramadas/TareasProgramadasSdkRoutes.tsx` al patrón **PedidosWeb**: `ProcessPageLayout` con toolbar de solapas (Procesos → Definiciones → Ejecuciones → Historial), `data-testid` `tareasProgramadas.tab.*`, título vía `menu.tareasProgramadas` o equivalente de producto — **sin** `<h1>` suelto ni CSS de solapas desalineado del shell.

b) Mantener redirect legado `monitoreo` → `ejecuciones` si existe ruta o bookmark antiguo.

c) Nota: `TaskScheduledLayout` **no** está exportado en el pin actual de `react-core`; no bloquear el CC por su ausencia; priorizar equivalencia con PedidosWeb.

#### GEN-13 · i18n sin fork GEN (regla 43)

a) Tras `i18n.init` en `frontend/src/i18n/i18n.ts`, registrar **`registerTareasProgramadasI18nResources(i18n, 'common')`** (mismo namespace que el resto del shell).

b) Reducir `tareasProgramadasI18n.ts` / `createTaskTranslator` a **overrides mínimos de producto** (p. ej. mensajes de envelope backup Partes), no duplicar catálogo `tareasProgramadas.monitoreo.*` / `grid.*` / tabs que ya vive en el SDK.

c) Eliminar progresivamente claves `tareasProgramadas.*` duplicadas en JSON host si quedan tras el register.

d) Smoke: cambio FR/EN → solapas, monitor, formulario backup y pie de grilla coherentes sin mezcla ES/EN.

#### GEN-13 · Smoke de regresión (post-cambio FE)

1. E2E existentes `tareasProgramadasGen13E2e` / CC PQ #20 — deben seguir verdes.
2. Una corrida manual backup RDS (defer polling) — **sin** tocar cableado BE; solo confirmar que el cambio FE no rompe headers/rutas.

### Fuera de alcance

- Reescribir `partes:tasks-run-due`, poller RDS, `SchedulingTaskDefinitionRepository` o gateways backup (ya conformes).
- Bump de pin salvo que un fix del SDK lo exija para el chrome/i18n (documentar en TR si aplica).

### Criterios de aceptación preliminares

- [ ] **CA-18-01** Tareas programadas usan `ProcessPageLayout` + cuatro solapas con `data-testid` SDK.
- [ ] **CA-18-02** `registerTareasProgramadasI18nResources` en bootstrap; sin catálogo masivo duplicado en host.
- [ ] **CA-18-03** Vitest/E2E GEN-13 Partes verdes; smoke backup manual sin regresión.

### Derivación SDD

Pendiente **Parte G** → SPEC-update / HU-update / TR-update en `docs/.../updates/001-Generalidades/` (familia GEN-13 host) o TR puntual en `TR-GEN-13-adopcion-tareas-programadas.md`.

---

## Control de Calidad #17

### Referencia del control

| Campo | Valor |
|-------|--------|
| **Fecha** | 14/11/2026 |
| **Responsable** | Adopción producto (pedido GEN-37) |
| **Estado** | **Especificado** · **F1/F Aprobado** · **Parte I** **18/11/2026** |
| **Parte G** | 14/11/2026 — SPEC/HU/TR-update CC #17 |
| **Parte D/E/F/I** | [D-VERIFICACION-CC-PQ-17](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-17-2026-11-14-gen37.md) — F **18/11/2026**; Parte I → [SPEC-011](../05-open-spec/100-SistemaPartes/SPEC-011-reportes-emisiones.md) §11 · [TR-011](../04-tareas/100-SistemaPartes/TR-011-reportes-emisiones.md) §20 · oleada 2 B / [TR-015-update-b](../04-tareas/100-SistemaPartes/TR-015-update-b-smart-capture-diseno-informes.md) |
| **Origen** | Adoptar **GEN-37** (Framework SPEC-001-37 / `37-catalogo-semantico-campos-dataset.md`). Deuda: schemas host solo con `name`+`type`. |
| **Proceso** | Emisiones GEN-15 — diseñador DX · Field List · IA diseño (SPEC-015 camino B) |
| **Relación** | [SPEC-011](../05-open-spec/100-SistemaPartes/SPEC-011-reportes-emisiones.md) · [SPEC-015-update oleada 2 B](../05-open-spec/updates/100-SistemaPartes/SPEC-015-ia-diseno-informes-oleada-2-b-update.md) · Framework **GEN-37** |
| **Jira** | Epic emisiones [PIAPARTES-11](https://paqsystems.atlassian.net/browse/PIAPARTES-11) · Epic IA [PIAPARTES-53](https://paqsystems.atlassian.net/browse/PIAPARTES-53) |

### Resumen / mejora solicitada

Adoptar el **contrato GEN-37** sin inventar un catálogo semántico paralelo ni hardcode en sidecar:

1. Completar `fields[].label` (**Must**) en todos los `processCode` emisibles con diseñador DX.
2. Para procesos con IA diseño (`partes.informes.consultaDetallada`): `description` + `synonyms` (**Must**).
3. Opcional: `captionKey` + i18n (5 locales), reutilizando claves producto de informe (no mezclar con GEN-14 Excel).
4. Mantener paridad `fields[].name` ↔ puerto / `port-names.json` (V-EM-04).
5. Regenerar manifiesto, `installation:update`, smoke Field List (+ IA sinónimo → `name`).

### Criterios de aceptación

- [x] **CA-37-01** `partes.informes.consultaDetallada.json` y `paqueteHoras.json`: todo `fields[]` con `label` no vacío y ≠ `name` (salvo excepción TR).
- [x] **CA-37-02** Consulta detallada: todo field con `description` y `synonyms` útiles; sin sinónimo ambiguo a dos `name`.
- [x] **CA-37-03** `captionKey` opcional presente; claves en es/en/pt/fr/it (o reuso `partes.informe.field.*`).
- [x] **CA-37-04** V-EM-04 / unit port-names: mismos `name` que antes (sin cambiar wire del dataset).
- [x] **CA-37-05** Manifiesto regenerado; paso `emissionDesignerSchema` listo para update.
- [x] **CA-37-06** Smoke: Field List captions humanas; pedido IA con sinónimo resuelve a `name` técnico (código OK; UI opcional post-deploy).
- [x] **CA-37-07** Sin fork de schema canónico ni hardcode de labels Partes en sidecar C#.

### Derivación SDD

| Ítem | Updates |
|------|---------|
| Catálogo semántico (ambos procesos) | *Procesado* · **Parte I 18/11/2026** → [SPEC-011](../05-open-spec/100-SistemaPartes/SPEC-011-reportes-emisiones.md) §11 · [HU-011](../03-historias-usuario/100-SistemaPartes/HU-011-reportes-emisiones.md) · [TR-011](../04-tareas/100-SistemaPartes/TR-011-reportes-emisiones.md) §20 |
| Semántica IA (consulta detallada) | *Procesado* · **Parte I 18/11/2026** → [SPEC-015 oleada 2 B](../05-open-spec/updates/100-SistemaPartes/SPEC-015-ia-diseno-informes-oleada-2-b-update.md) §10 · [HU-015-update camino B](../03-historias-usuario/100-SistemaPartes/HU-015-update-ia-diseno-informes-camino-b.md) · [TR-015-update-b](../04-tareas/100-SistemaPartes/TR-015-update-b-smart-capture-diseno-informes.md) |

*Procesado* (Parte G 14/11/2026) · **Parte I 18/11/2026** — updates CC #17 eliminados

### Dependencia Framework

SPEC-001-37 Framework aún **Pendiente** (A1). El validador canónico actual solo preserva `name`/`type`/`captionKey`. Host aporta contenido; runtime DIC requiere oleada Framework que conserve `label`/`description`/`synonyms` (parche mínimo autorizado en path-lab si el host está en repo-lab).

---

## Control de Calidad #16

### Referencia del control

| Campo | Valor |
|-------|--------|
| **Fecha** | 07/11/2026 |
| **Responsable** | Pablo Quarracino (PQ) |
| **Estado** | **Finalizado** · F1/F 07/11/2026 · **Parte I** 07/11/2026 |
| **Parte G** | 07/11/2026 — updates CC #16 (fusionados en Parte I) |
| **Parte I** | 07/11/2026 — [SPEC-002](../05-open-spec/100-SistemaPartes/SPEC-002-identidad-funcional-y-acceso.md) §9 · [HU-002](../03-historias-usuario/100-SistemaPartes/HU-002-identidad-funcional-y-acceso.md) · [TR-002](../04-tareas/100-SistemaPartes/TR-002-identidad-funcional-y-acceso.md) §13 · manual usuario actualizado |
| **F1/F** | [D-VERIFICACION-CC-PQ-16](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-16-2026-11-07.md) · [E-CC-PQ-16](../04-tareas/updates/100-SistemaPartes/E-CC-PQ-16-2026-11-07.md) |
| **Origen** | Prueba manual preview (`partesatencion-dev`) post implementación **TR-002-update** / PR #143–#145: el operador esperaba notificación **en el contexto del usuario** (alta/edición), no un proceso aparte tipo “masivo”. |
| **Proceso** | Seguridad — ABM **Usuarios** (`/admin/usuarios`) · **GEN-06** `UsuariosAdminPage` (SDK) + wrapper host |
| **Relación** | **Corrige conceptualmente** el ítem «Envio mail a usuario para acceder al sitio» de **CC #7** §19/10/2026 y alinea SPEC-002-update / HU-002-update / TR-002-update con la intención original (botón en alta/edición, no selector masivo). **No** confundir con mail Proceso masivo (**CC #15**). |
| **Implementación actual (revertir / sustituir)** | Toolbar host `NotifyUsuarioAccessToolbar` + popup con `SelectBox` de usuarios (`NotifyUsuarioAccessDialog.tsx`); `data-testid` `adminUsuariosNotify`. |

### Resumen del error conceptual

La notificación de acceso **no** es un envío masivo ni un segundo proceso con combo de usuarios. Es una acción **por fila / por usuario en curso de alta o edición**: dar de alta (o reenviar en cualquier momento) las credenciales iniciales por mail, con contraseña generada por el sistema según `PasswordPolicy` parametrizada.

### Objetivo / mejora solicitada

#### ABM Usuarios — notificar acceso por usuario (refino CC #7 ítem 1)

*Cerrado* (Parte G + D + F + **I** 07/11/2026) → SPEC-002 §9 / HU-002 / TR-002 §13 (rutas base; updates eliminados)

1. **Quitar el modo masivo:** eliminar el botón superior **«Notificar acceso»** y el diálogo que lista todos los usuarios para elegir uno. No debe existir un flujo “seleccionar usuario y notificar” desacoplado del ABM.
2. **Ícono de envío junto al mail:** en el popup de **alta** y **edición** (y consulta si el SDK la expone), un control de acción (ícono tipo *mail/send*) **al lado del campo Email**, habilitado **solo** si `email` no está vacío (tras trim). Deshabilitado sin mail; tooltip i18n (p. ej. “Notificar acceso por correo”).
3. **Alta sin contraseña manual:** en **alta**, el operador **no** ingresa contraseña. El backend (o el guardar del alta) genera clave aleatoria conforme a la política parametrizada (`PasswordPolicy` / generador ya usado en `notify-access`), persiste hash y `firstLogin=true`. El campo contraseña del formulario GEN-06 no se muestra en create (host +/o extensión SDK acordada; **no** fork completo de `UsuariosAdminPage`).
4. **Alta — envío automático:** al confirmar **Guardar** en alta con email válido, tras persistir el usuario, **disparar automáticamente** el mismo contrato que `POST .../notify-access` (un solo usuario recién creado). Si el mail falla: envelope de error en el **mismo contexto** del modal (regla 36); **no** cerrar sin aviso si el fallo es del envío post-guardado (criterio A1).
5. **Edición — reenvío bajo demanda:** con usuario ya persistido, el ícono junto al mail invoca `notify-access` para ese `id`. Habilitado solo con email; errores en el popup (regla 36).

**Contrato backend (mantener / extender):** `POST /api/v1/admin/usuarios/{id}/notify-access`; alta puede reutilizar notify post-`create` o unificar en un solo endpoint de alta+notify si el SPEC lo documenta. Envelope **GEN-20**. Mail con URL tenant + usuario + contraseña generada (vía notificación host actual). Sin exponer password en `resultado` JSON.

**GEN / Cloudsmith:** preferir **extensión** del SDK (`UsuariosFormPopup` / props `renderEmailActions`, ocultar password en create, callbacks `onNotify`) sobre fork de pantalla. Si el export no existe en el pin vigente, documentar bump Framework + ritual bump host; el CC **no** exige subir Cloudsmith por sí solo.

**Excluido:** mobile native (admin seguridad).

### Criterios de aceptación preliminares

- [x] **CA-16-01** No existe toolbar/diálogo masivo `adminUsuariosNotify` con selector de usuario. *(F1/F 07/11/2026)*
- [x] **CA-16-02** Ícono junto a **Email** en edición (disabled sin mail; `adminUsuariosNotifyEmail`). Alta: envío automático al guardar (sin ícono — ver D-VERIFICACION obs.). *(F1/F)*
- [x] **CA-16-03** Alta sin campo contraseña visible; clave generada server-side según política. *(F1/F)*
- [x] **CA-16-04** Tras **Guardar** en alta con email, se envía mail de acceso automáticamente (éxito o error visible en modal). *(F1/F)*
- [x] **CA-16-05** En edición, el ícono reenvía credenciales vía `notify-access` para el usuario abierto. *(F1/F)*
- [x] **CA-16-06** i18n 5 locales; errores regla 36; tests Vitest + Playwright + PHPUnit. *(F1/F)*

### Derivación SDD

| Paso | Artefacto |
|------|-----------|
| **G** | 07/11/2026 — SPEC/HU/TR-002-**update-02** (corrección UI CC #16) |
| **D** | Implementado 07/11/2026 — TR-002-update-02 |
| **E** | [E-CC-PQ-16](../04-tareas/updates/100-SistemaPartes/E-CC-PQ-16-2026-11-07.md) |
| **F / F1** | **Aprobado con observaciones** — [D-VERIFICACION-CC-PQ-16](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-16-2026-11-07.md) |
| **N** | PR [#146](https://github.com/paqsystems/PaqSuite-IA-Partes-Atencion/pull/146) → `develop` **mergeado** (`d21ec851`); fix URL PR [#147](https://github.com/paqsystems/PaqSuite-IA-Partes-Atencion/pull/147) (`c57d047`) |
| **I** | 07/11/2026 — Unificación OpenSpec notify ABM (CC #7 + #16) en SPEC/HU/TR-002 base |
| **Preview** | Vercel `develop` **OK** — [partesatencion-dev.paqsystems.com](https://partesatencion-dev.paqsystems.com/) |
| **Jira** | [PIAPARTES-44](https://paqsystems.atlassian.net/browse/PIAPARTES-44) |

**Cierre:** CC #16 cerrado (código en `develop` + documentación unificada). Smoke manual ABM usuarios en preview: opcional residual.

---

## Control de Calidad #15

### Referencia del control

| Campo | Valor |
|-------|--------|
| **Fecha** | 04/11/2026 |
| **Responsable** | Pablo Quarracino (PQ) |
| **Estado** | Especificado · **F1/F Aprobado** · **Parte I** cerrada |
| **Parte G** | 04/11/2026 — confirmado/alineado SPEC/HU/TR-005-update (CC #7 + refino #15); sin épica paralela |
| **Parte D/E/F** | 04/11/2026 — [D-CC-PQ-15](../04-tareas/updates/100-SistemaPartes/D-CC-PQ-15-2026-11-04.md) · [E-CC-PQ-15](../04-tareas/updates/100-SistemaPartes/E-CC-PQ-15-2026-11-04.md) · [D-VERIFICACION-CC-PQ-15](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-15-2026-11-04.md) |
| **F1/F** | **Aprobado** 04/11/2026 — F1 código ↔ TR + PHPUnit/Vitest OK |
| **Parte I** | 04/11/2026 — fusionado en SPEC/HU/TR-005 base; updates 005 eliminados |
| **Origen** | Mejora solicitada — anuncio a clientes de asistencias registradas; refino operativo del ítem «Envio mail a clientes…» de **CC #7** (19/10/2026) |
| **Proceso** | **Proceso masivo** — `partes.masivo` · ruta `/partes/masivo` · `ProcesoMasivoPage` |
| **Jira** | [PIAPARTES-56](https://paqsystems.atlassian.net/browse/PIAPARTES-56) / [57](https://paqsystems.atlassian.net/browse/PIAPARTES-57) / [45](https://paqsystems.atlassian.net/browse/PIAPARTES-45) |
| **Relación** | Extiende / precisa CC #7 § «Envio mail a clientes para informar existencia de novedades»; no sustituye el mail de acceso ABM Usuarios (HU-002-update). **No** confundir con **CC #14** (columnas usuario/mail en ABM Clientes). |

### Resumen del hito

Enviar a clientes mails anunciando que la **empresa emisora** registró **asistencias** en su entidad, para que puedan **revisarlas**, estar al tanto y/o **realizar observaciones**.

### Objetivo / mejora solicitada

#### Mail «Informar a clientes» desde Proceso masivo

*Procesado* · cola **SPEC/HU/TR-005-update** (sin `-update-01`; mismo alcance formalizado)

1. **Disparo:** botón/ícono específico en el proceso **Proceso masivo** (no desde otros procesos).
2. **Contenido del mail (MUST):**
   - Identificar la **empresa que lo envía** (razón social / nombre de la empresa emisora).
   - Recordar el **link de acceso** canónico: `{tenant}.partesatencion.paqsystems.com` (URL completa `https://{tenant}.partesatencion.paqsystems.com`) y el **código de usuario** de acceso (`users.codigo`).
   - **No** incluir contraseña; si no la recuerda, recupero vía login (GEN-04).
   - Invitar a revisar las asistencias y, si corresponde, formular observaciones.
3. **i18n:** asunto y cuerpo respetan el idioma del sitio / destinatario (`users.locale`, catálogo producto en los 5 locales del host). El envío no debe quedar fijo en el idioma del supervisor.
4. **Destinatarios (MUST):** todos los clientes que cumplan **ambas** condiciones:
   - a) tengan **usuario** de la tabla `users` asociado (vía vínculo cliente ↔ usuario del producto);
   - b) **aparezcan en al menos un registro** de la grilla del proceso masivo en el universo filtrado actual (**no importa** si el renglón fue modificado o no; no se exige tilde).
5. **Plantilla v1:** texto **hardcodeado** (claves i18n fijas). **Fuera de alcance de este hito:** componente/ABM de armado de plantillas de mails predefinidos (evolución posterior).

#### Guard al abandonar el proceso

*Procesado* · mismo TR-005-update (RN-CC15-M03)

Si el supervisor **abandona la pestaña** (cambio de pestaña del shell, cambio de opción de menú, intento de cierre/recarga) **y** se realizaron **cambios** en el proceso masivo, **avisar** y **preguntar** si quiere **enviar** el mail a clientes antes de salir (diálogo i18n; cancelar debe conservar el trabajo en pantalla).

### Criterios de aceptación preliminares

- [x] **CA-15-01** En Proceso masivo hay un botón/ícono específico para informar a clientes (`data-testid` estable; tooltip i18n). *(F1/F 04/11/2026)*
- [x] **CA-15-02** El mail identifica la empresa emisora. *(F1/F)*
- [x] **CA-15-03** El mail incluye URL `https://{tenant}.partesatencion.paqsystems.com` y el código de usuario; sin contraseña. *(F1/F)*
- [x] **CA-15-04** Asunto/cuerpo en el locale del destinatario (5 locales). *(F1/F)*
- [x] **CA-15-05** Destinatarios = clientes con `users` asociado **y** presentes en ≥1 fila del universo filtrado (todas las páginas; sin exigir modificación ni selección). *(F1/F)*
- [x] **CA-15-06** Al salir con cambios pendientes, diálogo ofrece enviar / salir sin enviar / cancelar. *(F1/F código + Vitest; smoke UI opcional post-deploy)*
- [x] **CA-15-07** Texto v1 hardcodeado vía i18n; sin editor de plantillas. *(F1/F)*

### Notas para Parte G

- Reutilizar / alinear la cola **SPEC/HU/TR-005-update** (origen CC #7); no abrir épica paralela salvo ambigüedad A1.
- Motor de envío: Mail Engine GEN / futuro **GEN-30** (no SMTP ad-hoc en el host).
- Acceso datos: MUST SP; sin `WHERE IN` de N incierto (regla 77).
- Excluido mobile (Proceso masivo ya fuera de MVP native).

### Derivación SDD

| Paso | Artefacto |
|------|-----------|
| **G** | 04/11/2026 — cola confirmada (sin update-01) |
| **D/E/F** | [D-CC-PQ-15](../04-tareas/updates/100-SistemaPartes/D-CC-PQ-15-2026-11-04.md) · [E-CC-PQ-15](../04-tareas/updates/100-SistemaPartes/E-CC-PQ-15-2026-11-04.md) · [D-VERIFICACION-CC-PQ-15](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-15-2026-11-04.md) |
| **I** | Fusionado en [SPEC-005](../05-open-spec/100-SistemaPartes/SPEC-005-supervision-proceso-masivo.md) / [HU-005](../03-historias-usuario/100-SistemaPartes/HU-005-supervision-proceso-masivo.md) / [TR-005](../04-tareas/100-SistemaPartes/TR-005-supervision-proceso-masivo.md) |

**Cierre:** F1/F **Aprobado**, **Parte I** 04/11/2026. Smoke UI preview opcional post-deploy.

---

## Control de Calidad #14

### Referencia del control

| Campo | Valor |
|-------|--------|
| **Fecha** | 03/11/2026 |
| **Responsable** | Pablo Quarracino (PQ) |
| **Estado** | Especificado · **F1/F Aprobado** · **Parte I** cerrada |
| **Parte G** | 03/11/2026 — SPEC/HU/TR-update CC #14 (003) |
| **Parte D/E/F** | 03/11/2026 — [D-CC-PQ-14](../04-tareas/updates/100-SistemaPartes/D-CC-PQ-14-2026-11-03.md) · [E-CC-PQ-14](../04-tareas/updates/100-SistemaPartes/E-CC-PQ-14-2026-11-03.md) · [D-VERIFICACION-CC-PQ-14](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-14-2026-11-03.md) |
| **F1/F** | **Aprobado** 03/11/2026 — smoke manual DEV (tenant **DEV**); regresión E OK |
| **Parte I** | 03/11/2026 — fusionado en SPEC/HU/TR-003 base |
| **Origen** | Prueba manual post **CC #13** (preview): ABM **Clientes** y **Asistentes** — visibilidad de usuario en listado y FilterRow |
| **Proceso** | Maestros Partes — `partes.maestros.clientes` · `partes.maestros.asistentes` ([HU-003](../03-historias-usuario/100-SistemaPartes/HU-003-maestros-y-catalogos.md)) |

### Resumen del hito

| # | Ítem | Notas |
|---|------|--------|
| 1 | **ABM Clientes** — columnas **usuario** y **mail** en la grilla | Hoy el modal incluye `userId` y `email`; la grilla no los muestra (solo código, nombre, tipo, ERP, activo). |
| 2 | **ABM Asistentes** — FilterRow no filtra por **usuario** | El resto de columnas con FilterRow responden; la columna de usuario (`usuarioCodigo`) no acota filas. |
| 3 | **ABM Clientes** — FilterRow **usuario** al incorporar columna | Misma corrección que ítem 2: al exponer usuario en grilla, verificar filtro remoto coherente con paginación (CC #12/#13). |

### Hallazgos

#### 1) ABM Clientes — usuario y mail ausentes en grilla

Desde la grilla no se identifica qué **usuario de acceso** ni qué **mail** tiene cada cliente sin abrir el modal de edición.

**Expectativa:** columnas visibles alineadas al formulario (código de usuario vinculado y correo), con i18n existente (`partes.maestros.field.*`).

#### 2) ABM Asistentes — FilterRow en columna usuario

Tras **CC #13**, FilterRow en nombre/código/supervisor/activo funciona; al filtrar por **usuario** la grilla no reduce resultados (comportamiento distinto al resto).

**Triage preliminar (código host):**

| Capa | Observación |
|------|-------------|
| **FE** | `maestroGridLoadOptionsToQuery` (`maestroListPaging.ts`) mapea FilterRow solo a query `code`, `nombre`, `descripcion` — no incluye `usuarioCodigo` / `email`. |
| **API** | Revisar si `GET /api/v1/partes/asistentes` (y `clientes`) acepta filtro por usuario/mail en listado remoto; extender SP/list si falta contrato. |

#### 3) ABM Clientes — FilterRow usuario (regresión explícita)

Al agregar la columna de usuario en Clientes, **obligatorio** validar FilterRow sobre ese campo (y, si aplica, mail) en entorno con paginación remota — no repetir el gap del ítem 2.

### Mejoras solicitadas

#### HU-003-maestros-y-catalogos — ABM Clientes (grilla) + FilterRow usuario

*Procesado* · **Parte I** → [SPEC-003](../05-open-spec/100-SistemaPartes/SPEC-003-maestros-y-catalogos.md) · [HU-003](../03-historias-usuario/100-SistemaPartes/HU-003-maestros-y-catalogos.md) · [TR-003](../04-tareas/100-SistemaPartes/TR-003-maestros-y-catalogos.md)

- Agregar a la grilla del ABM **Clientes** las columnas **usuario** (código/login vinculado) y **mail** (mismo payload list API).
- Corregir FilterRow remoto para la columna **usuario** en **Asistentes**.
- Al incorporar usuario/mail en **Clientes**, FilterRow equivalente (contains / query API).
- Tests de regresión en `maestroListPaging` + integración list API si cambia query.

### Criterios de aceptación

- [x] **CA-14-01** ABM Clientes muestra columnas **usuario** y **mail** en la grilla, con valores coherentes al modal. *(F1/F manual DEV 03/11/2026)*
- [x] **CA-14-02** ABM Asistentes: FilterRow en columna **usuario** reduce filas según texto ingresado (paginación remota). *(F1/F manual DEV)*
- [x] **CA-14-03** ABM Clientes: FilterRow en columna **usuario** (y **mail** si es filtrable) funciona igual que nombre/código. *(F1/F manual DEV)*
- [x] **CA-14-04** Sin regresión de paginación remota ni FilterRow de CC #12/#13 en otros maestros. *(F1/F manual DEV)*

### Derivación SDD

| Ítem | Updates |
|------|---------|
| Columnas + filtros maestros | Unificado Parte I en SPEC/HU/TR-003 (updates CC #14 eliminados) |

**Cierre:** F1/F **Aprobado**, **Parte I** 03/11/2026 — [D-VERIFICACION-CC-PQ-14 §1–§4](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-14-2026-11-03.md). **Prod/preview** pendiente de deploy del código host.

---

## Control de Calidad #13

### Referencia del control

| Campo | Valor |
|-------|--------|
| **Fecha** | 02/11/2026 |
| **Responsable** | Pablo Quarracino (PQ) |
| **Estado** | Especificado |
| **Parte G** | 02/11/2026 — SPEC/HU/TR-update CC #13 (003 / 005 / 011) |
| **Parte D/E/F** | 03/11/2026 — [D-CC-PQ-13](../04-tareas/updates/100-SistemaPartes/D-CC-PQ-13-2026-11-03.md) · [E-CC-PQ-13](../04-tareas/updates/100-SistemaPartes/E-CC-PQ-13-2026-11-03.md) · [D-VERIFICACION-CC-PQ-13](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-13-2026-11-03.md) |
| **F1/F** | **Aprobado** 03/11/2026 — F1 §1.1 + regresión E OK; smoke §4 **OK** DEV + **preview** (`v1.3.0-CLOUDSMITH` @ `88c46ea`, PQ) |
| **Parte I** | 03/11/2026 — fusionado en SPEC/HU/TR-003, 005, 011 base (cierre acotado) |
| **Origen** | Prueba manual post **CC #12** (prod tenant **PQ**): diseñador Paquete de horas, maestros, Proceso masivo |
| **Evidencia** | Capturas CC #13: Field List `id`/`label`; FilterRow **ANKAS** en Clientes sin acotar filas |

### Resumen del hito

| # | Ítem | Notas |
|---|------|--------|
| 1 | Diseñador **Paquete de horas** — dataset negocio en Field List | `partes.informes.paqueteHoras` |
| 2 | **FilterRow** remoto maestros + **Proceso masivo** | Sin regresión paginación CC #11/#12 |

### Criterios de aceptación

- [x] **CA-13-01** Field List Paquete de horas con columnas de negocio *(F1/F preview 03/11/2026)*
- [x] **CA-13-02** Clientes FilterRow nombre/código *(F1/F preview)*
- [x] **CA-13-03** Asistentes FilterRow *(F1/F preview)*
- [x] **CA-13-04** Proceso masivo FilterRow cliente/tipo tarea *(F1/F preview)*
- [x] **CA-13-05** Tests regresión *(ver E-CC-PQ-13)*

### Derivación SDD

| Ítem | Updates |
|------|---------|
| Diseñador | [SPEC-011-update](../05-open-spec/updates/100-SistemaPartes/SPEC-011-update-cc-pq-13-2026-11-02-designer-paquete-horas-dataset.md) · [TR-011-update](../04-tareas/updates/100-SistemaPartes/TR-011-update-cc-pq-13-2026-11-02-designer-paquete-horas-dataset.md) |
| FilterRow maestros | [SPEC-003-update](../05-open-spec/updates/100-SistemaPartes/SPEC-003-update-cc-pq-13-2026-11-02-filterrow-maestros.md) · [TR-003-update](../04-tareas/updates/100-SistemaPartes/TR-003-update-cc-pq-13-2026-11-02-filterrow-maestros.md) |
| FilterRow masivo | [SPEC-005-update](../05-open-spec/updates/100-SistemaPartes/SPEC-005-update-cc-pq-13-2026-11-02-filterrow-masivo.md) · [TR-005-update](../04-tareas/updates/100-SistemaPartes/TR-005-update-cc-pq-13-2026-11-02-filterrow-masivo.md) |

Plan D1: [D1-TR-003-005-011-update-cc-pq-13](../04-tareas/updates/100-SistemaPartes/d1/D1-TR-003-005-011-update-cc-pq-13.md).

**Hito FRAMEWORK (causa raíz):** el Field List del diseñador no debe depender de despliegue manual al sidecar ni de hardcode C# por producto. Seguimiento en [PaqSuite-IA-FRAMEWORK — Control de Calidad #13](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/00-ControlCalidad/00-ControlCalidad-PQ.md#control-de-calidad-13) (**GEN-15 + GEN-34:** definición del dataset de reportes nuevos/modificados en **instalación/actualización**).

**Cierre:** F1/F **Aprobado**, **Parte I** y **Preview OK** 03/11/2026 — [D-VERIFICACION §1.1, §6, §8](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-13-2026-11-03.md). **Prod** pendiente (PR → `develop` → `main`). Hito FRAMEWORK (schema en GEN-34) sigue en [Framework CC #13](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/00-ControlCalidad/00-ControlCalidad-PQ.md#control-de-calidad-13).

---

## Control de Calidad #12

### Referencia del control

| Campo | Valor |
|-------|--------|
| **Fecha** | 02/11/2026 |
| **Responsable** | Pablo Quarracino (PQ) |
| **Estado** | Especificado |
| **Parte G** | 02/11/2026 — SPEC/HU/TR-update CC #12 |
| **Parte D/E/F** | 02/11/2026 — ver [D-CC-PQ-12](../04-tareas/updates/100-SistemaPartes/D-CC-PQ-12-2026-11-02.md) · [E-CC-PQ-12](../04-tareas/updates/100-SistemaPartes/E-CC-PQ-12-2026-11-02.md) · [D-VERIFICACION-CC-PQ-12](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-12-2026-11-02.md) |
| **F1/F** | Aprobado 02/11/2026 — smoke API preview develop (tenant DEV); ver [D-VERIFICACION-CC-PQ-12](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-12-2026-11-02.md) |
| **Smoke preview** | 02/11/2026 — **OK** API (PR #124/#125; SHA `eafa6fe`). UI Vercel no verificada (SSO). |
| **Cierre prod** | 02/11/2026 — PR [#123](https://github.com/paqsystems/PaqSuite-IA-Partes-Atencion/pull/123) → `main` (SHA `57f2438`); smoke API tenant **PAQ** OK (menú, clientes `total=192`, emisión paquete horas). |
| **Origen** | Prueba manual en **producción** (UI en italiano) — hallazgos acumulados en sesión de control |
| **Evidencia** | Captura CC #12 (02/11/2026): ABM **Clienti** (`/archivos/partes/clientes`) con grilla que no supera ~50 filas pese a **192** registros en `pq_partes_clientes` |

### Resumen del hito (alcance por producto)

| # | Ítem | Proyecto | Notas |
|---|------|----------|--------|
| 1 | ABM Clientes (y resto de maestros Partes) limitado a 50 filas | **Partes** | Revisión transversal ABMs; reutiliza motor GEN (`ProcessDataGrid`) sin cambio de contrato Framework salvo que el fix sea transversal documentado |
| 2 | Quitar del menú **Consultas agrupadas** | **Partes** | Menú `pq_menus` / seed + coherencia rutas y mobile policy |
| 3 | **Emitir** en informe **Paquete de Horas** | **Partes** (emisión vía GEN-15 existente) | Hoy excluido por SPEC-011 / HU-011; ampliar alcance acordado con negocio |

### Hallazgos

#### 1) ABM Clientes — solo 50 registros visibles

En producción el ABM **Clienti** muestra como máximo **50** clientes. En base hay **192** filas en `pq_partes_clientes`. El usuario no puede administrar el catálogo completo desde la grilla.

**Triage preliminar (código host):**

| Capa | Observación |
|------|-------------|
| **API** | `GET /api/v1/partes/clientes` — `PartesMaestrosController::list` usa `pageSize` por defecto **50** si el cliente no envía query. |
| **FE** | `MaestroCrudPage` → `listPartesResource` **sin** `page` / `pageSize`; carga una sola página en `rows` y pagina **en cliente** con `<Paging defaultPageSize={20} />`. |
| **Patrón** | Mismo componente alimenta **Asistentes**, **Tipos cliente**, **Tipos tarea** (`PartesMaestrosPages.tsx`). **Asignaciones cliente–tipo tarea** (`ClienteTiposTareaPage`) usa otro listado — incluir en auditoría. |

**Hito solicitado:** corregir listado maestros para que el universo administrable coincida con el total en BD (paginación remota alineada al API **o** carga completa documentada con límite de producto), y **verificar todos los ABMs Partes** para el mismo anti-patrón (CC #11 ya corrigió Proceso masivo).

*Procesado* · fusionado Parte I en [HU-003](../03-historias-usuario/100-SistemaPartes/HU-003-maestros-y-catalogos.md) · [TR-003](../04-tareas/100-SistemaPartes/TR-003-maestros-y-catalogos.md)

#### 2) Menú — eliminar **Consultas agrupadas**

Solicitud de negocio: la opción de menú **Consultas agrupadas** / **Consultazioni raggruppate** (`partes_consultas_agrupadas`, ruta `/partes/informes/consultas-agrupadas`) **no debe ofrecerse** en producción.

Alcance mínimo esperado:

- Retirar ítem del menú (`pq_menus` seed / installation update) y permisos asociados si aplica.
- Decidir si la ruta queda inaccesible (404 / redirect) o solo oculta — documentar en SPEC-update.
- Actualizar manual usuario y `partesMobilePolicy` si el ítem seguía referenciado.
- **No** implica borrar código pivot/agrupadas salvo decisión explícita posterior; foco en **no exponer** el proceso.

*Procesado* · fusionado Parte I en [HU-006](../03-historias-usuario/100-SistemaPartes/HU-006-consultas-dashboard-navegacion.md) · [TR-006](../04-tareas/100-SistemaPartes/TR-006-consultas-dashboard-navegacion.md)

#### 3) Informe **Paquete de Horas** — agregar **Emitir**

Solicitud: el informe **Paquete de Horas** (`/partes/informes/paquete-horas`, `PaqueteHorasPage.tsx`) debe ofrecer **Emitir** (mismo patrón GEN que Consulta Detallada: `EmissionDialog`, filtros de pantalla, contrato SPEC-011).

Estado actual documentado: SPEC-011 / HU-011 **excluyen** Paquete de horas de Emitir; `partesConsultasEmissionsGate.test.ts` exige que agrupadas **no** monten el diálogo; Paquete de Horas tampoco lo monta hoy.

**Cerrado (PQ):** emisión sobre **filas tildadas** (paridad CC-ST #1). Proceso `partes.informes.paqueteHoras`; mobile sin Emitir.

*Procesado* · fusionado Parte I en [HU-011](../03-historias-usuario/100-SistemaPartes/HU-011-reportes-emisiones.md) · [TR-011](../04-tareas/100-SistemaPartes/TR-011-reportes-emisiones.md)

### Criterios de aceptación preliminares

- [x] **CA-12-01** Con **> 50** clientes activos en BD, el ABM Clientes permite ver/administrar **todos** (paginación remota coherente con `total` del API o carga completa acordada).
- [x] **CA-12-02** Asistentes, tipos cliente, tipos tarea y asignaciones cliente–tipo tarea **no** quedan capados en 50 filas sin aviso si el volumen supera el default del API.
- [x] **CA-12-03** Tras deploy, ningún perfil ve **Consultas agrupadas** en el menú Partes; la ruta no queda accesible por menú estándar.
- [x] **CA-12-04** Paquete de Horas muestra **Emitir** en web (filas tildadas) y respeta permisos / envelope GEN-15.
- [x] **CA-12-05** Tests de regresión (unit/E2E) cubren listado maestros ampliado y gate de emisiones actualizado.

### Derivación SDD

| Artefacto | Ruta |
|-----------|------|
| SPEC base | [SPEC-003](../05-open-spec/100-SistemaPartes/SPEC-003-maestros-y-catalogos.md) · [SPEC-006](../05-open-spec/100-SistemaPartes/SPEC-006-consultas-dashboard-navegacion.md) · [SPEC-011](../05-open-spec/100-SistemaPartes/SPEC-011-reportes-emisiones.md) |
| D / E / F | [D-CC-PQ-12](../04-tareas/updates/100-SistemaPartes/D-CC-PQ-12-2026-11-02.md) · [E-CC-PQ-12](../04-tareas/updates/100-SistemaPartes/E-CC-PQ-12-2026-11-02.md) · [D-VERIFICACION-CC-PQ-12](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-12-2026-11-02.md) |

Parte **I** aplicada (02/11/2026): fusionado en SPEC/HU/TR base; updates CC #12 eliminados.

**Comando de volcado:** `Corrige los errores del 02/11/2026 de PQ`

---

## Control de Calidad #11

### Referencia del control

| Campo | Valor |
|-------|--------|
| **Fecha** | 01/11/2026 |
| **Responsable** | Pablo Quarracino (PQ) |
| **Estado** | Especificado |
| **Origen** | Prueba manual en entorno **v1.1.0** (UI en italiano): la grilla muestra **Totale filtro: 418** pero el paginador DevExtreme solo ofrece la página **1**, aun con tamaño de página **40**. |
| **Parte G** | 01/11/2026 — volcado SPEC/HU/TR-update CC #11 |
| **Parte E** | 01/11/2026 — Vitest 191 OK; E2E `partes-masivo-paging` + `partes-masivo-selection` OK |
| **F1/F** | Aprobado 01/11/2026 — prueba manual PQ en preview develop; ver [D-VERIFICACION-CC-PQ-11](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-11-2026-11-01.md) |
| **Parte I** | 01/11/2026 — fusionado en SPEC/HU/TR-005 base; updates CC #11 eliminados |
| **Parte I acotada** | 01/11/2026 — follow-up prod (`RemoteOperations` solo paging) documentado en SPEC/HU/TR-005 base + D (sin updates) |
| **Cierre prod** | 01/11/2026 — PR [#118](https://github.com/paqsystems/PaqSuite-IA-Partes-Atencion/pull/118) → `main`; PQ OK `paq.partesatencion…` |
| **Proceso (probable)** | **Proceso masivo** — `partes.masivo` · ruta host `/partes/masivo` · componente `ProcesoMasivoPage.tsx` |
| **Evidencia** | Captura CC #11 (01/11/2026): agrupación por tipo de actividad, selector de filas, leyenda «Totale filtro: 418», pager con único botón «1». |

### Hallazgos

1. El usuario interpreta que existen **418 filas** en el universo del filtro (coherente con el texto **Totale filtro**).
2. No puede avanzar a páginas 2…N desde la grilla; el paginador no refleja el total declarado.
3. Comportamiento observado con filtros de fecha que incluyen fin de octubre 2026 y agrupación por columna de tipo de actividad (persistida vía preferencias de grilla / `ProcessDataGrid`).

**Triage preliminar (código host, sin cerrar causa raíz):**

| Capa | Observación |
|------|-------------|
| **API** | `listTareas` se invoca con `page: 1` y `pageSize` fijo (20 en código); la respuesta expone `total` global (p. ej. 418) e `items` de **una sola página**. |
| **UI** | `dataSource={rows}` alimenta la grilla con **solo esa página**; `<Paging>` / `<Pager>` paginan **en cliente** sobre ese subconjunto → una sola página visible aunque `total` sea mayor. |
| **Leyenda** | «Totale filtro» usa `total` del envelope (**418**), no `rows.length` → **desalineación** entre mensaje y paginador. |
| **Selección masiva** | Existe flujo aparte (`listTareaIds`) para «seleccionar todo el universo»; no sustituye navegar página a página en la grilla. |

**Pantallas a descartar en la investigación:** Consulta detallada carga con `pageSize: '0'` (un solo fetch del universo) y **no** muestra «Totale filtro» en el host; si el síntoma se reproduce fuera de Proceso masivo, ampliar alcance del hito.

### Hito solicitado

*Procesado* (Parte G 01/11/2026) → unificado Parte I en [SPEC-005](../05-open-spec/100-SistemaPartes/SPEC-005-supervision-proceso-masivo.md) · [HU-005](../03-historias-usuario/100-SistemaPartes/HU-005-supervision-proceso-masivo.md) · [TR-005](../04-tareas/100-SistemaPartes/TR-005-supervision-proceso-masivo.md)

**Revisar y corregir la paginación del universo filtrado** en Proceso masivo (y, si aplica el mismo patrón, otras grillas Partes con total server-side + `ProcessDataGrid`):

1. **Diagnóstico formal** — confirmar en red (DevTools) que `GET` listado devuelve `total` ≫ `items.length` mientras la grilla no dispara requests al cambiar de página.
2. **Decisión de diseño** — una de:
   - **Paginación remota** DevExtreme (`CustomStore` / `remoteOperations`) alineada a `page` + `pageSize` del API y `total` del envelope; o
   - **Carga completa** del universo filtrado cuando el volumen esté acotado por producto (documentar límite); o
   - **Coherencia UX**: si solo se muestra la primera página en grilla, no mostrar un total que implique páginas navegables (solo si el producto acepta ese recorte).
3. **Implementación** — respetar selección múltiple, agrupación, preferencias de grilla GEN, i18n (`partes.common.totalFiltro`) y `data-testid` existentes.
4. **Regresión** — escenario E2E o integración: filtro con **> pageSize** filas → paginador con **> 1** página y datos distintos al cambiar página; total coherente con API.

Decisión documentada en SPEC-update: **paginación remota** DevExtreme ↔ `GET /api/v1/partes/tareas` (`page`, `pageSize`, `total`).

### Criterios de aceptación preliminares

- [x] **CA-11-01** Con un filtro que devuelva **418** (o cualquier total > tamaño de página), el paginador permite ir a la **última página** y los renglones cambian respecto de la primera.
- [x] **CA-11-02** «Totale filtro» (o texto acordado) es **coherente** con lo que la grilla puede navegar o se documenta explícitamente el alcance (p. ej. solo página actual).
- [x] **CA-11-03** Cambiar tamaño de página (20 / 40 / 80) recalcula páginas y mantiene alineación con el API.
- [x] **CA-11-04** Agrupación por columnas (tipo actividad, etc.) no rompe paginación ni vacía filas de datos sin error en UI/red.
- [x] **CA-11-05** Selección por fila y flujos de cierre/aplicar campos siguen operativos en páginas distintas de la primera.

### Derivación SDD

Parte G **01/11/2026** — volcado updates CC #11. Implementación en `ProcesoMasivoPage` (`CustomStore`, `remoteOperations`). Parte E/F **01/11/2026** — tests + manual PQ. Parte I **01/11/2026** — SPEC/HU/TR-005 base **Finalizado**. Follow-up prod **01/11/2026** — PR #117/#118, `<RemoteOperations paging … summary={false} />`; Parte I acotada + cierre PQ prod en [D-VERIFICACION](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-11-2026-11-01.md).

**Extensión 09/11/2026 (docs + código, sin nuevo CC):** `filtering`/`sorting` remotos (sort de columna + HeaderFilter unique/`eq`) y plantillas GEN-11 reactivadas. `grouping`/`summary` siguen locales. Contrato vivo: SPEC/HU/TR-005.

---

## Control de Calidad #10

### Referencia del control

| Campo | Valor |
|-------|--------|
| **Fecha** | 30/10/2026 |
| **Responsable** | Pablo Quarracino (PQ) |
| **Estado** | Especificado |
| **Origen** | Verificación post-deploy **beta.14** (`laravel-core` 1.3.18-beta.14, Forge **81700511**, PR #98–#102): el usuario reporta dos síntomas que **persisten** y **no** se explican por el alcance del release. |
| **Conclusión de triage (30/10/2026)** | **No causados por esta actualización** — ver §Hallazgos. |
| **F1/F** | GEN-13 **Aprobado** (Parte I 06/11/2026) · saldo informe **CC #8 Parte I** 06/11/2026 → [D-VERIFICACION-CC-PQ-8](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-8-2026-10-25.md) |

### Hallazgos

#### 1) Tareas programadas — historial y columna «Próxima ejecución» vacíos o ausentes

**Alcance del deploy beta.14 (Partes):** manifiesto/post-deploy, SP integración maestros (collation/cursor), pin `laravel-core`, fix CI Cloudsmith. **Sin cambios** en `frontend/src/features/tareasProgramadas/**` respecto de la causa de este ítem; el pin FE vigente del host quedó evolucionando tras beta.14 (p. ej. **2.4.30-beta.9** al 2026-11 — ver `ritual-bump-sdk.md`).

**Alcance `laravel-core` beta.14 vs beta.13:** un único commit — `StoredProcedureTaskExecutionRepository`: SP **sin result set** (`save_snapshot`, `append_log`) vía `statement` (fix sqlsrv IMSSP). **No** altera `listExecutions` ni APIs de definiciones / `nextRunAt`.

**UI:** historial = `TaskExecutionsPage`; próxima ejecución = columna `nextRunAt` en `TaskDefinitionsPage` (SDK). Revisar después: datos en `pq_task_execution`, respuesta `GET /api/v1/task-executions`, cálculo `nextRunAt` en definiciones, scheduler/cron Forge (GEN-13), permisos menú.

#### 2) Informe **Paquete de horas** — saldo incorrecto

**Alcance del deploy:** se reaplicó el mismo `pq_sp_partes_informe_paquete_horas.sql` (checksum sin cambio desde commit **f66a3a6**, CC #8). PR #98–#101 **no** modificaron ese SP ni `PaqueteHorasPage.tsx`.

**Trazabilidad:** ítem original **CC #8** (PIAPARTES-52) — saldo por renglón; **Parte I 06/11/2026** en [TR-006](../04-tareas/100-SistemaPartes/TR-006-consultas-dashboard-navegacion.md).

### Mejoras solicitadas / seguimiento

#### Tareas programadas — historial y próxima ejecución

*Procesado* (Parte G 30/10/2026) · **Parte I 06/11/2026 — Finalizado** → [SPEC-001-13](../05-open-spec/001-Generalidades/SPEC-001-13-host-adopcion-tareas-programadas.md) · [HU-GEN-13](../03-historias-usuario/001-Generalidades/HU-GEN-13-adopcion-tareas-programadas.md) · [TR-GEN-13](../04-tareas/001-Generalidades/TR-GEN-13-adopcion-tareas-programadas.md)

- Adapter host sqlsrv: drenado de rowsets en listados de definiciones y ejecuciones.
- Comando `partes:tasks-backfill-next-run-at` para definiciones legacy sin `next_run_at`.
- Repositorio ejecuciones: escrituras sqlsrv + mensaje en historial; resolver backup MONO; gateway S3 sin ARN duplicado; runbook `TASKS_BACKUP_S3_ARN_PREFIX` (adopción GEN-13).

#### Informe Paquete de horas — saldo

*Procesado* (Parte G 30/10/2026) · **Parte I 06/11/2026** → [TR-006](../04-tareas/100-SistemaPartes/TR-006-consultas-dashboard-navegacion.md) · SP `pq_sp_partes_informe_paquete_horas` (window `PARTITION BY cliente_id`); [D-VERIFICACION-CC-PQ-8](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-8-2026-10-25.md).

### Criterios de aceptación preliminares

- [x] **CA-10-01** Tras fix, historial lista ejecuciones cuando existen filas en BD; sin error silencioso en red.
- [x] **CA-10-02** Definiciones activas muestran `nextRunAt` coherente con cron/schedule (o mensaje explícito si no aplica).
- [x] **CA-10-03** Informe Paquete de horas: saldo inicial + running por cliente cumple CC #8 / doc 18. *(cerrado Parte I CC #8 06/11/2026)*
- [x] **CA-10-04** Evidencia en D-VERIFICACION de que el síntoma **no** era regresión de beta.14 (referencia a este triage).

### Derivación SDD

Parte G **30/10/2026** — cola `updates/` (GEN-13 CC #10 + saldo TR-006 / CC #8). Implementación host en `develop`; smoke sqlsrv Forge post-deploy.

Parte I **06/11/2026** — familia GEN-13 unificada a ruta base y **Finalizado** (backup RDS verificado). CA-10-03 (saldo informe) cerrado con CC #8 Parte I el mismo día.

---

## Control de Calidad #9

### Referencia del control

| Campo | Valor |
|-------|--------|
| **Fecha** | 30/10/2026 |
| **Responsable** | Pablo Quarracino (PQ) |
| **Estado** | Especificado |
| **Proyecto de ejecución** | **FRAMEWORK** (`PaqSuite-IA-FRAMEWORK` / `paqsuite/laravel-core`) — hosts MONO (Partes) consumen el contrato unificado |
| **Origen** | Deploy Forge 30/10/2026: `paqsuite:installation:update` falla en `pq_sp_admin_empresa_list` (`Invalid column name 'IDEmpresa'`) por desalineación dictionary TANGO vs esquema MONO del host |
| **Referencias host** | [`integracion-framework-sdk.md`](../01-arquitectura/integracion-framework-sdk.md) § huecos · [`mono-abm-empresas-gen06.md`](../01-arquitectura/mono-abm-empresas-gen06.md) · [`md-seguridad.md`](../modelo-datos/md-seguridad.md) (MONO vs legado MULTI) · GEN-34 [`RELEASE-PARTES.md`](../06-operacion/RELEASE-PARTES.md) |

### Hallazgos

Existen **dos contratos físicos** para el mismo dominio de seguridad bajo nombres parecidos:

| Ámbito | MULTI / dictionary (Framework, Tango) | MONO / host Partes (unified DB) |
|--------|----------------------------------------|----------------------------------|
| Empresa | `pq_empresa`: `IDEmpresa`, `NombreEmpresa`, `Habilita`, `NombreBD`, ERP… | `pq_empresa`: `id`, `nombre`, `activo`, `theme` |
| SP admin empresas | `pq_sp_admin_empresa_*` (singular) en manifiesto Framework | `pq_sp_admin_empresas_*` (plural) en host |
| Usuarios / roles / permisos | Legado `Pq_Rol`, `Pq_Permiso`, casing ERP | Laravel: `users`, `pq_roles`, `pq_permisos`, `pq_rol_atributos` |

El pipeline **GEN-34** ejecuta SQL del Framework **sin bifurcar** por `PAQSUITE_TENANCY=single`, lo que **rompe deploy** (y puede **eliminar** SP del host antes del error).

### Hito solicitado (FRAMEWORK)

**Compatibilizar estructuras de tablas de seguridad entre MULTI y MONO** con contrato explícito, versionado y aplicable en `installation:update` / manifiesto merge.

Entidades en alcance (nombres lógicos; unificar DDL + SP + DTO API):

| Entidad | Notas |
|---------|--------|
| **`users`** | Campos auth, locale, flags operativos; alinear naming MULTI/MONO donde el SDK expone admin |
| **`pq_empresa`** | Superset documentado o perfiles `single` / `multi`; columnas ERP/BD opcionales en MONO |
| **`pq_rol`** | En host físico `pq_roles`; roles, `acceso_total`, códigos |
| **`pq_rolatributo`** | En host físico `pq_rol_atributos`; atributos de menú/proceso por rol |
| **`pq_permiso`** | En host físico `pq_permisos`; usuario ↔ rol (y empresa solo donde aplique MULTI) |

**Entregables esperados del hito (Framework):**

1. **Decisión de arquitectura** publicada (SPEC Framework): modelo canónico, columnas obligatorias/opcionales por tenancy, mapeo Tango ↔ Laravel.
2. **Scripts SP únicos o ramificados** (`PAQSUITE_TENANCY` / target manifiesto) — **no** desplegar `pq_sp_admin_empresa_*` dictionary sobre BD MONO incompatible.
3. **Manifiesto GEN-34**: exclusión, reemplazo host, o paso condicionado para hosts `single` (merge no solo “append”).
4. **Migraciones / DDL idempotente** dictionary y guía de adopción para hosts existentes (Partes).
5. Pin SDK release + nota en `RELEASE-FRAMEWORK-MANIFEST` y checklist host.

**Fuera de alcance inmediato:** pantallas de dominio Partes; ABM empresas MONO (alta ERP) ya prohibido en producto.

### Reparto Framework vs Partes

| Responsable | Qué corresponde | Por qué |
|-------------|----------------|---------|
| **FRAMEWORK** (principal) | Contrato canónico MONO/MULTI; SP y manifiesto GEN-34; `installation:update` condicionado a `PAQSUITE_TENANCY`; adapters SDK; release `laravel-core` | El fallo de deploy nace en SQL/manifiesto **del core**, no en reglas de negocio Partes |
| **Partes** (adopción) | Pin del SDK; manifiesto host; migraciones/SP **solo si** el SPEC Framework lo exige para alinear columnas; smoke Forge; retirar parches duplicados cuando el core unifique | El host **consume** el contrato; no redefine el modelo de plataforma en silencio |

Regla práctica: si la pregunta es *«¿qué DDL/SP debe existir para todos los hosts?»* → **Framework**. Si es *«¿cómo aplicamos el release en esta BD ya poblada?»* → **Partes** (TR de adopción, sin cambiar semántica de datos).

### Partes — preservación de datos en cambios de esquema

Cualquier migración o script SQL en **Partes-Atención** que toque tablas de seguridad debe ser **evolutivo e idempotente** y **no alterar valores existentes** salvo corrección documentada en TR.

| Restricción | Detalle |
|-------------|---------|
| **Identidad** | No reasignar ni regenerar **`id`** (PK/FK): `users.id`, `pq_empresa.id`, `pq_roles.id`, filas de `pq_permisos` / `pq_rol_atributos` |
| **Login** | **`users.codigo`** (código de usuario) y **`password` / `password_hash`**: sin reset masivo, sin rehash salvo migración explícita acordada; credenciales vigentes siguen válidas post-deploy |
| **Denominación** | **`nombre`** (y equivalentes visibles: `name_user`, `pq_empresa.nombre`, nombres de rol): solo cambios de **columna** (rename/add), con **copia 1:1** del valor, nunca sustitución por defaults |
| **Permisos** | Matriz usuario–rol–empresa: mismos vínculos lógicos tras el cambio (mismos `user_id` / `rol_id` / `empresa_id` o mapeo 1:1 documentado) |
| **Prohibido** | `migrate:fresh`, truncates, seeds destructivos sobre seguridad en **preview/producción**; renumeración masiva de IDs |

Validación mínima post-cambio en Partes: conteo de filas estable, login con usuario conocido, menú y permisos equivalentes al pre-deploy.

### Criterios de aceptación preliminares

- [ ] **CA-FW-01** Documento SPEC (Framework) fija contrato único o dual explícito (`single` / `multi`) para las cinco entidades.
- [ ] **CA-FW-02** `paqsuite:installation:update` en instalación **MONO** de Partes **no falla** por columnas Tango inexistentes.
- [ ] **CA-FW-03** SP de admin empresas/seguridad invocados por SDK y host comparten **misma familia de nombres** o adapter documentado sin `DROP` cruzado.
- [ ] **CA-FW-04** Manifiesto permite al host **omitir o sustituir** pasos Framework incompatibles con `single`.
- [ ] **CA-FW-05** Smoke post-deploy: migrate + installation update + `deploy-sp` + login + menú + ABM empresas (MONO). *(lado host cubierto en CA-H01…H03; contrato Framework abierto)*
- [x] **CA-FW-06** Host Partes actualizado (migración/SP/manifiesto) según guía del release Framework. *(omit + pin; Parte I 06/11/2026)*
- [x] **CA-FW-07** En Partes, migraciones de adopción **preservan** `id`, `codigo`, `nombre` y hashes de contraseña; smoke de login y permisos sin pérdida de accesos.

### Derivación SDD

*Procesado* (Parte G 30/10/2026) → Framework ([repo `PaqSuite-IA-FRAMEWORK`](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK)): [SPEC-001-06-update](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/05-open-spec/updates/001-Generalidades/SPEC-001-06-update-cc-pq-9-2026-10-30-seguridad-mono-multi.md) · [SPEC-001-34-update](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/05-open-spec/updates/001-Generalidades/SPEC-001-34-update-cc-pq-9-2026-10-30-install-single-tenancy.md) · [HU-GEN-06-update](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/03-historias-usuario/updates/001-Generalidades/HU-GEN-06-seguridad-mono-multi-update.md) · [HU-GEN-34-update](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/03-historias-usuario/updates/001-Generalidades/HU-GEN-34-install-single-tenancy-update.md) · [TR-GEN-06-update](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/04-tareas/updates/001-Generalidades/TR-GEN-06-seguridad-mono-multi-update.md) · [TR-GEN-34-update](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/04-tareas/updates/001-Generalidades/TR-GEN-34-install-single-tenancy-update.md)

**Parte I 06/11/2026 — host PARTES Finalizado** → [TR-adopcion-host CC #9](../04-tareas/001-Generalidades/TR-adopcion-host-cc-pq-9-seguridad-mono-multi.md) (omit `fw-sp-pq_sp_admin_empresa_tango_dictionary` + pin `1.3.18-beta.24`). CA-FW-01…07 siguen en Framework.

---

## Control de Calidad #8

### Referencia del control

| Campo | Valor |
|-------|--------|
| **Fecha** | 25/10/2026 |
| **Responsable** | Pablo Quarracino (PQ) |
| **Estado** | Especificado · **F1/F Aprobado** · **Parte I** cerrada |
| **Origen** | Prueba manual de Paquete de horas e indicación en [`18-obtencion-saldo-por-renglon.md`](../02-producto/Sistema-Partes-IA/18-obtencion-saldo-por-renglon.md) |
| **Jira** | [PIAPARTES-52](https://paqsystems.atlassian.net/browse/PIAPARTES-52) |
| **F1/F** | **Aprobado** 06/11/2026 — smoke PQ informe + rango duración |
| **Parte I** | 06/11/2026 — fusionado en SPEC/HU/TR-006 y SPEC/HU/TR-013 base; updates eliminados |

### Hallazgos

En la prueba manual del informe **Paquete de horas** se detectaron tres ajustes:

1. El rango de duración de la **carga de paquetes de horas** debe ser de **1 a 240 horas enteras, inclusive**. La definición anterior que comenzaba en 8 horas queda corregida.
2. En el informe **Paquete de horas**, los registros con `es_tarea = 0` deben distinguirse visualmente en la columna **Duración**, mediante una presentación negativa, color rojo u otro destaque equivalente.
3. La columna **Saldo** no está calculándose correctamente.

### Mejoras solicitadas

#### Carga de paquetes — duración de 1 a 240 horas

*Procesado* (Parte G 30/10/2026) · **Parte I** 06/11/2026 → [SPEC-013](../05-open-spec/100-SistemaPartes/SPEC-013-carga-paquetes-horas.md) · [HU-013](../03-historias-usuario/100-SistemaPartes/HU-013-carga-paquetes-horas.md) · [TR-013](../04-tareas/100-SistemaPartes/TR-013-carga-paquetes-horas.md)

- Ajustar el rango permitido de duración para la carga de paquetes para aceptar horas enteras de **1 a 240**, inclusive.
- Alinear validación frontend, backend/SP, Smart Capture, mensajes i18n y tests.

#### Informe Paquete de horas — destaque de paquetes

*Procesado* (Parte G 30/10/2026) · **Parte I** 06/11/2026 → [SPEC-006](../05-open-spec/100-SistemaPartes/SPEC-006-consultas-dashboard-navegacion.md) · [HU-006](../03-historias-usuario/100-SistemaPartes/HU-006-consultas-dashboard-navegacion.md) · [TR-006](../04-tareas/100-SistemaPartes/TR-006-consultas-dashboard-navegacion.md)

- Para cada fila con `es_tarea = 0`, destacar el valor de la columna **Duración**.
- El resultado puede expresarse como duración negativa y/o color rojo, siempre que sea visible y consistente en grilla, exportación si corresponde e informe.
- Las filas con `es_tarea = 1` deben conservar la presentación normal.

#### Informe Paquete de horas — saldo por renglón

*Procesado* (Parte G 30/10/2026) · fusionado Parte I en SPEC/HU/TR-006 (ítem saldo + orden fecha/id).

- Calcular el saldo acumulado por cliente y mostrarlo en la columna **Saldo**.
- Aplicar la convención indicada en [`18-obtencion-saldo-por-renglon.md`](../02-producto/Sistema-Partes-IA/18-obtencion-saldo-por-renglon.md): los registros con `es_tarea = 1` suman duración y los registros con `es_tarea = 0` restan duración.
- El saldo inicial debe considerar los movimientos anteriores al inicio del período (`fecha < @fechaDesde`) y cada renglón posterior debe continuar el acumulado del cliente.
- Definir y respetar el orden de cálculo cuando existan varias filas del mismo cliente en la misma fecha.

### Criterios de aceptación preliminares

- [x] **CA-01** La carga de paquetes acepta duraciones enteras de 1 a 240 horas y rechaza valores fuera del rango.
- [x] **CA-02** La regla de duración es consistente en UI, API/SP, Smart Capture, i18n y tests.
- [x] **CA-03** Las filas con `es_tarea = 0` muestran la duración destacada en el informe Paquete de horas.
- [x] **CA-04** Las filas con `es_tarea = 1` mantienen la presentación normal de duración.
- [x] **CA-05** El saldo inicial se obtiene sumando/restando los movimientos anteriores al período por cliente.
- [x] **CA-06** El saldo de cada renglón continúa el acumulado del cliente según `es_tarea`.
- [x] **CA-07** La solución funciona para clientes distintos sin mezclar sus saldos.

### Derivación SDD

Parte G **30/10/2026** — cola `updates/` lista para **D → E → F** (PIAPARTES-52).

Parte I **06/11/2026** — familia 006 + 013 unificada a ruta base y **Finalizado**. Smoke PQ (informe + rango duración). [D-VERIFICACION-CC-PQ-8](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-8-2026-10-25.md).

---

## Control de Calidad #7

### Referencia del control

| Campo | Valor |
|-------|--------|
| **Fecha** | 19/10/2026 |
| **Responsable** | Pablo Quarracino (PQ) |
| **Estado** | Especificado |

### Hallazgos

Envios de mails a clientes y asistentes antes dos eventos : 1) aviso desde ABM de usuarios para proveedor link del sitio y credenciales iniciales de acceso. 2) Anuncio de novedades a los clientes sobre partes ingresados por los asistentes y aprobado por el supervisor

### Errores encontrados - Mejoras solicitadas

#### Envio mail a usuario para acceder al sitio

*Cerrado* (Parte G 20/10/2026 · D/F CC #7 · refino **CC #16** · **Parte I** 07/11/2026) → [SPEC-002](../05-open-spec/100-SistemaPartes/SPEC-002-identidad-funcional-y-acceso.md) §9 · [HU-002](../03-historias-usuario/100-SistemaPartes/HU-002-identidad-funcional-y-acceso.md) · [TR-002](../04-tareas/100-SistemaPartes/TR-002-identidad-funcional-y-acceso.md) §13

en el Abm de Usuarios, agregar un botón "Notificación", por el cual :
- se envia un mail al usuario (en ALTA; se habilita después de haber ingresado un mail)
- EL mismo notifica en Asunto : Codigo de la Empresa y algo así como " - ingreso a nuestro sistema de Partes de Atención".
- En el cuerpo del mensaje, hacer mención que se ofrece al receptor el link para poder controlar los servicios que se prestaron a su empresa, aclarando el link de acceso (hipervínculo para eso), y las credenciales de acceso : usuario y contraseña
- La contraseña se define en el momento con un número random que cumpla con las normas de seguridad parametrizadas (simple o segura, longitud de la clave)
- se graba en el usuario que es el primer login (para que lo modifique en el proximo acceso)

#### Envio mail a clientes para informar existencia de novedades

*Procesado* (Parte G 20/10/2026) · refino **CC #15** · **Parte I** 04/11/2026 → [SPEC-005](../05-open-spec/100-SistemaPartes/SPEC-005-supervision-proceso-masivo.md) §4.7 · [HU-005](../03-historias-usuario/100-SistemaPartes/HU-005-supervision-proceso-masivo.md) · [TR-005](../04-tareas/100-SistemaPartes/TR-005-supervision-proceso-masivo.md)

En el proceso de "Partes Masivos":
- habilitar un ícono con la imagen de mail, y tooltip "Informar a clientes", con el cual.
- se determinan todos los clientes que figuran en la grilla en ese momento y que tengan asociado un código/usuario de la tabla `USERS` (`PQ_PARTES_CLIENTES.user_id`).
- ese usuario debe estar **activo** (usable: activo y no inhabilitado) y tener **mail en `USERS`**.
- enviar el aviso a **`users.email`** de cada usuario recolectado (destinatarios únicos). **No** usar el mail que eventualmente figure en el maestro cliente (`PQ_PARTES_CLIENTES.email`).
- Asunto : Codigo de la empresa y algo así como : "Existen novedades de atención a su empresa".
- Mensaje : informar que hubo novedades de servicios prestados en el periodod (desde y hasta con se filtró el procesó), recordando la URL de aviso y el codigo de usuario para acceder, y que si no recuerda su contraseña podrá solicitar una nueva en el login.

> **Corrección conceptual (04/11/2026):** el destinatario del aviso es siempre `users.email` del usuario vinculado al cliente; nunca `PQ_PARTES_CLIENTES.email`.

---

## Control de Calidad #6

### Referencia del control

| Campo | Valor |
|-------|--------|
| **Fecha** | 11/10/2026 |
| **Responsable** | Pablo Quarracino (PQ) |
| **Estado** | Especificado |
| **F1/F** | PA-01…14: F Aprobado (PA-03/04/14: 12/10/2026). |
| **Parte I** | PA-01 (012); PA-02…14 unificados en SPEC/HU/TR-002 originales. Updates 002 **eliminados** 12/10/2026. |
| **Cierre updates** | Familia 002 **Finalizado**. F1+F+I 12/10/2026. |
| **Origen** | [deuda-cableado-sdk-por-gen.md](../06-operacion/deuda-cableado-sdk-por-gen.md) · relevamiento Framework 11/10/2026 |
| **Pin de referencia** | Histórico relevamiento 2026-10: **2.4.29-beta.1** / **1.3.15-beta.1**. **Pin vigente en repo (2026-11):** **2.4.30-beta.9** · **1.3.18-beta.24** (`ritual-bump-sdk.md`). |

### Hallazgos

Cerrar la **deuda de cableado SDK** del host Partes-Atención: mala invocación de exports GEN listos, forks de pantallas/motores que el SDK ya exporta, o contratos que el SDK ya cubre (headers, cliente, envelope, tema, i18n GEN).

**Fuera de alcance de este control:** pantallas de dominio (carga diaria, maestros, informes); gaps de producto no ofrecidos (GEN-13, GEN-17, GEN-23, GEN-32).

**Qué no pedir (ya está bien):** `registerGridI18nResources`; `MenuSidebar` con `t`/`locale`/`labels`/`openInNewTab`/`onItemsLoaded`; `UserAvatarMenu`; `DashboardContainer`; `EmpresaSelectorPage`; `ParametrosGeneralesPage`; `ProcessDataGrid` (salvo permisos); `ConsultaGrillaPivotShell`; `ExcelImportToolbar`; `SmartCapturePanel`; `ChatAssistantPage`; `LlmPreferencesPanel`; `ShellLayout` + CSS SDK; `EmpresasAdminPage` con `tenancyMode="single"` y preview sin reload.

**Criterio de aceptación (por ítem, al resolver vía SDD):** se invoca el **export** del SDK (sin pantalla/motor GEN duplicado); i18n GEN con `register*I18nResources` y el mismo namespace (sin JSON/mapper host de las mismas claves); envelope `{ error: 0, respuesta, resultado }`; `bootstrapClienteFromWindow` antes del Router y headers con `buildPlatformHeaders`; smoke login + una pantalla GEN tocada (empresas o usuarios/permisos) en ES y EN/FR.

**Orden sugerido de resolución (Parte G / D):** P0 PA-02 → P1 GEN-06 (PA-03, PA-04, PA-05, PA-06, PA-14) → P1 GEN-19 (PA-09, PA-10, PA-08) → P1 GEN-07 PA-07 → P2 PA-11, PA-12, PA-13 → GEN-35 PA-01 al pasar de labo a Cloudsmith en CI/Forge.

*Procesado* (Parte G 11/10/2026) → [SPEC-002](../05-open-spec/001-Generalidades/SPEC-002-adopcion-cableado-sdk.md) · [HU-002](../03-historias-usuario/001-Generalidades/HU-002-adopcion-cableado-sdk.md) · [TR-002](../04-tareas/001-Generalidades/TR-002-adopcion-cableado-sdk.md) · PA-01 **F+I** → [SPEC-012](../05-open-spec/100-SistemaPartes/SPEC-012-adopcion-gen-35-cloudsmith.md)

### Errores encontrados - Mejoras solicitadas

#### GEN-20 — Envelope API (PA-02, P0)

*Procesado* (Parte G 11/10/2026) → [SPEC-002](../05-open-spec/001-Generalidades/SPEC-002-adopcion-cableado-sdk.md) · [HU-002](../03-historias-usuario/001-Generalidades/HU-002-adopcion-cableado-sdk.md) · [TR-002](../04-tareas/001-Generalidades/TR-002-adopcion-cableado-sdk.md)

- `ApiEnvelope::ok` serializa `'error' => null`. Contrato SDK: `'error' => 0` y `resultado` objeto, no `null`. Rompe clientes que usan `isEnvelope` / `error === 0`.
- Dónde: `backend/app/Support/ApiEnvelope.php`, `AuthController.php`.
- Pedido: eliminar `ApiEnvelope` o alinearlo a `PaqSuite\LaravelCore` `ApiResponse`. Auth (y status) deben usar el envelope canónico.

#### GEN-06 — Seguridad admin (PA-03, PA-04, PA-05, PA-06, PA-14)

*Procesado* (Parte G 11/10/2026) → [SPEC-002](../05-open-spec/001-Generalidades/SPEC-002-adopcion-cableado-sdk.md) · [HU-002](../03-historias-usuario/001-Generalidades/HU-002-adopcion-cableado-sdk.md) · [TR-002](../04-tareas/001-Generalidades/TR-002-adopcion-cableado-sdk.md) · regla 44 / 36

- **PA-03 P1:** el SDK exporta `UsuariosAdminPage`; el host reimplementa listado, popup, alta/edición e inhabilitación (`UsuariosAdminPage.tsx`). Pedido: wrapper fino del export SDK. Dominio solo: token, `platform`, permisos, menú.
- **PA-04 P1:** el SDK exporta `PermisosAdminPage`; el host monta tres `DataGrid` DX y lógica batch propia (`PermisosAdminPage.tsx`). Pedido: montar `PermisosAdminPage` del SDK. No DataGrid crudo de proceso.
- **PA-05 P1:** wrapper de empresas **no pasa** `i18nNamespace="common"` (init usa `defaultNS: 'common'`). Pasa `t={translateSdk}` (`securityEmpresasSdkI18n`) **y** `registerEmpresasAdminI18nResources` **y** `empresasAdminHostFallback` con overwrite. Triple fuente de `admin.empresas.*` / `appearance.paqsuite.*`. Pedido: `registerEmpresasAdminI18nResources(i18n, 'common')` + `i18nNamespace="common"`. Quitar mapper y fallback host de claves GEN.
- **PA-06 P1:** `SecurityRolesPage` recibe `t` que mapea a claves host. **No** se llama `registerSecurityRolesI18nResources`. Pedido: registrar recursos SDK y no mapear claves GEN.
- **PA-14 P2:** existen `registerUsuariosAdminI18nResources` / `registerPermisosAdminI18nResources`; el host no los registra (coherente con el fork de pantallas). Pedido: cerrar junto con PA-03 / PA-04.

#### GEN-07 + GEN-02 — Menú / i18n GEN (PA-07, PA-11)

*Procesado* (Parte G 11/10/2026) → [SPEC-002](../05-open-spec/001-Generalidades/SPEC-002-adopcion-cableado-sdk.md) · [HU-002](../03-historias-usuario/001-Generalidades/HU-002-adopcion-cableado-sdk.md) · [TR-002](../04-tareas/001-Generalidades/TR-002-adopcion-cableado-sdk.md)

- **PA-07 P1:** `shellI18n.ts` duplica chrome `menu.*`. Pedido: labels del sidebar vía `t('menu.*')` / helper SDK (`menuSidebarLabelsFromT`). Catálogo host solo claves **producto**.
- **PA-11 P2:** `main.tsx` hace `syncDevExtremeLocale('es')` y `i18n.ts` sincroniza `getGuestLocale()`. Arranque EN/FR puede pintar DX en ES un tick. Pedido: un solo `syncDevExtremeLocale` con el locale real (guest/sesión), no forzar `'es'` al boot.

#### GEN-19 — Shell / tenancy / tema / `{cliente}` (PA-08, PA-09, PA-10)

*Procesado* (Parte G 11/10/2026) → [SPEC-002](../05-open-spec/001-Generalidades/SPEC-002-adopcion-cableado-sdk.md) · [HU-002](../03-historias-usuario/001-Generalidades/HU-002-adopcion-cableado-sdk.md) · [TR-002](../04-tareas/001-Generalidades/TR-002-adopcion-cableado-sdk.md) · regla 34

- **PA-08 P1:** con pin ≥ 2.4.20 el SDK exporta `normalizeThemeFromApi`, `mapThemeForApiPersistence`, `paqsuiteDxStockBridge`, `useEmpresaAppearanceBridge`. El host mantiene `sdkEmpresaThemeCompat.ts` y switcher DX propio. Pedido: un solo puente SDK. Preview/restore sin reload de página.
- **PA-09 P1:** `main.tsx` llama `bootstrapPlatformCliente()` **antes** del Router (orden OK) pero **no** `bootstrapClienteFromWindow`. Reimplementa query/cookie/session/Vercel/landing. Pedido: delegar a `bootstrapClienteFromWindow`. Conservar wrap de landing Vercel **solo** si el SoT de resolución host lo admite.
- **PA-10 P1:** `buildAuthPlatformHeaders()` arma `{ cliente, companyId, tenancy }` a mano. Pedido: usar `buildPlatformHeaders`. MONO: `X-Paq-Cliente` ≠ id de empresa.

#### GEN-04 — Auth / cambio de clave (PA-12, P2)

*Procesado* (Parte G 11/10/2026) → [SPEC-002](../05-open-spec/001-Generalidades/SPEC-002-adopcion-cableado-sdk.md) · [HU-002](../03-historias-usuario/001-Generalidades/HU-002-adopcion-cableado-sdk.md) · [TR-002](../04-tareas/001-Generalidades/TR-002-adopcion-cableado-sdk.md)

- `ChangePasswordPage` sin `AuthCardLayout` / `AuthPageLayout`, literales en español.
- Pedido: layouts SDK + i18n (mismo patrón que login/forgot/reset, que ya están bien).

#### GEN-01 — Layouts de proceso (PA-13, P2)

*Procesado* (Parte G 11/10/2026) → [SPEC-002](../05-open-spec/001-Generalidades/SPEC-002-adopcion-cableado-sdk.md) · [HU-002](../03-historias-usuario/001-Generalidades/HU-002-adopcion-cableado-sdk.md) · [TR-002](../04-tareas/001-Generalidades/TR-002-adopcion-cableado-sdk.md)

- Procesos de dominio no usan `ProcessPageLayout` (div/h2 propios) en varias páginas `features/partes/**`.
- Pedido: adoptar `ProcessPageLayout`. Título desde menú localizado (`resolveMenuCaption`) o `t()` de producto — no literal ES.

#### GEN-35 — Distribución SDK (PA-01, lab / ops)

*Procesado* (Parte G 11/10/2026) · **F+I 11/10/2026** → [SPEC-012](../05-open-spec/100-SistemaPartes/SPEC-012-adopcion-gen-35-cloudsmith.md) · [HU-012](../03-historias-usuario/100-SistemaPartes/HU-012-adopcion-gen-35-cloudsmith.md) · [TR-012](../04-tareas/100-SistemaPartes/TR-012-adopcion-gen-35-cloudsmith.md) · [F PA-01](../04-tareas/100-SistemaPartes/F-TR-012-adopcion-gen-35-cloudsmith-PA-01.md)

**F+I 11/10/2026:** path quitado; lock Cloudsmith `/basic/`; Forge rechaza path/Satis. F: [F PA-01](../04-tareas/100-SistemaPartes/F-TR-012-adopcion-gen-35-cloudsmith-PA-01.md) **Aprobado con observaciones**. SPEC/HU/TR-012-update fusionados en originales (**Finalizado**). El ítem #6 de la tabla sigue abierto por PA-02…PA-14.

---

## Control de Calidad #5

### Referencia del control

| Campo | Valor |
|-------|--------|
| **Fecha** | 05/10/2026 |
| **Responsable** | Pablo Quarracino (PQ) |
| **Estado** | Especificado |
| **F1/F** | Aprobado 11/10/2026 → [D-VERIFICACION](../04-tareas/updates/001-Generalidades/D-VERIFICACION-CC-PQ-05-2026-10-05.md) |
| **Parte I** | Unificado 11/10/2026 → originales [SPEC/HU/TR-001](../05-open-spec/001-Generalidades/SPEC-001-ui-errores-validacion-contexto-carga.md) |
| **Cierre updates** | 11/10/2026 — Parte I ejecutada; originales en **Finalizado** |

### Hallazgos

Alta de usuario (ABM Usuarios): si la contraseña no cumple la política, el mensaje aparece como texto en la **pantalla principal** (bajo el título), no dentro del modal «Nuevo usuario».

*Procesado* (unificado Parte I 11/10/2026) → [SPEC-001](../05-open-spec/001-Generalidades/SPEC-001-ui-errores-validacion-contexto-carga.md) · [HU-001](../03-historias-usuario/001-Generalidades/HU-001-ui-errores-validacion-contexto-carga.md) · [TR-001](../04-tareas/001-Generalidades/TR-001-ui-errores-validacion-contexto-carga.md) · Regla BASE [36-ui-errores-validacion-contexto-carga](../../.cursor/rules/base/20-frontend/36-ui-errores-validacion-contexto-carga.mdc)

### Errores encontrados - Mejoras solicitadas

#### ABM Usuarios (GEN seguridad)

- Los errores de validación al guardar deben mostrarse **en el modal de carga** o en un **popup modal**, no en el layout de la página de fondo.
- Aplicar el mismo criterio a **todos los procesos de carga en modal** del producto (regla transversal).

---

## Control de Calidad #4

### Referencia del control

| Campo | Valor |
|-------|--------|
| **Fecha** | 04/10/2026 |
| **Responsable** | Pablo Quarracino (PQ) |
| **Estado** | Especificado |
| **F1/F** | Aprobado 11/10/2026 → [D-VERIFICACION](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-04-2026-10-04.md) |
| **Parte I** | Unificado 11/10/2026 → originales [SPEC/HU/TR-003](../05-open-spec/100-SistemaPartes/SPEC-003-maestros-y-catalogos.md), [006](../05-open-spec/100-SistemaPartes/SPEC-006-consultas-dashboard-navegacion.md) |
| **Cierre updates** | 11/10/2026 — Parte I ejecutada; originales en **Finalizado** |

### Hallazgos

Mejoras y correcciones tras control de calidad manual y completo

*Procesado* (unificado Parte I 11/10/2026) → [SPEC-003](../05-open-spec/100-SistemaPartes/SPEC-003-maestros-y-catalogos.md) · [HU-003](../03-historias-usuario/100-SistemaPartes/HU-003-maestros-y-catalogos.md) · [TR-003](../04-tareas/100-SistemaPartes/TR-003-maestros-y-catalogos.md) · [SPEC-006](../05-open-spec/100-SistemaPartes/SPEC-006-consultas-dashboard-navegacion.md) · [HU-006](../03-historias-usuario/100-SistemaPartes/HU-006-consultas-dashboard-navegacion.md) · [TR-006](../04-tareas/100-SistemaPartes/TR-006-consultas-dashboard-navegacion.md)

### Errores encontrados - Mejoras solicitadas

#### ABM Asistentes

*Procesado* (unificado Parte I 11/10/2026) → [SPEC-003](../05-open-spec/100-SistemaPartes/SPEC-003-maestros-y-catalogos.md) · [HU-003](../03-historias-usuario/100-SistemaPartes/HU-003-maestros-y-catalogos.md) · [TR-003](../04-tareas/100-SistemaPartes/TR-003-maestros-y-catalogos.md)

- No aparece el codigo de usuario asociado.
- Verificar que no se duplique el usuario asignado. (ni en asistente ni en clientes)
- limitar la lista de usuario a elegir, a los activos, habilitados y no asignados previamente.

#### ABM Clientes

*Procesado* (unificado Parte I 11/10/2026) → [SPEC-003](../05-open-spec/100-SistemaPartes/SPEC-003-maestros-y-catalogos.md) · [HU-003](../03-historias-usuario/100-SistemaPartes/HU-003-maestros-y-catalogos.md) · [TR-003](../04-tareas/100-SistemaPartes/TR-003-maestros-y-catalogos.md)

- Verificar que no se duplique el usuario asignado. (ni en asistente ni en clientes)
- limitar la lista de usuario a elegir, a los activos, habilitados y no asignados previamente.

#### Paquete de Horas

*Procesado* (unificado Parte I 11/10/2026) → [SPEC-006](../05-open-spec/100-SistemaPartes/SPEC-006-consultas-dashboard-navegacion.md) · [HU-006](../03-historias-usuario/100-SistemaPartes/HU-006-consultas-dashboard-navegacion.md) · [TR-006](../04-tareas/100-SistemaPartes/TR-006-consultas-dashboard-navegacion.md)

-  Agregar filtro "Tipo de Cliente".
- Agregar columna "Tipo de Cliente" (codigo y descripcion)

---

## Control de Calidad #3

### Referencia del control

| Campo | Valor |
|-------|--------|
| **Fecha** | 09/08/2026 |
| **Responsable** | Pablo Quarracino (PQ) |
| **Estado** | Especificado |
| **F1/F** | Aprobado 16/09/2026 → [D-VERIFICACION](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-03-2026-09-16.md) |
| **Parte I** | Unificado 16/09/2026 → originales [SPEC/HU/TR-004](../05-open-spec/100-SistemaPartes/SPEC-004-operacion-carga-diaria.md), [005](../05-open-spec/100-SistemaPartes/SPEC-005-supervision-proceso-masivo.md), [010](../05-open-spec/100-SistemaPartes/SPEC-010-smart-capture-carga-diaria.md) |
| **Cierre updates** | 16/09/2026 — Parte I ejecutada; originales en **Finalizado** |

### Hallazgos

Mejoras y correcciones tras pruebas manuales

*Procesado* (unificado Parte I 16/09/2026) → [SPEC-004](../05-open-spec/100-SistemaPartes/SPEC-004-operacion-carga-diaria.md) · [HU-004](../03-historias-usuario/100-SistemaPartes/HU-004-operacion-carga-diaria.md) · [TR-004](../04-tareas/100-SistemaPartes/TR-004-operacion-carga-diaria.md) · [SPEC-005](../05-open-spec/100-SistemaPartes/SPEC-005-supervision-proceso-masivo.md) · [HU-005](../03-historias-usuario/100-SistemaPartes/HU-005-supervision-proceso-masivo.md) · [TR-005](../04-tareas/100-SistemaPartes/TR-005-supervision-proceso-masivo.md) · [SPEC-010](../05-open-spec/100-SistemaPartes/SPEC-010-smart-capture-carga-diaria.md) · [HU-010](../03-historias-usuario/100-SistemaPartes/HU-010-smart-capture-carga-diaria.md) · [TR-010](../04-tareas/100-SistemaPartes/TR-010-smart-capture-carga-diaria.md)

### Errores encontrados - Mejoras solicitadas

#### proceso masivo : tildo fila y se borra el tilde

*Procesado* (unificado Parte I) → [HU-005](../03-historias-usuario/100-SistemaPartes/HU-005-supervision-proceso-masivo.md) · [TR-005](../04-tareas/100-SistemaPartes/TR-005-supervision-proceso-masivo.md) (sin SPEC-update: bug vs SPEC-005 §4.3)

- si en la grilla tildo registros para procesarlos masivamente (incluso el tilde que marca todos los registros), se borran inmediatamente.

#### Carga Diaria : Mostrar (agregado) duración en formato decimal

*Procesado* (unificado Parte I) → [SPEC-004](../05-open-spec/100-SistemaPartes/SPEC-004-operacion-carga-diaria.md) · [HU-004](../03-historias-usuario/100-SistemaPartes/HU-004-operacion-carga-diaria.md) · [TR-004](../04-tareas/100-SistemaPartes/TR-004-operacion-carga-diaria.md)

- en la grilla de carga diaria, (que además sea exportable a Excel), expresar también la duración en formato decimal (mm/60). Ejemplos : 02:15 -> 2.25, 15:30 -> 15.5, 14.45 -> 14.75

#### Plantillas de grillas : diseños de otros usuarios.

*Procesado* (unificado Parte I) → [SPEC-004](../05-open-spec/100-SistemaPartes/SPEC-004-operacion-carga-diaria.md) · [HU-004](../03-historias-usuario/100-SistemaPartes/HU-004-operacion-carga-diaria.md) · [TR-004](../04-tareas/100-SistemaPartes/TR-004-operacion-carga-diaria.md) (GEN-11 compartido; **no** hay parámetro para ocultar ajenas)

- Dos usuarios que guardan plantillas personalizadas de grillas, sólo ven las suyas, no las de otros usuarios. desconozco si hay un atributo en la instalación o en parámetros generales para optar por verlos o no. Ocurre al menos en Cargas de Partes Diarios.

#### Cargas de Partes Diarios - Implementar IA

*Procesado* (unificado Parte I) → [SPEC-010](../05-open-spec/100-SistemaPartes/SPEC-010-smart-capture-carga-diaria.md) · [HU-010](../03-historias-usuario/100-SistemaPartes/HU-010-smart-capture-carga-diaria.md) · [TR-010](../04-tareas/100-SistemaPartes/TR-010-smart-capture-carga-diaria.md) · F1/F → [D-VERIFICACION](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-03-2026-09-16.md) (slice IA: [D-VERIFICACION-TR-010](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-TR-010-update-CC-PQ-03-2026-09-16.md))

- implementar bien la asistencia IA. cargo la información, pero no actualiza los datos en los controles. (Ver imagen CC#3-PQ-2026-09-16.png)

#### Cargas de Partes Diarios - inicializar tipo de tarea

*Procesado* (unificado Parte I) → [HU-004](../03-historias-usuario/100-SistemaPartes/HU-004-operacion-carga-diaria.md) · [TR-004](../04-tareas/100-SistemaPartes/TR-004-operacion-carga-diaria.md) (sin cambio SPEC: ya está en SPEC-004 §4.4)

- al generar un parte nuevo, no aparece en Tipo de Tarea por defecto el registro marcado como tal.



---

## Control de Calidad #2

### Referencia del control

| Campo | Valor |
|-------|--------|
| **Fecha** | 01/08/2026 |
| **Responsable** | Pablo Quarracino (PQ) |
| **Estado** | Especificado |
| **F1/F** | Aprobado 01/08/2026 → [D-VERIFICACION-CC-PQ-02](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-02-2026-08-01.md) |
| **Parte I** | Unificado 01/08/2026 → originales [SPEC/HU/TR-001](../05-open-spec/100-SistemaPartes/SPEC-001-modelo-datos-modulo.md), [003](../05-open-spec/100-SistemaPartes/SPEC-003-maestros-y-catalogos.md), [006](../05-open-spec/100-SistemaPartes/SPEC-006-consultas-dashboard-navegacion.md) |

### Hallazgos

Incorporar en los clientes dos atributos referidos al sistema ERP, para obtener informes para facturación.

*Procesado* (unificado Parte I) → [SPEC-001](../05-open-spec/100-SistemaPartes/SPEC-001-modelo-datos-modulo.md) · [HU-001](../03-historias-usuario/100-SistemaPartes/HU-001-modelo-datos-modulo.md) · [TR-001](../04-tareas/100-SistemaPartes/TR-001-modelo-datos-modulo.md) · [SPEC-003](../05-open-spec/100-SistemaPartes/SPEC-003-maestros-y-catalogos.md) · [HU-003](../03-historias-usuario/100-SistemaPartes/HU-003-maestros-y-catalogos.md) · [TR-003](../04-tareas/100-SistemaPartes/TR-003-maestros-y-catalogos.md)

### Errores encontrados - Mejoras solicitadas

#### Agregar atributo al maestro de Clientes

*Procesado* (unificado Parte I) → [SPEC-001](../05-open-spec/100-SistemaPartes/SPEC-001-modelo-datos-modulo.md) · [HU-001](../03-historias-usuario/100-SistemaPartes/HU-001-modelo-datos-modulo.md) · [TR-001](../04-tareas/100-SistemaPartes/TR-001-modelo-datos-modulo.md) · [SPEC-003](../05-open-spec/100-SistemaPartes/SPEC-003-maestros-y-catalogos.md) · [HU-003](../03-historias-usuario/100-SistemaPartes/HU-003-maestros-y-catalogos.md) · [TR-003](../04-tareas/100-SistemaPartes/TR-003-maestros-y-catalogos.md)

Agregar dos atributos Erp_Cliente y Erp_Articulo, string de 15 caracteres cada uno, para poder referenciar atributos del ERP con el cual después se puedan hacer informes de facturación.

#### Incorporar Atributos a Informes

*Procesado* (unificado Parte I) → [SPEC-006](../05-open-spec/100-SistemaPartes/SPEC-006-consultas-dashboard-navegacion.md) · [HU-006](../03-historias-usuario/100-SistemaPartes/HU-006-consultas-dashboard-navegacion.md) · [TR-006](../04-tareas/100-SistemaPartes/TR-006-consultas-dashboard-navegacion.md)

Incorporar ambos atributos en la consulta detallada y la consulta agrupada, tango en la grilla como en el pivot.


---

## Control de Calidad #1

### Referencia del control

| Campo | Valor |
|-------|--------|
| **Fecha** | 31/07/2026 |
| **Responsable** | Pablo Quarracino (PQ) |
| **Estado** | Especificado |
| **F1/F** | Aprobado 01/08/2026 → [D-VERIFICACION-CC-PQ-01](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-01-2026-07-31.md) |
| **Parte I** | Unificado 01/08/2026 → originales [SPEC/HU/TR-001](../05-open-spec/100-SistemaPartes/SPEC-001-modelo-datos-modulo.md), [004](../05-open-spec/100-SistemaPartes/SPEC-004-operacion-carga-diaria.md), [005](../05-open-spec/100-SistemaPartes/SPEC-005-supervision-proceso-masivo.md), [006](../05-open-spec/100-SistemaPartes/SPEC-006-consultas-dashboard-navegacion.md) |

### Hallazgos

Poder llevar una cuenta corriente de horas para aquellos clientes que abonan por paquete anticipado

*Procesado* (unificado Parte I) → [SPEC-006](../05-open-spec/100-SistemaPartes/SPEC-006-consultas-dashboard-navegacion.md) · [HU-006](../03-historias-usuario/100-SistemaPartes/HU-006-consultas-dashboard-navegacion.md) · [TR-006](../04-tareas/100-SistemaPartes/TR-006-consultas-dashboard-navegacion.md) (incluido en rehacer Paquete de Horas)

### Errores encontrados - Mejoras solicitadas

#### Agregar atributo booleano "EsTarea"

*Procesado* (unificado Parte I) → [SPEC-001](../05-open-spec/100-SistemaPartes/SPEC-001-modelo-datos-modulo.md) · [HU-001](../03-historias-usuario/100-SistemaPartes/HU-001-modelo-datos-modulo.md) · [TR-001](../04-tareas/100-SistemaPartes/TR-001-modelo-datos-modulo.md)

Agregar en la tabla de tareas un atributo booleano denominado "EsTarea"
True : es una tarea (cargada del proceso "Carga de Partes").
False : Es una compra de horas (en un proceso a definir)

#### Carga de Partes y Proceso Masivo - Asignar True a "EsTarea"

*Procesado* (unificado Parte I) → [SPEC-004](../05-open-spec/100-SistemaPartes/SPEC-004-operacion-carga-diaria.md) · [HU-004](../03-historias-usuario/100-SistemaPartes/HU-004-operacion-carga-diaria.md) · [TR-004](../04-tareas/100-SistemaPartes/TR-004-operacion-carga-diaria.md) · [SPEC-005](../05-open-spec/100-SistemaPartes/SPEC-005-supervision-proceso-masivo.md) · [HU-005](../03-historias-usuario/100-SistemaPartes/HU-005-supervision-proceso-masivo.md) · [TR-005](../04-tareas/100-SistemaPartes/TR-005-supervision-proceso-masivo.md)

- Solo traer registros donde este atributo es "true"
- Al grabar un parte (nuevo/Edicion), asignar "true" a este atributo

#### Informes "Carga detallada" y "Carga agrupada" y Dashboard

*Procesado* (unificado Parte I) → [SPEC-006](../05-open-spec/100-SistemaPartes/SPEC-006-consultas-dashboard-navegacion.md) · [HU-006](../03-historias-usuario/100-SistemaPartes/HU-006-consultas-dashboard-navegacion.md) · [TR-006](../04-tareas/100-SistemaPartes/TR-006-consultas-dashboard-navegacion.md)

- Filtrar los registros para que consideren unicamente los que este atributo es "true"

#### Informe "Paquete de Horas" : Rehacer

*Procesado* (unificado Parte I) → [SPEC-006](../05-open-spec/100-SistemaPartes/SPEC-006-consultas-dashboard-navegacion.md) · [HU-006](../03-historias-usuario/100-SistemaPartes/HU-006-consultas-dashboard-navegacion.md) · [TR-006](../04-tareas/100-SistemaPartes/TR-006-consultas-dashboard-navegacion.md)

el objetivo de este informe es poder llevar una cuenta corriente de horas para aquellos clientes que contratan paquetes de horas anticipadas
este informe debe ser tipo grilla/pivot con las siguientes características:
- seleccionar como filtros fecha desde, fecha hasta, cliente (cuando el usuario es asistente o supervisor).
- presentar los mismos atributos que "Carga Detallada".
- este informe NO debe filtrar por el campo "Estarea"
- debe agregar un registro "Saldo inicial" con la suma/resta de minutos hasta la fecha desde solicitada (exclusive). Si "Estarea"=true, suma, si es false, resta.
- agregar una columna Saldo, donde en el primer registro "saldo inicial" se coloca la sumatoria antedicha, y cada registro agrega el saldo anterior más sus minutos (sumando/restando)
- en el PIVOT, no incluir este atributo de Saldo.
