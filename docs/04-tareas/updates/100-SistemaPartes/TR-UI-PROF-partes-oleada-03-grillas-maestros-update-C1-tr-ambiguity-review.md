# Revisión de ambigüedad — TR-UI-PROF-partes-oleada-03 (grillas y maestros)

**TR:** [TR-UI-PROF-partes-oleada-03-grillas-maestros-update.md](./TR-UI-PROF-partes-oleada-03-grillas-maestros-update.md)  
**HU:** [HU-UI-PROF-partes-oleada-03-grillas-maestros-update.md](../../../03-historias-usuario/updates/100-SistemaPartes/HU-UI-PROF-partes-oleada-03-grillas-maestros-update.md)  
**SPEC:** [SPEC-UI-PROF-partes-oleada-03-grillas-maestros-update.md](../../../05-open-spec/updates/100-SistemaPartes/SPEC-UI-PROF-partes-oleada-03-grillas-maestros-update.md)  
**Fecha:** 2026-12-16 · Parte **C1**

## Resultado general

**Apto con observaciones** — Puede pasar a **D1/D** si D1 eleva a **MUST** (1) deps correctas en `usePartesAuthPlatformHeaders` (no `useMemo(..., [])` vacío), (2) extracción del mapper de columnas booleanas a módulo testeable, y (3) criterio explícito de tipo JSON bool en humo Asistentes.

**Veredicto:** **Puede pasar a D1/D: Sí** (con observaciones obligatorias en D1).

## Hallazgos técnicos (repo)

| Hallazgo | Evidencia |
|----------|-----------|
| Maestros sin `dataType boolean` | `MaestroCrudPage.tsx` mapea `<Column dataField caption />` sin tipo; `PartesMaestrosPages` declara columnas `activo`, `supervisor`, `isGenerico`, `isDefault` y `fields` `type: 'check'` |
| Booleanos ya en operación/informes | `CargaDiariaPage`, `ProcesoMasivoPage`, `PaqueteHorasPage`, `PartesConsultasPages` usan `dataType="boolean"` en columnas |
| SDK aplica bool | `ProcessDataGrid.tsx` (react-core pin host) llama `applyPsBoolColumnDefaults` sobre columnas DX |
| Sin remount locale | Ningún `ProcessDataGrid` en `features/partes` usa `key={\`${gridId}-${locale}\`}` hoy |
| `platform` heterogéneo | `ProcesoMasivoPage` / `PartesConsultasPages` ya usan `useMemo`; **otros** pasan `buildAuthPlatformHeaders()` inline en cada render (`MaestroCrudPage`, `CargaDiariaPage`, …) |
| `useMemo([], [])` en consultas | `PartesConsultasPages.tsx` — dos `useMemo(() => buildAuthPlatformHeaders(), [])` **sin** deps de sesión/tenant |
| Patrón shell referencia | `ShellPage.tsx` memo `platform` con deps `activeCompanyId`, `empresas[0].id`, `tenancy` |
| Rutas humo TR-D-01 | `AppRouter.tsx`: `/archivos/partes/asistentes` → `AsistentesPage`; `/partes/informes/consulta-detallada` → `ConsultaDetalladaPage` |
| Admin usuarios fork | `partesUsuariosAdminPage.tsx` ya tiene `dataType="boolean"` en `activo` e `inhabilitado` |
| Regla 43 bootstrap | `i18n.ts` registra `registerGridI18nResources`; `partesGridSummary.ts` usa `t('grid.summary.sum')` (SDK) + sufijo dominio `partes.grid.summary.hoursSuffix` |
| CSS grilla host | Sin `background` en `.dx-datagrid-rowsview` en `frontend/src/**/*.css` de dominio (diálogos usan `--pq-process-*` — permitido SPEC) |

## Ambigüedades críticas

| ID | Tema | Riesgo |
|----|------|--------|
| **C1-01** | **Mapper bool maestro acoplado al JSX** | TR-D-02 solo describe lógica inline en `columns.map`; sin helper exportado, T1 (`maestroGridColumns.test.ts`) y dos devs pueden implementar reglas distintas (prioridad `columns.dataType` vs `fields.type`). |
| **C1-02** | **Deps `platform` vacías** | Corregir solo grillas a hook nuevo pero dejar `useMemo([], [])` en consultas **no** cumple espíritu TR-D-04/CA-05; un dev podría considerar O3 cerrado tras T4 parcial. |

