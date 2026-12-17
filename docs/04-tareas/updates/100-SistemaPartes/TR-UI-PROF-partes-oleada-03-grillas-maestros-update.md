# TR-UI-PROF — Oleada O3: grillas y maestros (Partes)

| Campo | Valor |
|-------|--------|
| **HU** | [HU-UI-PROF-partes-oleada-03-grillas-maestros-update](../../../03-historias-usuario/updates/100-SistemaPartes/HU-UI-PROF-partes-oleada-03-grillas-maestros-update.md) |
| **SPEC** | [SPEC-UI-PROF-partes-oleada-03-grillas-maestros-update](../../../05-open-spec/updates/100-SistemaPartes/SPEC-UI-PROF-partes-oleada-03-grillas-maestros-update.md) |
| **SPEC transversal** | Framework `SPEC-001-ui-profesional-paqsuite` · `SPEC-001-11` |
| **Maestro** | [GEN-101-ui-profesional-partes-maestro.md](../../../02-producto/GEN-101-ui-profesional-partes-maestro.md) |
| **Jira** | *Pendiente alta en D* — Epic Framework **PIAFRAME-166** |
| **Estado** | **Pendiente de Revisión** (D+E+F1 — 2026-12-16) |
| **Dependencias** | `@paqsuite/react-core` ≥ **2.4.30-beta.52**; O1/O2 en rama `feature/gen-101-o1-ui-prof-runtime` |
| **C1** | [Apto con observaciones](./TR-UI-PROF-partes-oleada-03-grillas-maestros-update-C1-tr-ambiguity-review.md) (2026-12-16) |
| **D1** | [Plan aprobado](./TR-UI-PROF-partes-oleada-03-grillas-maestros-update-D1-plan.md) (2026-12-16) |
| **F1** | [Aprobado con observaciones](./D-VERIFICACION-TR-UI-PROF-partes-oleada-03-grillas-maestros-update-F1.md) (2026-12-16) |
| **GEN** | **GEN-11** · **GEN-02** · reglas **43**, **44**, **29** |

## PO-08 — Documentación operativa

Añadir sección **O3** en **`docs/06-operacion/adopcion-ui-profesional-partes.md`**: inventario grillas, patrón `platform` memo, humo punto **6**, comando tests. Enlace Framework [adopcion-gen-11-process-datagrid-refresh.md](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/06-operacion/adopcion-gen-11-process-datagrid-refresh.md).

---

## Decisiones TR (previstas D1 — borrador C)

| ID | Decisión |
|----|----------|
| **TR-D-01** | Humo F1: **`/archivos/partes/asistentes`** + **`/partes/informes/consulta-detallada`** (HU A1-01). |
| **TR-D-02** | Helper exportado (p. ej. `resolveMaestroGridColumnProps`) usado en `MaestroCrudPage`: prioridad `columns.dataType` explícito; si no, `fields.find(f => f.key === dataField && f.type === 'check')` → `dataType="boolean"`. Test T1 importa el helper (C1-01). |
| **TR-D-03** | Extender tipo `columns` en props: `{ dataField, caption, dataType?: ColumnDataType }` para overrides (p. ej. `ClienteTiposTareaPage`). |
| **TR-D-04** | Crear **`usePartesAuthPlatformHeaders()`** en `frontend/src/features/auth/` con `useMemo` y deps **MUST** alineadas a `ShellPage` (`activeCompanyId`, `empresas[0].id`, `tenancy`); reemplazar **todas** las llamadas inline del inventario T0 **y** corregir `PartesConsultasPages` `useMemo([], [])` (C1-02). |
| **TR-D-05** | Convención remount: `const { i18n } = useTranslation();` + `key={\`${gridId}-${i18n.language}\`}` en cada `ProcessDataGrid` del inventario. |
| **TR-D-06** | Script/check en TR: `rg "dx-datagrid-rowsview" frontend/src --glob "*.css"` sin matches con `background` (salvo comentarios); documentar en checklist merge. |
| **TR-D-07** | `partesUsuariosAdminPage`: solo verificar columnas booleanas con `dataType="boolean"`; sin migrar a SDK page. |

---

## Alcance D (tareas técnicas)

### T0 — Inventario (checklist merge)

Archivos con `ProcessDataGrid` en `frontend/src/features/partes/**` y `partesUsuariosAdminPage.tsx`:

