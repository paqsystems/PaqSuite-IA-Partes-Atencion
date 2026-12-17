# TR-UI-PROF — Oleada O2: menú e i18n transversal (Partes)

| Campo | Valor |
|-------|--------|
| **HU** | [HU-UI-PROF-partes-oleada-02-menu-i18n](../../../03-historias-usuario/100-SistemaPartes/HU-UI-PROF-partes-oleada-02-menu-i18n.md) |
| **SPEC** | [SPEC-UI-PROF-partes-oleada-02-menu-i18n](../../../05-open-spec/100-SistemaPartes/SPEC-UI-PROF-partes-oleada-02-menu-i18n.md) |
| **SPEC transversal** | Framework `SPEC-001-ui-profesional-paqsuite` · `SPEC-001-07` §5 |
| **Maestro** | [GEN-101-ui-profesional-partes-maestro.md](../../../02-producto/GEN-101-ui-profesional-partes-maestro.md) |
| **Jira** | [PIAPARTES-95](https://paqsystems.atlassian.net/browse/PIAPARTES-95) · Story [PIAPARTES-94](https://paqsystems.atlassian.net/browse/PIAPARTES-94) · Epic [PIAPARTES-93](https://paqsystems.atlassian.net/browse/PIAPARTES-93) |
| **Estado** | **Finalizado** (Parte I — 2026-12-16) · **E** [pruebas](./E-VERIFICACION-TR-UI-PROF-partes-oleada-02-menu-i18n.md) · **F1** [agente](./D-VERIFICACION-TR-UI-PROF-partes-oleada-02-menu-i18n-F1.md) · **F** [cierre](./F-TR-UI-PROF-partes-oleada-02-menu-i18n.md) **Aprobado con observaciones** |
| **Dependencias** | **O1** en `develop`; pin `@paqsuite/react-core` ≥ **2.4.30-beta.52**; `paqsuite/laravel-core` ≥ **1.3.18-beta.49** |
| **C1** | [Revisión ambigüedad TR](../updates/100-SistemaPartes/TR-UI-PROF-partes-oleada-02-menu-i18n-update-C1-tr-ambiguity-review.md) — **Apto con observaciones** (2026-12-16) |
| **D1** | [Plan implementación](../updates/100-SistemaPartes/TR-UI-PROF-partes-oleada-02-menu-i18n-update-D1-plan.md) — 2026-12-16 |
| **GEN** | **GEN-07** · **GEN-02** · reglas **42**, **43**, **76** |

## PO-08 — Documentación operativa

Actualizar **`docs/06-operacion/adopcion-ui-profesional-partes.md`**: sección **O2** (migas, seeds, `paqsuite:menu-i18n:validate`, smoke punto 5). Enlace Framework [adopcion-menu-i18n.md](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/06-operacion/adopcion-menu-i18n.md).

---

## Decisiones TR (cierran HU / A1)

| ID | Decisión |
|----|----------|
| **TR-D-01** | Actualizar catálogo menú en BD vía **script SQL idempotente** `UPDATE … WHERE codigo = …` (install/update) **más** alinear `PqMenuSeeder` para installs vacíos; **no** ejecutar seeder destructivo (`DELETE` total menú) en bases compartidas salvo bootstrap documentado. |
| **TR-D-02** | **Raíces** (`inicio`, `archivos`, …): `process_type` = `F`; `icon_name` explícito solo si está en prototipo Partes; si `null` → SDK **folder** (PO-O2-01). |
| **TR-D-03** | Catálogo i18n: `menu.*` en `productI18n.ts`; `menu.desc.*` nuevo bloque en `productI18n` (5 locales vía catálogos `productI18nCatalogs`); toolbar/pie en `common.json`. |
| **TR-D-04** | Migas: `useMemo` + `resolveShellHeaderCrumb(menuItems, pathname, t)` y prop `navigationCrumb={<ShellHeaderCrumb>…</ShellHeaderCrumb>}` en `ShellLayout` (referencia PW `frontend/src/app/layout/ShellLayout.tsx`). |
| **TR-D-05** | Humo F1: idioma **FR** preferido; mínimo uno distinto de ES (HU CA-04). |
| **TR-D-06** *(C1)* | **MUST** proyectar `descriptionKey` + `descriptionText` en SP de menú: `pq_sp_user_menu.sql` **y** `pq_sp_admin_menu_list_enabled.sql` (catálogo runtime GEN-07 vía `MenuQueryRepository`). |
| **TR-D-07** *(C1)* | SQL O2 incluye **agrupadores** (`process_type` = `F`, `codigo` listados en D1) además de filas `PROCESS_META`. |

---

## Alcance D (tareas técnicas)

### T1 — BD / menú (`pq_menus`)

- Aplicar migración `2026_12_09_120000_add_pq_menus_description_columns.php` en entornos pendientes (`migrate`).
- Crear **`backend/scripts/sql/pq_menus_gen101_o2_iconos_descripcion.sql`** (idempotente): por cada `codigo` en `PROCESS_META`, actualizar `icon_name`, `process_type`, `descripcion`, `description_key`, `label_key`/`labelKey` si faltara.
- Revisar **`PqMenuSeeder`**: `folder()` con `icon_name` opcional por mapa; procesos con meta completa; **regla 76** ids sin cambios.
- Verificar SP menú (`StoredProcedureMenuQueryRepository`) devuelve `iconName`, `processType`, `description`/`descripcion` — sin SQL ad-hoc en controllers (regla **74**); si el SP no proyecta columnas nuevas, script SP en pipeline install/update.

### T2 — i18n catálogos (regla 42)

- Completar **`productI18n.ts`**: todas las `labelKey` del árbol + nuevas claves **`menu.desc.{codigo}`** (texto ES fuente = `PROCESS_META.descripcion`; traducciones en en/pt/fr/it).
- Revisar **`common.json`** (×5): claves sidebar (`menu.brandTitle`, `menu.searchPlaceholder`, `menu.foot*`, toolbar) — sin duplicar claves ya en `productI18n`.
- Confirmar `createAppTranslator` / `shellI18n.ts` usa `productI18nCatalogs[locale]` + `menuSidebarLabelsFromT(appT)`.
- Alinear **`menu.brandTitle`** con `product.title` (una fuente canónica visible; la otra delega o reexporta clave — documentar en PR).

### T3 — Shell FE (GEN-07 / 5.C1)

- **`ShellPage.tsx` (`AuthenticatedShell`):**
  - Importar `ShellHeaderCrumb`, `resolveShellHeaderCrumb` desde `@paqsuite/react-core`.
  - `useLocation()` + `menuItems` → `shellHeaderCrumb` (mismo patrón PW).
  - Pasar `navigationCrumb` a `ShellLayout`.
- **`PartesMenuSidebar`:** sin cambios de contrato salvo tests; verificar `t`, `locale`, `labels` siguen cableados.
- **Regresión:** `MenuAuthProvider` + `onItemsLoaded` alimentan migas y `useProcessMenuTitle`.

### T4 — Títulos y subtítulo proceso (A1-01 parcial)

- **`usePartesProcessPageChrome` / `useProcessPageHeadFromMenu`:** asegurar que `descriptionKey` del nodo menú resuelve subtítulo vía `t(menu.desc.*)` cuando exista.
- Auditar páginas que ya usan `usePartesProcessPageChrome` (maestros, consultas, carga…) — quitar títulos literales ES residuales en `ProcessPageLayout` si los hay.
- **Fuera D:** maquetado eyebrow §4.3 global → O4.

### T5 — Ritual regla 43 (sin regresión O1)

- `i18n.ts`: mantener `registerGridI18nResources(i18n, 'common')` y registers admin; `applyGuestLocale` → `syncDevExtremeLocale`.
- Vitest ligero: cambio locale no deja menú en `text` API (mock `localizeMenuTree` / tests existentes).

### T6 — Validación menú (GEN-07)

- En `backend/`: `php artisan paqsuite:menu-i18n:validate` exit **0**.
- Config `config/paqsuite.php` → `menuI18n.driver` = `productI18nTs`, path `frontend/src/features/auth/productI18n.ts` (ya host); verificar `PAQSUITE_MENU_I18N_REPO_ROOT` en CI si aplica.
- Documentar comando en adopción Partes + checklist PR.

### T7 — Anti-fork CSS / policy

```text
rg "pedidosWebShellMenuFix|paqMenuSidebar" frontend/src
```

- Sin nuevos overrides shell menú (regla **47**).
- `partesMobilePolicy` / filtros cliente-supervisor: test o nota regresión en F1.

### T8 — Tests, docs, humo F1

- Extender **`partesMenuI18n.test.ts`**: `labelKey` + localización mock.
- Extender **`shellI18n.test.ts`** / **`gen19HostWiring.test.ts`**: `navigationCrumb` / imports SDK.
- Actualizar [GEN-101-ui-profesional-partes-verificacion.md](../../../02-producto/GEN-101-ui-profesional-partes-verificacion.md) fila **5** (subítems A1-02).
- Humo manual: supervisor, **ES + FR**, rutas `/archivos/partes/asistentes`, `/partes/informes/consulta-detallada`, menú riel colapsado, avatar sin «Apariencia…».

---

## Fuera de alcance D

- `dataType boolean` grillas, `loading`/`platform` memo (**O3**).
- ProcessPageHead §4.4 filtros (**O4**).
- Presentación admin seguridad (**O7**).
- Bump SDK mayor sin changelog GEN menú.

---

## Criterios TR ↔ HU

| TR-CA | HU | Verificación |
|-------|-----|--------------|
| TR-CA-01 | CA-01, CA-02 | Humo iconos expandido + riel; captura o nota F1 |
| TR-CA-02 | CA-03, CA-04 | FR/EN menú + título proceso |
| TR-CA-03 | CA-05 | `data-testid="shellHeaderCrumb"` texto `·` |
| TR-CA-04 | CA-06 | Salida comando validate en PR / CI doc |
| TR-CA-05 | CA-07 | Grep PR |
| TR-CA-06 | CA-08 | Diff verificación + adopción O2 |
| TR-CA-07 | — | `npm run test:run` tests menú/shell tocados |
| TR-CA-08 | — | Sin regresión footer **46** (smoke breve) |

---

## BD / BE

| Artefacto | Acción |
|-----------|--------|
| `pq_menus` | UPDATE idempotente iconos/descripcion; migrate columnas |
| SP menú | `pq_sp_user_menu` + `pq_sp_admin_menu_list_enabled` (proyección descripción + iconos) |
| Seeds | `PqMenuSeeder` alineado meta; cautela `DELETE` (TR-D-01) |

---

## Estrategia de pruebas (§8)

| Capa | Qué |
|------|-----|
| Unit FE | `partesMenuI18n`, `shellI18n`, wiring crumb en `ShellPage` (source/test) |
| Artisan | `paqsuite:menu-i18n:validate` |
| Manual F1 | Punto 5 subset (A1-02); ES + FR |
| E2E | Opcional: extender smoke login existente con assert menú traducido — no bloqueante si F1 manual |

---

## Tareas resumen

| ID | Tarea |
|----|--------|
| T-PARTES-O2-01 | T1 BD/SQL/seeder meta menú |
| T-PARTES-O2-02 | T2 productI18n + menu.desc + common.json |
| T-PARTES-O2-03 | T3 ShellPage migas GEN-07 |
| T-PARTES-O2-04 | T4 subtítulo proceso desde menú |
| T-PARTES-O2-05 | T5 regresión i18n grilla |
| T-PARTES-O2-06 | T6 validate + config |
| T-PARTES-O2-07 | T7 grep anti-fork |
| T-PARTES-O2-08 | T8 tests + doc + F1 |

---

## Checklist D1 (entrada implementación)

- [x] C1 apto — ver [C1](../updates/100-SistemaPartes/TR-UI-PROF-partes-oleada-02-menu-i18n-update-C1-tr-ambiguity-review.md)
- [x] Plan D1 — [TR-…-D1-plan.md](../updates/100-SistemaPartes/TR-UI-PROF-partes-oleada-02-menu-i18n-update-D1-plan.md)
- [ ] Línea base `develop` incluye O1 mergeado (hoy: rama `feature/gen-101-o1-ui-prof-runtime` ⊃ `develop`)
- [x] DECISIONES TR-D-01…07 reflejadas en D1
- [x] Pin SDK 2.4.30-beta.52 — exports migas OK
- [x] Humo: `/archivos/partes/asistentes`, supervisor `PQ`, ES + FR (D1-04)

## Checklist merge (post-D)

- [x] `paqsuite:menu-i18n:validate` OK (E/F1)
- [x] `npm run test:run` OK — subset menú/shell (E/F1)
- [x] Sin `pedidosWebShellMenuFix` (F1 grep)
- [x] Verificación fila 5 actualizada (F1)
- [x] Parte **F** — [F-TR-O2](./F-TR-UI-PROF-partes-oleada-02-menu-i18n.md)
- [ ] Aviso deploy PR: `migrate` + DML `pq_menus_gen101_o2_iconos_descripcion.sql` + `installation:update` (SP admin/user menú) — regla **17**