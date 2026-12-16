# HU-UI-PROF — Oleada O2: menú e i18n transversal (Partes)

| Campo | Valor |
|-------|--------|
| **ID** | HU-UI-PROF-partes-oleada-02-menu-i18n |
| **SPEC origen** | [SPEC-UI-PROF-partes-oleada-02-menu-i18n-update](../../../05-open-spec/updates/100-SistemaPartes/SPEC-UI-PROF-partes-oleada-02-menu-i18n-update.md) |
| **A1** | [Revisión ambigüedad SPEC](../../../05-open-spec/updates/100-SistemaPartes/SPEC-UI-PROF-partes-oleada-02-menu-i18n-update-A1-spec-ambiguity-review.md) — apto con observaciones |
| **SPEC transversal** | Framework `SPEC-001-ui-profesional-paqsuite` · `SPEC-001-07` §5 (iconos menú) |
| **Maestro** | [GEN-101-ui-profesional-partes-maestro.md](../../../02-producto/GEN-101-ui-profesional-partes-maestro.md) · **O2** |
| **Épica Framework** | [PIAFRAME-166](https://paqsystems.atlassian.net/browse/PIAFRAME-166) |
| **Jira** | [PIAPARTES-94](https://paqsystems.atlassian.net/browse/PIAPARTES-94) (Epic [PIAPARTES-93](https://paqsystems.atlassian.net/browse/PIAPARTES-93)) |
| **Oleada** | O2 — Menú e i18n transversal |
| **Superficie** | Web shell (`MenuSidebar`, topbar, títulos proceso). Mobile: sin regresión en filtros menú existentes. |
| **Prioridad** | Must (bloquea O4 §4.3 cabecera coherente y O7 admin presentación) |
| **Estado** | **Pendiente de Revisión** — D+E+F1+F 2026-12-16 |
| **Dependencias** | **O1** mergeada (`develop`); pin SDK ≥ `2.4.30-beta.50` |
| **TR** | [TR-UI-PROF-partes-oleada-02-menu-i18n](../../../04-tareas/updates/100-SistemaPartes/TR-UI-PROF-partes-oleada-02-menu-i18n-update.md) · **F** [cierre](../../../04-tareas/updates/100-SistemaPartes/F-TR-UI-PROF-partes-oleada-02-menu-i18n.md) |
| **GEN** | **GEN-07** · **GEN-02** · reglas **42**, **43** |

**Plantilla regla 19:**  
Menú Partes: adoptar **GEN-07** (`MenuSidebar`, `resolveShellHeaderCrumb`). i18n: **GEN-02** + regla **42** (`t`, `locale`, `labelKey`, `productI18n`). No reimplementar TreeView ni mapas de iconos. SoT: Framework SPEC-001-07 + `menuIconMaps.ts`. Host: seeds `pq_menus`, validate `paqsuite:menu-i18n:validate`, cableado migas shell, 5 locales.

---

## Trazabilidad SPEC

| SPEC (CA / tema) | Cobertura HU |
|------------------|--------------|
| §3.1 A–J | Narrativa, alcance, CA-01…07 |
| CA-O2-01 (5.A6) | CA-01, CA-02 |
| CA-O2-02 (5.A3) | CA-03 |
| CA-O2-03 (regla 42) | CA-04 |
| CA-O2-04 (5.C1) | CA-05 |
| CA-O2-05 validate | CA-06 |
| CA-O2-06 / CA-O2-07 | CA-07, CA-08 |
| A1-01 / A1-02 | Decisiones § «Decisiones producto (A1)» |

---

## Narrativa

Como **usuario de Partes de Atención**, quiero que el **menú lateral, la miga del encabezado y los títulos de proceso** respeten mi **idioma activo** y muestren **iconos y textos** alineados al diseño UI profesional, para orientarme en la aplicación con la misma claridad que el prototipo PaqSuite **sin** ver captions en español fijo ni checkboxes/ticks fuera de lugar en el shell.

---

## Contexto funcional

Tras la oleada **O1** el tema y el footer del shell son coherentes con el SDK. La oleada **O2** cierra el **punto 5** del checklist host en lo que depende de **datos de menú + cableado i18n + migas** (§5A–5C aplicables al host). El SDK ya aporta estilos sidebar (`shell.css`); Partes debe alimentar catálogo `pq_menus` y conectar helpers (`MenuSidebar`, `ShellHeaderCrumb`).

Esta HU **no** cubre grillas booleanas ni refresh de `ProcessDataGrid` (**O3**), ni encabezados §4.4 filtros (**O4**).

---

## Decisiones producto (cierre A1)

| ID | Decisión |
|----|----------|
| **A1-01** | **O2 incluye:** `descripcion` ES en BD, `description_key` estable (`menu.desc.{menu_codigo}`), claves **`menu.desc.*` en los 5 locales**, y subtítulo en cabecera de proceso **donde ya existe** `usePartesProcessPageChrome` / `useProcessPageHeadFromMenu`. **O4** retoca maquetado §4.3 completo (eyebrow, copy largo, procesos sin chrome previo). |
| **A1-02** | Humo F1 O2: marcar **Visto** en [verificación Partes](../../../02-producto/GEN-101-ui-profesional-partes-verificacion.md) fila **5** para subítems **responsabilidad host**: **5.A3, 5.A6, 5.B1, 5.C1, 5.C6** (+ regresión **5.C3** footer O1). Subítems ya «Realizado» solo en SDK Framework se anotan como **heredado SDK** sin re-trabajo FE duplicado. |
| **A1-M1** | Convención catálogo: captions de **árbol de menú** (`menu.{menu_codigo}` / `labelKey`) en **`productI18n.ts`**; controles **toolbar/pie/brand** del sidebar en **`common.json`** (`menu.searchPlaceholder`, etc.) — sin duplicar la misma clave en ambos. |

---

## Alcance incluido

- Completar **`labelKey`** en todo `pq_menus` visible y paridad **es / en / pt / fr / it**.
- Seeds **`icon_name`** y **`process_type`** por proceso/agrupador según catálogo GEN-07 (CC-PQ #25: agrupador sin icono → carpeta SDK).
- Migración/update **`descripcion`** / **`description_key`** en instalaciones existentes (idempotente).
- **`ShellPage`:** migas topbar vía `resolveShellHeaderCrumb` + `ShellHeaderCrumb` (patrón PW); `MenuAuthProvider` con ítems ya cargados.
- **`PartesMenuSidebar`:** `t`, `locale`, `labels` traducidos (regla **42**); mobile policy sin romper i18n web.
- Títulos de proceso desde menú localizado (`useProcessMenuTitle` / chrome §4.3 parcial).
- **`php artisan paqsuite:menu-i18n:validate`** OK en entorno dev documentado.
- Sin regresión **`registerGridI18nResources`** + `syncDevExtremeLocale` (regla **43**).
- Actualizar `adopcion-ui-profesional-partes.md` (sección O2).
- Tests FE menú/shell; humo **ES + (EN o FR)**.

---

## Fuera de alcance

- Booleanos en grilla, `dataType boolean`, memo `platform` en grillas (**O3**).
- Filtros zona 2 §4.4 y ProcessPageHead completo en carga diaria/masivo (**O4**).
- ABM usuarios/roles/permisos presentación (**O7**).
- `pedidosWebShellMenuFix.css` o fork CSS menú (**47**).
- Cambio de permisos de menú o rutas de negocio Partes.

---

## Reglas de negocio

1. El menú se traduce en FE con `labelKey` + `t`; el `text` de la API queda como fallback español (SPEC-001-07).
2. Iconos solo del catálogo admitido por SDK; no inventar `dx-icon` custom en host.
3. Apariencia sigue por empresa (O1); menú avatar **sin** acción «Apariencia…» editable.
4. Filtros menú por rol Partes (cliente / supervisor / mobile) se mantienen.
5. Validación menú debe pasar antes de merge sin errores de claves faltantes.

---

## Criterios de aceptación

- [x] **CA-01:** Icono DX en menú (API/DML; F1) — humo browser expandido opcional.
- [ ] **CA-02:** Riel colapsado — **parcial F** (sin captura; SDK).
- [x] **CA-03:** Toolbar/pie i18n — tests + validate (F).
- [x] **CA-04:** FR/EN menú — tests Vitest (F).
- [x] **CA-05:** Miga topbar — tests `shellHeaderCrumbPartes` (F); DOM manual residual.
- [x] **CA-06:** `paqsuite:menu-i18n:validate` exit 0 (F).
- [x] **CA-07:** Sin fork CSS menú (F).
- [x] **CA-08:** Verif. fila 5 + adopción O2 (F).

---

## Escenarios Gherkin

```gherkin
Feature: Partes — menú e i18n UI profesional (O2)

  Scenario: Iconos semánticos en asistentes
    Given sesión supervisor con menú cargado
    When abre el menú lateral expandido
    Then el ítem Asistentes muestra un icono DevExtreme distinto del checkbox de grilla
    And el agrupador Archivos muestra icono de carpeta o el definido en catálogo

  Scenario: Cambio de idioma en menú
    Given sesión en español en dashboard Partes
    When el usuario cambia idioma a francés desde el header
    Then el árbol de menú muestra captions en francés
    And al abrir Consulta detallada el título de página está en francés

  Scenario: Miga en topbar
  Given sesión en español
  When navega a Archivos > Asistentes
  Then la barra superior muestra una miga con agrupador y proceso separados por ·

  Scenario: Validación i18n menú en CI o local
    Given catálogo pq_menus con labelKey en todos los nodos enabled
    When ejecuta paqsuite:menu-i18n:validate
    Then el comando termina con código 0
```

---

## Supuestos

- O1 en `develop` con `MenuAuthProvider` y pins documentados.
- SP menú expone `iconName`, `processType`, `labelKey` (laravel-core actual).
- Usuario smoke: supervisor con acceso a Archivos e Informes.

---

## Preguntas abiertas

| ID | Pregunta | Resolución |
|----|----------|------------|
| PO-O2-01 | ¿Iconos en raíces `10000`/`20000` explícitos o solo folder? | TR: listar en seed según prototipo Partes; default folder si falta |
| PO-O2-02 | ¿EN o FR obligatorio para F1? | TR: al menos uno; preferencia FR si ya hay smoke O1 parcial |

---

## Riesgos

- Seed O1 solo en rama feature → TR debe basarse en `develop` post-merge.
- `menu-i18n:validate` falla si `productI18n` no registra todas las `labelKey` nuevas.

---

## B1 — lista para TR

**Lista para TR: Sí** (decisiones A1 cerradas en esta HU).

---

## Trazabilidad

Índice oleadas: [README-GEN-101-ui-profesional-oleadas.md](../../../04-tareas/updates/100-SistemaPartes/README-GEN-101-ui-profesional-oleadas.md).