## Ambigüedades menores

| ID | Tema | Nota |
|----|------|------|
| C1-M1 | **0/1 vs bool API maestros** | T2 difiere normalización a F1; D1 debe incluir un assert Vitest o fixture JSON de `listPartesResource('asistentes')` con `activo` boolean. |
| C1-M2 | **`Proyectos` maestro** | No está en `PartesMaestrosPages.tsx`; inventario T0 es cerrado — OK si no hay ruta montada. |
| C1-M3 | **E2E opcional** | CA-06 no exige E2E; T9 coherente. Humo F1 manual sigue dependiendo de login DEV (residual O1). |
| C1-M4 | **Admin wrappers GEN-06** | `UsuariosAdminPage.tsx` / `EmpresasAdminPage` usan `buildAuthPlatformHeaders()` inline — **fuera** inventario T0 (O7); no bloquea O3. |
| C1-M5 | **`gridId` vs `testIdPrefix`** | Maestro usa `gridId={testIdPrefix}`; TR-D-05 debe usar el mismo string en `key` (estable). |
| C1-M6 | **ClienteTiposTareaPage** | Grilla de asignaciones puede no tener columnas bool; T3 = auditar + platform/key únicamente. |

## Contradicciones TR ↔ HU ↔ SPEC

| Tema | Nota |
|------|------|
| Ninguna bloqueante | CA-01…07 mapean a T0–T9; admin fork SHOULD alineado con HU A1-M1 |
| Inventario vs SPEC §3.1 | SPEC menciona `partesUsuariosAdminPage`; TR T0 coincide |

## Supuestos detectados

- Pin `2.4.30-beta.52` incluye booleanos GEN-11 sin bump adicional.
- No se requieren cambios BE/SP para mostrar booleanos si API ya serializa JSON bool.
- `registerGridI18nResources` permanece sin regresión (O2).

## Preguntas para decisión humana

Ninguna **bloqueante**. Opcional en D1:

1. ¿Extraer mapper a `resolveMaestroGridColumnProps(fields, column)` en `maestros/` como **única** vía TR-D-02? — **Recomendación C1:** sí (obligatorio en D1).

## Recomendaciones de ajuste (TR / D1)

1. **TR-D-02** → implementar vía helper exportado; test T1 importa helper (no duplicar reglas).
2. **TR-D-04** → deps **MUST** al menos las de `ShellPage` (`activeCompanyId`, primera empresa, `tenancy`) + documentar si hace falta `cliente` tenant en header.
3. **T4** → reemplazar **todas** las ocurrencias en inventario T0 **y** corregir `PartesConsultasPages` `useMemo([], [])`.
4. **TR-D-05** → documentar `i18n.language` (no solo `locale` estado local) para alinear con `LanguageSelector`.
5. **F1 humo CA-01** → captura o nota: celdas `activo`/`supervisor` no muestran texto plano `true`/`false`.

## Checklist 10 ejes (resumen)

| Eje | Resultado |
|-----|-----------|
| 1 Alcance | OK — FE only; sin scope API |
| 2 Actores | OK — usuario autenticado web |
| 3 Flujo | OK — auditar grilla + cambio idioma |
| 4 Reglas | OK — GEN-11, 43, 44 |
| 5 Datos | Observación C1-M1 (tipo bool API) |
| 6 UI | OK — rutas humo definidas |
| 7 APIs | OK — sin cambio contrato esperado |
| 8 Edge | OK — 0/1 cubierto en recomendación |
| 9 Tests | OK — T1 + test hook platform |
| 10 Trazabilidad | OK — tabla HU CA al final TR |

## Cierre C1

| Campo | Valor |
|-------|--------|
| **Veredicto** | **Apto con observaciones** |
| **Puede pasar a D1/D** | **Sí** |
| **Siguiente** | D1 + aplicar recomendaciones C1-01, C1-02 en plan |