| Archivo | `gridId` / testId | Booleanos | Acción |
|---------|-------------------|-----------|--------|
| `maestros/MaestroCrudPage.tsx` | por `testIdPrefix` | T2 central | T2, T4, T5 |
| `maestros/ClienteTiposTareaPage.tsx` | propio | auditar | T3 |
| `informes/PartesConsultasPages.tsx` | consultas | ya parcial | T5, T4 |
| `informes/PaqueteHorasPage.tsx` | paquete horas | sí | T4, T5 |
| `informes/PartesDashboardPage.tsx` | dashboard | auditar | T4, T5 |
| `carga/CargaDiariaPage.tsx` | `cargaDiaria` | sí | T4, T5 |
| `carga/CargaPaquetesPage.tsx` | propio | auditar | T4, T5 |
| `masivo/ProcesoMasivoPage.tsx` | propio | sí | T4, T5 |
| `admin/security/partesUsuariosAdminPage.tsx` | usuarios | T7 | T7 |

### T1 — Tests unitarios

- `maestroGridColumns.test.ts` (nuevo): importa helper TR-D-02; dado `fields` con `check`, produce `dataType boolean`; opcional fixture JSON `activo` bool (C1-M1).
- Opcional: snapshot mínimo de props Column en `MaestroCrudPage` con mock (sin montar DX completo).

### T2 — `MaestroCrudPage`

- Implementar TR-D-02/D-03 en el `columns.map`.
- Asegurar `normalizeValue` API bool si el backend envía 0/1 (solo si F1 detecta defecto; preferir bool nativo).

### T3 — `ClienteTiposTareaPage` y páginas sueltas

- Alinear columnas booleanas explícitas.
- Misma convención `platform` + `key` locale.

### T4 — `usePartesAuthPlatformHeaders`

- Export estable; sustituir `buildAuthPlatformHeaders()` inline en inventario T0.
- Vitest: dos renders consecutivos devuelven misma referencia si deps iguales.

### T5 — Remount locale

- Aplicar `key` en todos los `ProcessDataGrid` del inventario.
- Smoke manual: cambiar idioma con grilla abierta → pie/menú contextual actualizado (CA-03).

### T6 — Anti-fork CSS

- Ejecutar búsqueda TR-D-06; si `MasivoInformarConfirmDialog.css` u otros usan `--pq-process-*` en **diálogo**, OK (dominio); no tocar filas grilla.
- Sin nuevos parches filas datos.

### T7 — Admin usuarios fork

- Columnas booleanas (`activo`, `habilitado`, etc.) con `dataType="boolean"`.
- Mantener `ADMIN_ABM_GRID_DEFAULTS`.

### T8 — Verificación documental

- Actualizar [GEN-101-ui-profesional-partes-verificacion.md](../../../02-producto/GEN-101-ui-profesional-partes-verificacion.md) fila **6**.
- Maestro columna O3 enlaces a este TR.

### T9 — Pruebas E/F

- **E:** `cd frontend && npm run test` — **2026-12-16:** 83 archivos / **273** tests OK (incl. `maestroGridColumns`, `usePartesAuthPlatform`, `partesProcessDataGridO3Host`).
- **E2E opcional:** no ejecutado (sin fixture auth estable en CI agente).
- **F1:** agente-verification-guide contra HU CA-01…07.

---

## Superficie técnica

| Capa | Cambio |
|------|--------|
| FE | `MaestroCrudPage`, ~8 páginas grilla, hook platform, tests |
| BE | **Sin cambio** esperado |
| SQL/SP | **Sin cambio** |
| Docs | adopción O3, verificación #6, README oleadas |
| i18n | Sin claves `grid.summary.*` nuevas en host |

---

## Checklist D (extracto)

- [x] C1 apto (con observaciones — ver C1)
- [x] D1 aprobado
- [x] Inventario T0 completo en PR
- [x] TR-D-06 sin hallazgos bloqueantes (`rg` sin matches CSS rowsview)
- [x] E Vitest suite completa + wiring O3 (`partesProcessDataGridO3Host.test.ts`)
- [x] F1 — aprobado con observaciones (humo browser pendiente CA-01/02/03)
- [ ] CA-01…03 cierre visual humano post-lab

---

## Trazabilidad HU

| HU CA | Tarea |
|-------|-------|
| CA-01 | T2 |
| CA-02 | T3, T5 (consultas) |
| CA-03 | T5 + regla 43 ya en bootstrap |
| CA-04 | T6 |
| CA-05 | T0, T4 |
| CA-06 | T1, T9 |
| CA-07 | T8 |