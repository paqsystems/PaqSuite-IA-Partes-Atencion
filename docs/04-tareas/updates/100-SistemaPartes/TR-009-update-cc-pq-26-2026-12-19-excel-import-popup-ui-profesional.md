# TR-009-update — CC PQ #26 — GEN-14 popups UI profesional

## Metadatos

| Campo | Valor |
|-------|-------|
| Estado | **Pendiente de Revisión** (D 19/12/2026) |
| TR base | [TR-009-importacion-partes-excel](../../100-SistemaPartes/TR-009-importacion-partes-excel.md) |
| SPEC | [SPEC-009-update-cc-pq-26](../../../05-open-spec/updates/100-SistemaPartes/SPEC-009-update-cc-pq-26-2026-12-19-excel-import-popup-ui-profesional.md) |
| HU | [HU-009-update-cc-pq-26](../../../03-historias-usuario/updates/100-SistemaPartes/HU-009-update-cc-pq-26-2026-12-19-excel-import-popup-ui-profesional.md) |
| Origen | [CC #26](../../../00-ControlCalidad/00-ControlCalidad-PQ.md#control-de-calidad-26) · 19/12/2026 · PQ |
| Jira | [PIAPARTES-101](https://paqsystems.atlassian.net/browse/PIAPARTES-101) (Task) · Story [PIAPARTES-100](https://paqsystems.atlassian.net/browse/PIAPARTES-100) |
| Adoptar GEN-14. UI = `ExcelImportToolbar` / `ExcelImportModal` SDK. **No** forkear modal en host. |

## Estado de alcance

| Campo | Valor |
|-------|-------|
| Estado | Pendiente |

## 1) Cambios SDK (Must — PaqSuite-IA-FRAMEWORK)

| Área | Cambio |
|------|--------|
| `ExcelImportModal.tsx` | Envolver los **tres** `Popup` con clases `pqProcessMessagePopup` + `pqProcessMessagePopup--accentTitle` donde aplique norma §5. |
| Pie ventana 1 | `DialogActionButton` — Cerrar (suave) · Validar (intermedio) · Procesar (primario); contenedor `pqProcessMessagePopup__actions`. |
| Pie ventana 2 | Reemplazar `Button` outlined genérico por `DialogActionButton` — Exportar (intermedio) · Volver (suave); conservar icono xlsx. |
| Pie ventana 3 | Cabecera + Volver suave. |
| CSS | Consolidar en `paqsuite-framework.css` / selectores compartidos; **no** duplicar en `shellLayout.css` salvo puente mínimo documentado. |
| Tests SDK | Ampliar humo/unit si existe suite GEN-14 / UI profesional popups. |

Publicar pin `@paqsuite/react-core` posterior al pin actual Partes (**≥ 2.4.30-beta.53**).

## 2) Host Partes (adopción)

| Área | Cambio |
|------|--------|
| `package.json` / lock | Bump `@paqsuite/react-core` al release Framework del ítem. |
| `CargaDiariaPage` | Humo manual CA-26; sin nuevos imports CSS sobre `.dx-popup`. |
| Tests | Opcional: extender `excelImportI18n.test.ts` solo si se añaden `data-testid` (no esperado). |

Sin cambios backend salvo regresión en humo.

## 3) Verificación (E)

| Suite | Resultado | Evidencia |
|-------|-----------|-----------|
| Playwright preview CC #26 | **OK** 1/1 (20/12/2026) | [E-CC-PQ-26-preview-smoke](./E-CC-PQ-26-2026-12-20-excel-import-popup-preview-smoke.md) · `partes-cc-pq-26-excel-import-popup-preview.smoke.spec.ts` |
| Vitest `excelImportI18n.test.ts` | OK (release #204) | Sin regresión i18n |
| Framework `ExcelImportModal.ui.test.tsx` | OK 3/3 | Pin **beta.54** |

```powershell
cd frontend
$env:PW_BASE_URL = "https://partesatencion-dev.paqsystems.com"
$env:PW_TENANT = "DEV"
$env:PW_VERCEL_SHARE = "<_vercel_share si hay protección Vercel>"
npx playwright test tests/e2e/partes-cc-pq-26-excel-import-popup-preview.smoke.spec.ts --project=chromium
npm run test -- excelImportI18n
```

Humo manual pendiente (F1): ventanas 2–3 del import + segunda apariencia empresa (CA-26-03b, CA-26-04).

## 4) Plan D1 (aprobación antes de D)

[D1-TR-009-update-cc-pq-26-2026-12-19-excel-import-popup-ui-profesional.md](./D1-TR-009-update-cc-pq-26-2026-12-19-excel-import-popup-ui-profesional.md) — matriz CA-26 → entregables, fases Framework/Partes, riesgo jerarquía 3 botones.

## 5) Orden de ejecución D

1. **Framework** — TR/react-core + publicación Cloudsmith.
2. **Partes** — bump pin + ritual **43** si changelog i18n/export; humo CA-26.

## 6) Deuda / frontera

SPEC-update de UI profesional / GEN-14 en repo **Framework** puede formalizarse en paralelo; esta TR-update es el contrato operativo Partes + puntero SDK.

---

## Archivos creados/modificados (D)

### PaqSuite-IA-FRAMEWORK (`@paqsuite/react-core` **2.4.30-beta.54**)

| Archivo | Cambio |
|---------|--------|
| `packages/js/react-core/src/features/excelImport/ExcelImportModal.tsx` | 3 popups `pqProcessMessagePopup--accentTitle`; pies `DialogActionButton` + `--soft` en Cerrar/Volver |
| `packages/js/react-core/src/ui/professional/paqsuite-framework.css` | `pqDialogAction--soft` vs outlined intermedio (`:not(.pqDialogAction--soft)`) |
| `packages/js/react-core/src/ui/shell/shellLayout.css` | Selectores body/acciones para `formatPopup` y `dataPopup` |
| `packages/js/react-core/src/features/excelImport/ExcelImportModal.ui.test.tsx` | **Nuevo** — 3 tests CC #26 |
| `packages/js/react-core/package.json` | Versión **2.4.30-beta.54** |

### PaqSuite-IA-Partes-Atencion (host)

| Archivo | Cambio |
|---------|--------|
| `frontend/package.json` | Pin `@paqsuite/react-core` → **2.4.30-beta.54** |
| `frontend/package-lock.json` | Pin **2.4.30-beta.54** (PR #204) |
| `frontend/tests/e2e/partes-cc-pq-26-excel-import-popup-preview.smoke.spec.ts` | Smoke E2E preview CC #26 |
| `docs/04-tareas/updates/.../E-CC-PQ-26-2026-12-20-excel-import-popup-preview-smoke.md` | Parte **E** documentada |

Sin CSS ni TSX de dominio en Partes (CA-26-05).

## Comandos ejecutados

```powershell
# Framework
cd PaqSuite-IA-FRAMEWORK/packages/js/react-core
npm test -- ExcelImportModal.ui

# Partes (regresión i18n; SDK sincronizado en node_modules local para prueba)
cd PaqSuite-IA-Partes-Atencion/frontend
npm run test -- excelImportI18n
```

## Notas y decisiones

- **`pqDialogAction--soft`**: cancelar (Cerrar/Volver) con superficie neutra; Validar/Exportar usan outlined intermedio existente.
- **Publicación SDK**: commit + release Cloudsmith **beta.54** en Framework antes de merge Partes que dependa del lock.
- Humo manual CA-26-01…03b (dos apariencias) queda para **E/F** en entorno con pin publicado o `node_modules` alineado.

## Corrección humo PQ (post-D, repo-lab)

- **Cerrar / Volver:** dejan de usar `pqDialogAction--soft` (fondo = superficie); mismo tono intermedio que **Validar** (outlined `--ps-primary-soft`).
- **Seleccionar archivo / Quitar archivo:** `outlined` + clase `excelImportDrop__actionBtn` en `shellLayout.css`.
- **Norma:** Framework `00-normas` **P-08** (contraste botones vs fondo).

## Pendientes / follow-ups

1. Humo manual Carga diaria (ventanas **2–3**) + segunda apariencia empresa (CA-26-03b, CA-26-04).
2. Parte **F1** TR-update + cierre CC #26 si PQ confirma humo restante.
3. Hosts: PedidosWeb CC #41 · Tango CC #19 (auditoría popups transversal).