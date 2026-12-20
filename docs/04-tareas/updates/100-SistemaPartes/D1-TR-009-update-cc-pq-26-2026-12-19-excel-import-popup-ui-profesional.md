# Plan de implementación (D1) — TR-009-update CC PQ #26

| Campo | Valor |
|-------|-------|
| TR | [TR-009-update-cc-pq-26](./TR-009-update-cc-pq-26-2026-12-19-excel-import-popup-ui-profesional.md) |
| Fecha plan | 19/12/2026 |
| Jira | Task [PIAPARTES-101](https://paqsystems.atlassian.net/browse/PIAPARTES-101) |

## Tipo de trabajo

**Update** (CC #26) — adopción GEN-14 + cambio SDK **Framework**. Sin BD ni API Partes.

## Alcance entendido

Alinear los **tres** `Popup` de `ExcelImportModal` (GEN-14) con el patrón UI profesional ya usado en guardar plantilla de grilla (`pqProcessMessagePopup` + `--accentTitle` + `pqProcessMessagePopup__actions` + `DialogActionButton`). El i18n y la lógica de importación no cambian (CC #25 cerrado). Partes solo consume pin publicado y hace humo CA-26.

## Artefacto gobernante

1. [SPEC-009-update-cc-pq-26](../../05-open-spec/updates/100-SistemaPartes/SPEC-009-update-cc-pq-26-2026-12-19-excel-import-popup-ui-profesional.md)  
2. [HU-009-update-cc-pq-26](../../03-historias-usuario/updates/100-SistemaPartes/HU-009-update-cc-pq-26-2026-12-19-excel-import-popup-ui-profesional.md)  
3. [CC #26](../../../00-ControlCalidad/00-ControlCalidad-PQ.md#control-de-calidad-26)

## Fuentes leídas

| Fuente | Uso |
|--------|-----|
| `node_modules/@paqsuite/react-core/src/features/excelImport/ExcelImportModal.tsx` (pin **2.4.30-beta.53**) | Estado actual: ventana 1 ya usa `DialogActionButton` pero **sin** `wrapperAttr` popup; ventanas 2–3 usan `Button` outlined |
| `…/ui/grid/GridLayoutsToolbarControls.tsx` | Patrón referencia (wrapper + body + actions) |
| `…/ui/professional/paqsuite-framework.css` § `pqProcessMessagePopup` | Cabecera acento + estilos `pqDialogAction` |
| `…/ui/shell/shellLayout.css` § `[data-testid="excelImport.modal"]` | Estilos **dominio** drop zone / nota (mantener; extender selectores si hace falta a `formatPopup` / `dataPopup`) |
| Regla host **47** / **19** | Sin CSS fork en Partes |

## Matriz CA-26 → entregables

| CA | Qué debe quedar verdadero | Entrega principal |
|----|---------------------------|-------------------|
| **CA-26-01** | Cabecera banda `--ps-primary` en import + errores | `wrapperAttr.class` en los 3 `Popup` |
| **CA-26-02** | Cerrar suave · Validar intermedio · Procesar primario | `DialogActionButton` + clases/estilos diferenciados en pie ventana 1 (ver § Riesgo jerarquía) |
| **CA-26-03** | Cabecera ventana 2 + Exportar intermedio · Volver suave | Sustituir `Button` por `DialogActionButton`; `pqProcessMessagePopup__actions` |
| **CA-26-03b** | Humo visual 2 apariencias | Manual Partes (no automatizable mínimo en D) |
| **CA-26-04** | Popup formato: cabecera + Volver suave | Mismo patrón que ventana 2 (un botón) |
| **CA-26-05** | Sin CSS Partes en `.dx-popup-title` | Verificar diff Partes = solo bump |
| **CA-26-06** | Humo + GEN-101 #10 | Manual Partes + checklist PW si aplica |

## Impacto esperado

| Capa | Impacto |
|------|---------|
| **DB** | Ninguno |
| **Backend Partes** | Ninguno |
| **Framework `react-core`** | **Must** — `ExcelImportModal.tsx`, posible ajuste `paqsuite-framework.css` (jerarquía 3 botones), posible extensión `shellLayout.css` selectores `excelImport.*` popup |
| **Frontend Partes** | `package.json` + lock bump; ritual bump **43** si release toca exports i18n |
| **Tests SDK** | Nuevo o ampliado test de render (wrapper classes + `pqDialogAction` en 3 popups); policy tests existentes sin cambio |
| **Tests Partes** | `npm run test -- excelImportI18n` regresión; sin cambio salvo pin |
| **Docs** | Este D1; post-D actualizar TR-update con checklist D |

## Orden de trabajo (D — dos fases)

### Fase A — Framework (bloqueante)

1. **Inventario rápido** en `packages/js/react-core`: buscar otros pies con **3** acciones (Cerrar / acción intermedia / primario) y reutilizar convención si existe; si no, definir en CSS:
   - **Cancelar suave** (Cerrar / Volver): p. ej. `stylingMode="outlined"` + clase `pqDialogAction--soft` (fondo superficie, borde `--ps-border`) **o** documentar uso de `text` si norma Framework lo admite para cancelar.
   - **Intermedio** (Validar / Exportar): outlined con reglas actuales `.pqProcessMessagePopup .pqDialogAction.dx-button-mode-outlined` (equivalente `.btn.sec`).
   - **Primario**: `stylingMode="contained"` `type="default"` (ya en ventana 1).
2. **`ExcelImportModal.tsx`** — por cada `Popup`:
   - `wrapperAttr={{ class: 'pqProcessMessagePopup pqProcessMessagePopup--accentTitle', 'data-testid': '…' }}` (conservar testids actuales en `wrapperAttr`).
   - Reemplazar `excelImportModalBody` por `pqProcessMessagePopup__body` **o** mantener clase dominio **dentro** del body si `shellLayout.css` depende del testid ancestro (preferir body interno con drop zone sin romper selectores `[data-testid="excelImport.modal"] .excelImportDrop`).
   - Reemplazar `excelImportModalActions` por `pqProcessMessagePopup__actions`.
   - Ventana 2: `DialogActionButton` con `icon="xlsxfile"` en Exportar; mismos `data-testid`.
   - Ventana 3: `DialogActionButton` suave en Volver (`excelImport.formatBack`).
   - Ventana 1: asignar roles explícitos a los tres `DialogActionButton` (cerrar / validar / procesar).
   - `container={document.body}` alineado a `GridLayoutsToolbarControls` si z-index/stacking lo requiere en shell.
3. **CSS**
   - Jerarquía de botones: si Cerrar y Validar quedan idénticos con una sola regla outlined, añadir regla en `paqsuite-framework.css` (no en Partes) antes del merge.
   - Extender `shellLayout.css` bloques drop/nota a `[data-testid="excelImport.formatPopup"]` y `[data-testid="excelImport.dataPopup"]` **solo** si el cuerpo comparte clases; si solo hay grilla, mínimo padding vía `pqProcessMessagePopup__body`.
4. **Tests Framework**
   - Test RTL: montar `ExcelImportModal` con props mínimas / estados mock; assert `pqProcessMessagePopup--accentTitle` en wrapper; assert `pqDialogAction` en pies 2 y 3.
5. **Publicar** `@paqsuite/react-core` (Cloudsmith); anotar versión exacta en changelog Framework.

### Fase B — Partes (tras pin disponible)

1. Bump pin + `npm ci` (token Cloudsmith).
2. Diff ritual **43**: exports / `create-app` si la oleada lo exige.
3. Humo manual CA-26 (tabla abajo).
4. Sin archivos CSS nuevos en `frontend/src` tocando `.dx-popup`.

## Checklist humo (post-implementación)

| Paso | Verificación |
|------|----------------|
| Tema A | Carga diaria → Importar Excel → cabecera primaria; Cerrar ≠ Validar ≠ Procesar |
| Validar OK / con errores fila | Abre ventana 2; Exportar ≠ Volver; icono xlsx |
| Error estructural | Popup formato; cabecera + Volver |
| Tema B (carmín u otro) | Repetir ventanas 1 y 2 |
| Regresión i18n | Textos traducidos, no keys |
| CA-26-05 | `rg` en Partes: sin `.dx-popup-title` en CSS host |

## Tests a ejecutar (E)

```powershell
# Framework (repo PaqSuite-IA-FRAMEWORK, packages/js/react-core)
npm test -- ExcelImportModal DialogActionButton

# Partes (tras bump)
cd frontend
npm run test -- excelImportI18n
```

Playwright E2E Excel Partes: solo si ya existe spec estable; **no** bloqueante para cerrar F si humo manual CA-26 documentado.

## Riesgos

| Riesgo | Mitigación |
|--------|------------|
| **Jerarquía 3 botones** — hoy un solo estilo outlined para todos los `pqDialogAction` outlined | Introducir modificador CSS cancelar suave vs intermedio **en Framework**; validar en prototipo §5 |
| **Selectores `shellLayout.css`** atados solo a `excelImport.modal` | Duplicar prefijo testid o mover drop styles bajo clase compartida |
| **`LoadPanel` dentro del popup** | No cambiar comportamiento; verificar que no tape cabecera |
| **PedidosWeb GEN-101 #10** | Checklist no exige acento; no regress toolbar/cuerpo al mover clases |
| **Implementar solo en Partes** | **Prohibido** por CA-26-05 y regla 19 |

## Dudas / bloqueos

| # | Tema | Propuesta D1 |
|---|------|----------------|
| 1 | Clase exacta «cancelar suave» vs «intermedio» | Resolver en Framework comparando `INSTRUCCIONES_CURSOR_FRAMEWORK.md` §5 y prototipo; si no hay token, añadir `pqDialogAction--soft` en misma PR |
| 2 | ¿SPEC Framework formal? | Opcional paralelo; TR-update Partes + cambio SDK bastan para D/F |

## Confirmación de alcance

- Sin cambios handler Excel, SP, rutas API, `partes.import.*`, ni claves i18n: **Sí**.
- Cambio visual solo vía **react-core**: **Sí**.
- Cubre CA-26-01 … CA-26-06 con fases A+B: **Sí**, sujeto a resolver jerarquía de botones en Fase A paso 1.

## Siguiente paso SDD

**D** — ejecutar **Fase A** en repo Framework; luego **Fase B** en Partes cuando exista pin. No combinar E/F hasta D cerrado por fase acordada con el usuario.