# SPEC-UI-PROF — Oleada O1′ (Partes): selector empresas post-login

## Metadatos

| Campo | Valor |
|-------|--------|
| **ID** | SPEC-UI-PROF-partes-oleada-01-selector-empresas |
| **Título** | Selector de empresas post-login — UI profesional (GEN-101 **4.5**) |
| **Épica / carpeta** | `100-SistemaPartes` / GEN-101 |
| **Estado** | **Pendiente** (Parte **A** ✓ 2026-12-20 · **A1** ✓ 2026-12-21 — apto con observaciones) |
| **Tipo** | SPEC-update (oleada **O1′**; no reabre O1 **Finalizado**) |
| **Origen producto** | [GEN-101-partes-oleada-O1-prime-selector-empresas.md](../../../02-producto/GEN-101-partes-oleada-O1-prime-selector-empresas.md) |
| **SPEC base host** | [SPEC-UI-PROF-partes-oleada-01-runtime](../../100-SistemaPartes/SPEC-UI-PROF-partes-oleada-01-runtime.md) · ítem **J** (diferido a esta oleada) |
| **SPEC transversal** | Framework [SPEC-001-ui-profesional-paqsuite](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/05-open-spec/updates/001-Generalidades/SPEC-001-ui-profesional-paqsuite.md) (**SDK-3**) · [SPEC-001-05](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/05-open-spec/001-Generalidades/SPEC-001-05-selector-empresas.md) (contrato GEN-05) |
| **Maestro host** | [GEN-101-ui-profesional-partes-maestro.md](../../../02-producto/GEN-101-ui-profesional-partes-maestro.md) · fila **O1′** |
| **Humo host** | [GEN-101-ui-profesional-partes-verificacion.md](../../../02-producto/GEN-101-ui-profesional-partes-verificacion.md) · punto **4.5** · Framework [GEN-101-ui-profesional-verificacion.md §4.5](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/02-producto/ui-professional/GEN-101-ui-profesional-verificacion.md) |
| **HU** | [HU-UI-PROF-partes-oleada-01-selector-empresas-update](../../../03-historias-usuario/updates/100-SistemaPartes/HU-UI-PROF-partes-oleada-01-selector-empresas-update.md) · Jira [PIAPARTES-103](https://paqsystems.atlassian.net/browse/PIAPARTES-103) |
| **TR** | [TR-UI-PROF-partes-oleada-01-selector-empresas-update](../../../04-tareas/updates/100-SistemaPartes/TR-UI-PROF-partes-oleada-01-selector-empresas-update.md) · Jira [PIAPARTES-104](https://paqsystems.atlassian.net/browse/PIAPARTES-104) |
| **Épica Framework Jira** | [PIAFRAME-166](https://paqsystems.atlassian.net/browse/PIAFRAME-166) · [TR-UI-PROF-sdk-3](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/04-tareas/updates/001-Generalidades/TR-UI-PROF-sdk-3-shell-login-grilla-boolean.md) |
| **Jira** | [PIAPARTES-102](https://paqsystems.atlassian.net/browse/PIAPARTES-102) |

**Plantilla regla 19:**  
Oleada O1′ Partes: adoptar **GEN-05** (`EmpresaSelectorPage`), **GEN-19** (`applyPartesAppearance` tras selección, ya cableado en O1), **GEN-04** (gate auth sin cambiar contrato API). No reimplementar tiles, layout ni CSS del selector en el host. SoT visual: Framework prototipo + `auth.css` / `.ps-login` de SDK-3. Host: wrapper `SelectEmpresaPage`, bump pin SDK, humo `/select-empresa`, doc operativa § O1′.

---

## 1. Problema

Tras cerrar **O1** (runtime `data-ps-theme`, `applyPartesAppearance`, preview ABM), la ruta **`/select-empresa`** sigue montando `EmpresaSelectorPage` con contenedor legacy (`authPage`) y estilos auth **pre-UI-profesional** del SDK (`pqAuthEmpresaSelector*`). Eso rompe la continuidad visual con login/forgot (**GEN-101 1–4**) y deja el punto **4.5** en **Pendiente** en el checklist host.

En **MONO** con una sola empresa el selector **no** se muestra en flujo normal; aun así el humo **4.5** debe poder ejecutarse (usuario N>1 o lab documentado).

---

## 2. Objetivo oleada O1′

Cerrar **GEN-101 4.5** en Partes: pantalla post-login con la **misma identidad UI profesional** que el bloque auth (tokens `--ps-*`, tipografía IBM Plex / Space Grotesk vía SDK), manteniendo el comportamiento actual de `changeActiveEmpresa`, `applyPartesAppearance` y `syncPsShellBridgeTokens` tras elegir empresa.

---

## 3. Alcance

### 3.1 Línea base host (ya existe — no rehacer)

| Pieza | Ubicación | Notas |
|-------|-----------|--------|
| Ruta | `AppRouter` → `/select-empresa` → `SelectEmpresaPage` | Mantener |
| SDK | `EmpresaSelectorPage` + props `empresas`, `onSelect`, `blockedMessage` | Sin fork del componente |
| Tema post-select | `applyPartesAppearance` + `getActiveEmpresaThemeFromSession` + `syncPsShellBridgeTokens` | Patrón O1 |
| CSS global auth | `main.tsx` importa `auth.css` del SDK | O1 |

### 3.2 Incluido (esta oleada)

| # | Tema |
|---|------|
| A | **Dependencia pin:** `@paqsuite/react-core` con UI profesional en `EmpresaSelectorPage` según release **SDK-3** Framework (TR-UI-PROF-sdk-3); ritual bump reglas **43** / **45** |
| B | **Wrapper host (PO-A1-01):** `EmpresaSelectorPage` con `embedded=false` (default) ya monta `AuthCardLayout` en el SDK — el host **no** envuelve con `authPage`, `AuthLoginLayout` ni segundo layout auth; como mucho contenedor neutro con `data-testid="shellSelectorPage"`. Eliminar `<main className="authPage">` actual si pisa tokens UI profesional. |
| B2 | **Locale (PO-A1-02):** pasar prop `locale` al selector (misma convención que login / shell activo). |
| C | **Documento:** `document.documentElement` con `data-ps-theme` / tokens cargados al abrir selector (herencia O1; verificar, no reintroducir runtime legacy) |
| D | **i18n:** claves `company.*` / `shell.blockedNoCompany` vía `t()` existente; sin literales ES nuevos |
| E | **`data-testid`:** conservar `shellSelectorPage`; respetar testids SDK (`empresaSelectorPage`, tiles) |
| F | **Ops:** sección **O1′** en `docs/06-operacion/adopcion-ui-profesional-partes.md` (humo N>1, pin mínimo) |
| G | **Verificación:** marcar **4.5** en checklist host al F1 |
| H | **Tests:** actualizar/añadir Vitest mínimo del wrapper si cambia markup (ruta/humo); sin E2E obligatorio salvo TR |

### 3.3 Fuera de alcance

| Tema | Nota |
|------|------|
| Implementación visual en `packages/js/react-core` | Framework **SDK-3** (TR PIAFRAME-172) |
| API `GET /empresas`, `X-Company-Id`, persistencia `localStorage` | SPEC-001-05 — sin cambio |
| «Cambiar empresa» desde avatar (misma UI o no) | HU/TR GEN-05 hermana; no bloquea **4.5** si post-login queda OK |
| Lógica `resolveEmpresaGate` / auto N=1 en MONO | Sin regresión; no rediseñar gate |
| CSS fork tipo `pqAuthEmpresaSelector*` en `frontend/src` | **Prohibido** (regla **19**, **47**) |
| Mobile policy / kardex | **O9**; ruta en allowlist se mantiene |

### 3.4 Humo manual (CA agregados)

| Escenario | Criterio |
|-----------|----------|
| Usuario **N>1** empresas habilitadas | Tras login (y tras `firstLogin`/change-password si aplica) → `/select-empresa` con tiles legibles, foco visible, fondo coherente con login |
| Selección | Navega al destino acordado (dashboard/shell); tema de la empresa elegida aplicado (`data-ps-theme` coherente) |
| **0** empresas | Mensaje bloqueado i18n (`blockedMessage`), sin pantalla rota |
| MONO **N=1** | Flujo omite selector (comportamiento actual); humo **4.5** usa lab con usuario multi-empresa |

---

## 4. Reglas

| ID | Regla |
|----|--------|
| R-O1p-01 | Selector = export **GEN-05**; host solo wrapper, props y tema post-select |
| R-O1p-02 | Sin nuevos hex ni overrides en `auth.css` del host |
| R-O1p-03 | Tras selección: **must** `applyPartesAppearance` + `syncPsShellBridgeTokens` (no eliminar cadena O1) |
| R-O1p-04 | Bump SDK solo con locks Cloudsmith; sin `file:` en PR a `develop` |
| R-O1p-05 | Si el pin SDK-3 no está publicado: TR documenta lab `PAQ_REPO_LAB=1` temporal; PR productivo espera pin |
| R-O1p-06 | **PO-A1-01:** prohibido layout auth duplicado alrededor de `EmpresaSelectorPage` (`embedded=false`) |
| R-O1p-07 | Título/hint del selector vía `t('company.*')` en props SDK si el pin no trae i18n GEN-05 registrado (M5 A1) |

---

## 5. Criterios de aceptación (SPEC)

- [ ] **CA-O1p-01:** Con pin SDK-3 acordado, `/select-empresa` muestra UI alineada al prototipo Framework (tiles DX, tipografía cuerpo, `data-ps-theme` activo).
- [ ] **CA-O1p-02:** Al elegir empresa, shell/dashboard abre con tema `paqsuite.*` de la fila seleccionada (humo ≥1 cambio de paleta entre dos empresas de lab).
- [ ] **CA-O1p-03:** Sin CSS nuevo en host que duplique `EmpresaSelectorPage` / `auth.css` del SDK.
- [ ] **CA-O1p-04:** Checklist host fila **4.5** actualizada en F1 con evidencia (nota o captura).
- [ ] **CA-O1p-05:** `npm run test:run` (Vitest) verde en ámbito TR; sin regresión login/forgot smoke ligero.

---

## 6. Dependencias

| Dependencia | Bloqueo |
|-------------|---------|
| **Framework SDK-3** (`EmpresaSelectorPage` UI profesional) | **Must** para cierre visual completo; host puede preparar wrapper antes si SDK expone layout estable |
| **O1 Finalizado** | Tema runtime y `applyPartesAppearance` |
| **CLOUDSMITH_READ_TOKEN** | Lock pin |
| Lab multi-empresa | Datos SQL/seed documentados en ops si MONO prod tiene N=1 |

---

## 7. SDD

| Parte | Artefacto |
|-------|-----------|
| A0 | [PIAPARTES-102](https://paqsystems.atlassian.net/browse/PIAPARTES-102) |
| A | Este SPEC-update |
| A1 | [Informe](./SPEC-UI-PROF-partes-oleada-01-selector-empresas-update-A1-spec-ambiguity-review.md) — **Apto con observaciones** |
| B | [HU-update](../../../03-historias-usuario/updates/100-SistemaPartes/HU-UI-PROF-partes-oleada-01-selector-empresas-update.md) ✓ 2026-12-21 |
| B1 | HU enriquecida ✓ 2026-12-21 — **Lista para TR: Sí con observaciones** |
| C | [TR-update](../../../04-tareas/updates/100-SistemaPartes/TR-UI-PROF-partes-oleada-01-selector-empresas-update.md) ✓ 2026-12-21 |
| C1 | [TR C1](./../../../04-tareas/updates/100-SistemaPartes/TR-UI-PROF-partes-oleada-01-selector-empresas-update-C1-tr-ambiguity-review.md) — apto con observaciones ✓ 2026-12-21 |
| D1 | [Plan](./../../../04-tareas/updates/100-SistemaPartes/TR-UI-PROF-partes-oleada-01-selector-empresas-update-D1-plan.md) ✓ 2026-12-21 |
| D | TR **Pendiente de Revisión** ✓ 2026-12-21 |
| E | Vitest 87 archivos / 284 tests OK (2026-12-21) |
| F1… | Humo **4.5** pendiente |

---

## 8. Historial

| Fecha | Parte | Nota |
|-------|-------|------|
| 2026-12-20 | A0 | Epic Backlog PIAPARTES-102 |
| 2026-12-20 | A | SPEC-update O1′ creado |
| 2026-12-21 | A1 | Revisión ambigüedad — apto con observaciones; PO-A1-01/02 en §3.2 y §4 |
| 2026-12-21 | B | HU-update O1′ · PIAPARTES-103 |
| 2026-12-21 | B1 | Enriquecimiento HU — lista para TR con observaciones |
| 2026-12-21 | C | TR-update O1′ · PIAPARTES-104 |
| 2026-12-21 | C1 | TR apta para D1 — observaciones pin + i18n |
| 2026-12-21 | D1 | Plan O1′ aprobado |
| 2026-12-21 | D | Implementación host O1′ (pin beta.54, wrapper, i18n, tests) |
| 2026-12-21 | E | Vitest frontend suite completa verde |