# SPEC-UI-PROF — Oleada O2 (Partes): menú e i18n transversal

## Metadatos

| Campo | Valor |
|-------|--------|
| **ID** | SPEC-UI-PROF-partes-oleada-02-menu-i18n |
| **Título** | Menú lateral, cabecera shell e i18n transversal (UI profesional §5) |
| **Épica / carpeta** | `100-SistemaPartes` / GEN-101 |
| **Estado** | **Especificado** (Parte A + A1 2026-12-16) |
| **Última actualización** | 2026-12-16 |
| **SPEC base** | Framework [SPEC-001-ui-profesional-paqsuite](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/05-open-spec/updates/001-Generalidades/SPEC-001-ui-profesional-paqsuite.md) · [SPEC-001-07](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/05-open-spec/001-Generalidades/SPEC-001-07-menu-opciones.md) §5 (iconos / metadatos menú) |
| **Oleada anterior** | [SPEC-UI-PROF-partes-oleada-01-runtime-update](./SPEC-UI-PROF-partes-oleada-01-runtime-update.md) |
| **Maestro host** | [GEN-101-ui-profesional-partes-maestro.md](../../../02-producto/GEN-101-ui-profesional-partes-maestro.md) · oleada **O2** |
| **Humo host** | [GEN-101-ui-profesional-partes-verificacion.md](../../../02-producto/GEN-101-ui-profesional-partes-verificacion.md) · punto **5** · §**5A**–**5C** (Framework [GEN-101-ui-profesional-verificacion.md §5](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/02-producto/ui-professional/GEN-101-ui-profesional-verificacion.md)) |
| **HU** | [HU-UI-PROF-partes-oleada-02-menu-i18n-update](../../../03-historias-usuario/updates/100-SistemaPartes/HU-UI-PROF-partes-oleada-02-menu-i18n-update.md) |
| **TR** | [TR-UI-PROF-partes-oleada-02-menu-i18n-update](../../../04-tareas/updates/100-SistemaPartes/TR-UI-PROF-partes-oleada-02-menu-i18n-update.md) · **F** [cierre](../../../04-tareas/updates/100-SistemaPartes/F-TR-UI-PROF-partes-oleada-02-menu-i18n.md) (2026-12-16) |
| **Épica Framework Jira** | [PIAFRAME-166](https://paqsystems.atlassian.net/browse/PIAFRAME-166) |
| **Jira** | [PIAPARTES-93](https://paqsystems.atlassian.net/browse/PIAPARTES-93) |

**Plantilla regla 19:**  
Oleada O2 Partes: adoptar **GEN-07** (`MenuSidebar`, `resolveMenuRailIcon`, `ShellLayout` migas), **GEN-02** (i18n menú + ritual regla **43** sin forks GEN grilla/menú). No reimplementar TreeView, iconos ni catálogos SDK. SoT menú: SPEC-001-07 + `menuIconMaps.ts`. Host: `labelKey` en todo `pq_menus`, seeds `icon_name` / `process_type`, `productI18n` / `common.json` en 5 locales, cableado `t`+`locale`+`labels`, validación `paqsuite:menu:validate-i18n` (o equivalente laravel-core), humo §5A–5C en Partes. **Sin** copiar `pedidosWebShellMenuFix.css` (regla **47**).

---

## 1. Problema

Tras O1 el runtime de apariencia y el footer (**46**) están alineados, pero el **shell operativo** de Partes aún no cierra el contrato UI profesional del **punto 5**:

- El árbol de menú puede mostrarse sin **iconos semánticos** (5.A6) si `pq_menus.icon_name` / `process_type` no están completos o no llegan al FE.
- Regla **42**: riesgo de captions en español fijo (`text` API) al cambiar idioma si falta `labelKey` en algún nodo o claves en los 5 locales.
- La **miga superior** (5.C1: `agrupador · proceso`) y títulos de proceso pueden no coincidir con el menú localizado si `ShellLayout` no recibe crumb desde menú cargado.
- O1 dejó trabajo **parcial** en seeds/migración (`descripcion`, metadatos prototipo) que corresponde cerrar en O2 con contrato menú GEN-07, no dispersar en O4.

Sin O2 no se puede dar por cerrado el humo del punto **5** ni desbloquear O4/O7 con cabecera coherente.

---

## 2. Objetivo oleada O2

Cerrar en Partes el **punto 5** del checklist host (§5A–5C): menú lateral GEN-07 con iconos y textos i18n; sidebar brand/foot traducidos; migas en topbar; títulos de proceso alineados a menú localizado; i18n transversal sin forks GEN; datos de catálogo `pq_menus` listos para instalación/update.

---

## 3. Alcance

### 3.1 Incluido

| # | Tema |
|---|------|
| A | **Catálogo `pq_menus`:** todo nodo visible con `labelKey` estable; `text` ES como fallback API; seeds idempotentes con **`icon_name`** y **`process_type`** según [catálogo iconos GEN-07](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/02-producto/ui-professional/catalogo-iconos-menu-gen-07.html) / CC-PQ #25 (carpeta por defecto agrupadores) |
| B | **API menú (laravel-core / SP):** nodos exponen `labelKey`, `iconName`, `processType`, `descripcion` (y `descriptionKey` si se adopta i18n de descripción de cabecera en TR) sin SQL ad-hoc nuevo salvo scripts de install/update documentados |
| C | **FE shell:** `PartesMenuSidebar` + `ShellPage` — `MenuSidebar` con `t`, `locale`, `labels` vía `menuSidebarLabelsFromT` / `productI18n` (regla **42**); sin `defaultMenuSidebarLabels` como única fuente |
| D | **Migas topbar (5.C1):** cablear `ShellLayout` / helpers SDK (`resolveShellHeaderCrumb` o equivalente pin actual) con `menuItems` cargados y ruta activa |
| E | **Títulos de proceso:** mantener/afinar `usePartesProcessPageChrome` / `useProcessMenuTitle` — título desde menú localizado, no `<h1>` ES fijo en páginas de menú |
| F | **i18n producto:** claves `menu.*` (y `menu.*` toolbar del sidebar si no están solo en `common.json`) en **es, en, pt, fr, it** — catálogo `productI18n.ts` y/o JSON host sin duplicar claves GEN de grilla (`grid.*`) |
| G | **Ritual regla 43:** confirmar `registerGridI18nResources(i18n, 'common')` + `syncDevExtremeLocale` en cambio de idioma (sin regresión vs O1); documentar en `adopcion-ui-profesional-partes.md` sección O2 |
| H | **Validación:** comando SDK **`php artisan paqsuite:menu-i18n:validate`** (GEN-07 laravel-core) en CI o checklist merge; tests FE existentes (`partesMenuI18n`, `shellI18n`) extendidos si aplica |
| I | **Humo F1 O2:** documentar en [verificación Partes](../../../02-producto/GEN-101-ui-profesional-partes-verificacion.md) fila **5** (y subítems 5.A6, 5.B1–B2, 5.C0–C6 aplicables): ES + al menos **EN** o **FR** — menú, riel colapsado, migas, avatar sin «Apariencia…» editable |
| J | **Ops:** `installation:update` / migrate columnas menú si faltan en BD existentes; sin DROP masivo |

### 3.2 Fuera de alcance

| Tema | Oleada / nota |
|------|----------------|
| Booleanos grilla / `dataType boolean` / cableado `loading`+`platform` memo | **O3** |
| Encabezado proceso §4.3 completo (eyebrow/subtítulo/descripción larga por pantalla) | **O4** (O2 solo migas shell 5.C1 y metadatos menú que alimentan SDK) |
| Filtros zona 2 §4.4 | **O4** |
| Presentación ABM usuarios/roles/permisos | **O7** |
| CSS fork menú PW (`pedidosWebShellMenuFix.css`) | **Prohibido** |
| Bump SDK mayor salvo necesidad documentada en TR | Ritual **43** aparte |

### 3.3 Línea base ya entregada (O1 — no rehacer)

- `registerGridI18nResources` en `frontend/src/i18n/i18n.ts`.
- Claves `menu.brandTitle`, `menu.searchPlaceholder`, pie sidebar en `common.json` (5 locales).
- Borrador `PqMenuSeeder` `PROCESS_META` + migración `descripcion` — **O2 debe normalizar, completar árbol y verificar en runtime**.

---

## 4. Reglas

| ID | Regla |
|----|--------|
| R-O2-01 | Regla **42** MUST: `labelKey` en **todo** el árbol `pq_menus`; `MenuSidebar` con `t` + `locale` + `labels` traducidos |
| R-O2-02 | Regla **43** MUST: sin `menu.*` GEN duplicados en forks; sin `grid.summary.*` en JSON host |
| R-O2-03 | Iconos: solo nombres admitidos por `menuIconMaps.ts` / SPEC-001-07; agrupador sin icono → comportamiento SDK **folder** |
| R-O2-04 | Regla **76**: ids jerárquicos en seeds; no renumerar masivo sin plan permisos |
| R-O2-05 | Mobile: filtros menú existentes (`partesMobilePolicy`) **sin** romper iconos/i18n web |
| R-O2-06 | Sin `openInNewTab` en native (**80-mobile**) |

---

## 5. Criterios verificables (SPEC)

- [ ] **CA-O2-01 (5.A6):** Con menú expandido, agrupadores y procesos Partes muestran iconos DX coherentes con catálogo; riel colapsado (5.B1) misma resolución que TreeView.
- [ ] **CA-O2-02 (5.A3, labels):** Placeholder búsqueda y leyendas toolbar/pie sidebar salen de i18n activo (no claves crudas ni solo ES).
- [ ] **CA-O2-03 (regla 42):** Con sesión en **FR** o **EN**, árbol de menú y al menos un título de proceso cambian respecto a ES sin re-login forzado.
- [ ] **CA-O2-04 (5.C1):** Topbar muestra miga `agrupador · proceso` al navegar un proceso de menú (p. ej. Archivos → Asistentes).
- [ ] **CA-O2-05:** `php artisan paqsuite:menu-i18n:validate` pasa sin huecos de `labelKey`/locale (rutas/catálogo host configurados en TR).
- [ ] **CA-O2-06:** Grep host: sin nuevo `pedidosWebShellMenuFix` ni overrides `.paqMenuSidebar` salvo puente temporal documentado.
- [ ] **CA-O2-07:** Doc `adopcion-ui-profesional-partes.md` actualizada (oleada activa O2, smoke punto 5).

---

## 6. Dependencias

| Dependencia | Notas |
|-------------|--------|
| **O1** | Merge en `develop` de runtime apariencia + pin ≥ `2.4.30-beta.52` / laravel ≥ `1.3.18-beta.49` |
| **SDK** | `MenuSidebar` + iconos ≥ **2.4.30-beta.50** (ver [GEN-101-definiciones-técnicas](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/02-producto/ui-professional/GEN-101-definiciones-tecnicas.md)) |
| **GEN-35** | Locks Cloudsmith |

---

## 7. Impacto técnico (visión TR)

| Capa | Áreas probables |
|------|-----------------|
| **BD** | `pq_menus` (columnas existentes + seeds); migración `descripcion` / `description_key` si no aplicada en entornos |
| **BE** | `PqMenuSeeder`, scripts update; verificar mapeo SP menú (laravel-core) |
| **FE** | `ShellPage.tsx`, `PartesMenuSidebar.tsx`, `shellI18n.ts`, `productI18n.ts`, `useProcessMenuTitle.ts`, `locales/*/common.json` |
| **Tests** | `partesMenuI18n.test.ts`, `shellI18n.test.ts`, `gen19HostWiring` / wiring menú si aplica |
| **Docs** | Verificación punto 5, README oleadas, maestro enlace triplete |

---

## 8. Riesgos y supuestos

- Parte del seed O1 puede estar en rama **feature** no mergeada: TR debe asumir línea base `develop` post-O1 o documentar cherry-pick.
- Si `ShellLayout` del pin actual exige props nuevas, bump puntual documentado (sin mezclar alcance O3).
- Descripciones de proceso en cabecera §4.3: O2 persiste datos en menú; **render** completo puede quedar para O4 si la TR acota solo migas 5.C1.

---

## 9. SDD

| Parte | Artefacto |
|-------|-----------|
| **A** | Este SPEC-update |
| **A1** | [Revisión ambigüedad](./SPEC-UI-PROF-partes-oleada-02-menu-i18n-update-A1-spec-ambiguity-review.md) — **Apto con observaciones** |
| **B** | HU-update |
| **C** | TR-update |
| **C1** | Revisión ambigüedad TR |
| **D1–F1** | Tras autorización implementación |

---

## 10. Historial

| Fecha | Cambio |
|-------|--------|
| 2026-12-16 | Versión inicial — Parte A (openspec-01) oleada O2 GEN-101 |
| 2026-12-16 | Parte A1 — veredicto apto con observaciones; comando validate `paqsuite:menu-i18n:validate` |