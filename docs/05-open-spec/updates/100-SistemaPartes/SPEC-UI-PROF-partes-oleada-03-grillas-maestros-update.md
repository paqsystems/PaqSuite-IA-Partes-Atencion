# SPEC-UI-PROF — Oleada O3 (Partes): grillas y maestros

## Metadatos

| Campo | Valor |
|-------|--------|
| **ID** | SPEC-UI-PROF-partes-oleada-03-grillas-maestros |
| **Título** | Grillas de proceso (`ProcessDataGrid`), booleanos UI profesional y maestros Partes |
| **Épica / carpeta** | `100-SistemaPartes` / GEN-101 |
| **Estado** | **Especificado** (Parte A + A1 — 2026-12-16) |
| **SPEC base** | Framework [SPEC-001-ui-profesional-paqsuite](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/05-open-spec/updates/001-Generalidades/SPEC-001-ui-profesional-paqsuite.md) · [SPEC-001-11](../../001-Generalidades/SPEC-001-11-grillas-y-layouts.md) |
| **Oleada anterior** | [SPEC-UI-PROF-partes-oleada-02-menu-i18n](../../100-SistemaPartes/SPEC-UI-PROF-partes-oleada-02-menu-i18n.md) |
| **Maestro host** | [GEN-101-ui-profesional-partes-maestro.md](../../../02-producto/GEN-101-ui-profesional-partes-maestro.md) · oleada **O3** |
| **Humo host** | [GEN-101-ui-profesional-partes-verificacion.md](../../../02-producto/GEN-101-ui-profesional-partes-verificacion.md) · punto **6** (Framework [GEN-101-ui-profesional-verificacion.md §6](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/02-producto/ui-professional/GEN-101-ui-profesional-verificacion.md)) |
| **HU** | [HU-UI-PROF-partes-oleada-03-grillas-maestros-update](../../../03-historias-usuario/updates/100-SistemaPartes/HU-UI-PROF-partes-oleada-03-grillas-maestros-update.md) |
| **TR** | [TR-UI-PROF-partes-oleada-03-grillas-maestros-update](../../../04-tareas/updates/100-SistemaPartes/TR-UI-PROF-partes-oleada-03-grillas-maestros-update.md) |
| **Épica Framework Jira** | [PIAFRAME-166](https://paqsystems.atlassian.net/browse/PIAFRAME-166) |
| **Jira** | *Alta en Parte D* — proyecto **PIAPARTES** |

**Plantilla regla 19:**  
Oleada O3 Partes: adoptar **GEN-11** (`ProcessDataGrid`, `applyPsBoolColumnDefaults` vía SDK, layouts/export según configuración por proceso). No reimplementar grillas DevExtreme crudas ni booleanos locales. SoT: Framework SPEC-001 §grillas + [GEN-101-definiciones-tecnicas.md](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/02-producto/ui-professional/GEN-101-definiciones-tecnicas.md) (booleanos ≥ beta.36). Host: inventario `ProcessDataGrid`, `dataType="boolean"` en columnas lógicas, superficie `--pq-process-*` sin CSS host en `.dx-datagrid*`, remount `key` por locale, `platform`/`loading` estables, humo punto **6**.

---

## 1. Problema

Tras **O1** (tema/superficie GEN-19) y **O2** (menú/i18n), las grillas Partes **aún no cierran** el contrato UI profesional del **punto 6**:

- Los **maestros** (`MaestroCrudPage`) muestran columnas lógicas booleanas (`activo`, `supervisor`, `isGenerico`, …) **sin** `dataType="boolean"`, por lo que el SDK **no** aplica celdas de solo lectura alineadas al prototipo (checkboxes discretos vs texto crudo).
- No hay garantía documentada de que **todas** las grillas de dominio Partes usen el mismo cableado: `accessToken`, `platform`, `onRefresh` / `data-testid="gridRefresh"`, remount al cambiar idioma (regla **43** / SPEC-001-02), ni anti-fork CSS en superficie de datos (regla **44**).
- O2 diferió explícitamente booleanos y memo `platform` a **O3**; sin esta oleada **O4** (cabecera/filtros) y **O7** (admin) parten de una base de grilla inconsistente.

---

## 2. Objetivo oleada O3

Cerrar en Partes el **punto 6** del checklist host: grillas de proceso y **maestros** con `ProcessDataGrid` GEN-11, columnas booleanas con presentación SDK, pie/menú contextual de grilla en idioma activo (sin forks `grid.summary.*`), superficie de datos vía tokens proceso del SDK, y humo en al menos **un maestro** y **una consulta** representativos.

---

## 3. Alcance

### 3.1 Inventario de superficies (grillas O3)

| Grupo | Componente / ruta | Rol en O3 |
|-------|-------------------|-----------|
| **Maestros (prioridad)** | `MaestroCrudPage` → asistentes, clientes, tipos-cliente, tipos-tarea (`/archivos/partes/*`) | MUST: `dataType boolean` en columnas check |
| **Maestros** | `ClienteTiposTareaPage` | MUST: auditar columnas booleanas |
| **Consultas (humo 6)** | `PartesConsultasPages` (consulta detallada, consultas agrupadas) | MUST: booleanos + i18n pie |
| **Consultas** | `PaqueteHorasPage`, `PartesDashboardPage` | MUST: mismo patrón GEN-11 |
| **Operación** | `CargaDiariaPage`, `ProcesoMasivoPage`, `CargaPaquetesPage` | MUST: confirmar booleanos ya declarados; cableado locale/platform |
| **Admin fork** | `partesUsuariosAdminPage` | SHOULD: columnas `dataType boolean` si aplica; presentación ABM completa → **O7** |
| **Excluido mobile** | Vistas kardex / `isNativeApp()` | Sin DataGrid desktop en native (**80-mobile**) |

Rutas de humo documentadas en verificación: **`/archivos/partes/asistentes`** (maestro) y **`/partes/informes/consulta-detallada`** (consulta).

### 3.2 Incluido

| # | Tema |
|---|------|
| A | **`dataType="boolean"`** en toda columna lógica booleana del inventario §3.1; confiar en `ProcessDataGrid` → `applyPsBoolColumnDefaults` (sin `cellTemplate` Sí/No local salvo excepción TR) |
| B | **`MaestroCrudPage`:** derivar tipo de columna desde `fields` (`type: 'check'`) o extender API `columns` con `dataType` opcional |
| C | **Remount i18n:** `key={\`${gridId}-${locale}\`}` (o convención única documentada) en cada `ProcessDataGrid` del inventario |
| D | **`platform` estable:** objeto memoizado (`useMemo` + deps tenant/empresa) o helper compartido; evitar `buildAuthPlatformHeaders()` inline que cambie identidad en cada render sin necesidad |
| E | **`loading` + `onRefresh`:** mantener patrón GEN-11; botón actualizar con `data-testid="gridRefresh"` y etiqueta i18n `grid.refresh` (SDK) |
| F | **Superficie proceso:** sin CSS host que fije `background` en `.dx-datagrid-rowsview` / `.dx-datagrid` (reglas **44**, **47**); tokens `--pq-process-*` heredados del shell O1 |
| G | **Regla 43:** no reintroducir `grid.summary.*` en JSON host; `partes.grid.summary.hoursSuffix` y formatters de dominio en `partesGridSummary.ts` permanecen permitidos |
| H | **Tests:** unitarios en `MaestroCrudPage`/helper columnas; extender Vitest existentes si hay; smoke E2E mínimo opcional en TR (refresh / boolean visible) |
| I | **Ops/doc:** sección **O3** en `adopcion-ui-profesional-partes.md`; actualizar fila **6** en verificación host al F1 |
| J | **Pin SDK:** mantener `@paqsuite/react-core` ≥ **2.4.30-beta.52** (booleanos en `ProcessDataGrid` ya en pin O1/O2) |

### 3.3 Fuera de alcance

| Tema | Oleada / nota |
|------|----------------|
| Pivot / toggle pivot | Punto verificación **7** / GEN-12 |
| Encabezado proceso §4.3 completo | **O4** |
| Filtros zona 2 §4.4 | **O4** |
| ABM roles/permisos/empresas presentación SDK | **O7** (salvo booleanos en grid usuarios fork) |
| Nuevas APIs/SP de negocio | Solo si un bug bloquea humo grilla; no alcance funcional MVP |
| Bump SDK mayor | Ritual **43** aparte |
| CSS tipo `pedidosWebShellMenuFix` | **Prohibido** |

### 3.4 Línea base (O1–O2 — no rehacer)

- `registerGridI18nResources` + `syncDevExtremeLocale` en bootstrap.
- Grillas de carga/informes ya declaran `dataType="boolean"` en varias columnas.
- `MaestroCrudPage` ya usa `ProcessDataGrid` con `accessToken`, `platform`, `remoteOperations`, layouts por `gridId`.

---

## 4. Reglas

| ID | Regla |
|----|--------|
| R-O3-01 | Regla **29** / **GEN-11**: grillas de proceso = `ProcessDataGrid`; no `DataGrid` suelto en pantallas nuevas |
| R-O3-02 | Regla **43**: pie/menú contextual grilla vía SDK; sin `summaryTypeLabels` masivo en host |
| R-O3-03 | Regla **44**: prohibido override local de fondo grilla/pivot |
| R-O3-04 | Regla **47**: tipografía cuerpo en wrappers propios fuera `.dx-widget` |
| R-O3-05 | Mobile: sin portar grillas excluidas; sin regresión policy menú O2 |

---

## 5. Criterios verificables (SPEC)

- [ ] **CA-O3-01:** En **Asistentes** (grilla), columnas `activo` y `supervisor` se renderizan con control booleano de solo lectura SDK (no texto `true/false` crudo).
- [ ] **CA-O3-02:** En **consulta detallada**, al menos una columna booleana (p. ej. flags de informe) usa presentación SDK coherente con tema activo.
- [ ] **CA-O3-03:** Con idioma **EN** o **FR**, menú contextual del pie de grilla (totalizador / refresh si visible) no queda en español fijo; remount por locale sin recarga completa de sesión.
- [ ] **CA-O3-04:** `rg`/auditoría: **cero** archivos nuevos en host con selector `.dx-datagrid-rowsview` `{ background:` (excl. tests E2E que simulan scroll).
- [ ] **CA-O3-05:** Inventario §3.1: cada `ProcessDataGrid` listado tiene `gridId` estable, `onRefresh` operativo y `data-testid` de grilla del producto.
- [ ] **CA-O3-06:** `php artisan` / `npm run test:run` (subset TR) verde en tests añadidos O3.
- [ ] **CA-O3-07:** [Verificación](../../../02-producto/GEN-101-ui-profesional-partes-verificacion.md) punto **6** → **Visto O3** (o Aprobado) con referencia F1.

---

## 6. Riesgos y dependencias

| Riesgo | Mitigación |
|--------|------------|
| O2 no mergeada en `develop` | O3 puede implementarse en rama feature; humo integrado tras merge |
| `platform` inestable causa loops de refresh | TR define helper memo compartido |
| Maestros sin `check` en API (0/1) | Normalizar en FE antes de grilla o documentar tipo en TR si BE ya es bool |

**Dependencias:** O1 (superficie + pin). O2 recomendada (títulos/menú) pero no bloqueante para booleanos.

---

## 7. Trazabilidad SDD

| Parte | Artefacto |
|-------|-----------|
| A | Este SPEC-update |
| A1 | [SPEC-…-A1-spec-ambiguity-review.md](./SPEC-UI-PROF-partes-oleada-03-grillas-maestros-update-A1-spec-ambiguity-review.md) |
| B | HU-update |
| C | TR-update |