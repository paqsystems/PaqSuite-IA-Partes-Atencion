# TR-UI-PROF — Oleada O1′: selector empresas post-login (Partes)

| Campo | Valor |
|-------|--------|
| **ID** | TR-UI-PROF-partes-oleada-01-selector-empresas |
| **HU** | [HU-UI-PROF-partes-oleada-01-selector-empresas-update](../../../03-historias-usuario/updates/100-SistemaPartes/HU-UI-PROF-partes-oleada-01-selector-empresas-update.md) |
| **SPEC** | [SPEC-UI-PROF-partes-oleada-01-selector-empresas-update](../../../05-open-spec/updates/100-SistemaPartes/SPEC-UI-PROF-partes-oleada-01-selector-empresas-update.md) |
| **A1 SPEC** | [SPEC … A1](../../../05-open-spec/updates/100-SistemaPartes/SPEC-UI-PROF-partes-oleada-01-selector-empresas-update-A1-spec-ambiguity-review.md) |
| **SPEC transversal** | Framework `SPEC-001-ui-profesional-paqsuite` · `SPEC-001-05` (GEN-05) |
| **TR Framework prereq** | [TR-UI-PROF-sdk-3](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/04-tareas/updates/001-Generalidades/TR-UI-PROF-sdk-3-shell-login-grilla-boolean.md) (**T-S3-01b** `EmpresaSelectorPage`) |
| **Maestro** | [GEN-101-ui-profesional-partes-maestro.md](../../../02-producto/GEN-101-ui-profesional-partes-maestro.md) · **O1′** |
| **Épica Jira** | [PIAPARTES-102](https://paqsystems.atlassian.net/browse/PIAPARTES-102) |
| **Story Jira** | [PIAPARTES-103](https://paqsystems.atlassian.net/browse/PIAPARTES-103) |
| **Jira** | [PIAPARTES-104](https://paqsystems.atlassian.net/browse/PIAPARTES-104) |
| **Estado** | **Pendiente de Revisión** — Parte **D** 2026-12-21 |
| **Dependencias** | O1 **Finalizado**; pin `@paqsuite/react-core` con UI profesional GEN-05 (**SDK-3** publicado); `CLOUDSMITH_READ_TOKEN` para lock |
| **C1** | [Apto con observaciones](./TR-UI-PROF-partes-oleada-01-selector-empresas-update-C1-tr-ambiguity-review.md) (2026-12-21) |
| **D1** | [Plan aprobado](./TR-UI-PROF-partes-oleada-01-selector-empresas-update-D1-plan.md) (2026-12-21) |
| **GEN** | **GEN-05** · **GEN-19** · **GEN-04** · reglas **19**, **43**, **45**, **47** |

**Plantilla regla 19:** adoptar `EmpresaSelectorPage`; host = wrapper + pin + i18n + ops; sin fork CSS tiles.

---

## PO-08 — Documentación operativa

Añadir sección **O1′** en **`docs/06-operacion/adopcion-ui-profesional-partes.md`**: pin mínimo SDK-3, ritual bump, humo GEN-101 **4.5** (usuario lab **N>1**), URLs (`/select-empresa`), comando `npm run test` en ámbito selector. Enlace Framework [GEN-101 §4.5](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/02-producto/ui-professional/GEN-101-ui-profesional-verificacion.md) y adopción GEN-05 en ficha regla **44**.

---

## Decisiones TR (desde HU B1 — D1 confirma pin)

| ID | Decisión |
|----|----------|
| **TR-D-01** | **Wrapper:** eliminar `<main className="authPage">`; render directo de `EmpresaSelectorPage` o contenedor neutro `<div data-testid="shellSelectorPage">` (PO-A1-01). **`embedded={false}`** explícito u omitido (default). |
| **TR-D-02** | **Locale:** `const locale = normalizeLocale(getAuthSession()?.user.locale ?? getGuestLocale()) ?? 'es'` (misma fuente que login); prop `locale` al SDK (PO-A1-02 / B1-02). |
| **TR-D-03** | **i18n título:** props `title={t('company.selector.title', { defaultValue: '…' })}` y `hint` opcional `company.selector.hint` en **5 locales** (`es`, `en`, `pt`, `fr`, `it`) en `frontend/src/i18n/locales/*/common.json` si el pin **no** exporta `registerEmpresaSelectorI18nResources` (verificar `node_modules/@paqsuite/react-core` en D1 — R-O1p-07). |
| **TR-D-04** | **Bloqueo 0 empresas:** mantener `blockedMessage={t('shell.blockedNoCompany')}` (clave ya en host). |
| **TR-D-05** | **Post-select:** no tocar cuerpo de `onSelect` salvo refactor menor; **must** conservar `changeActiveEmpresa` → `patchAuthSession` → `applyPartesAppearance(getActiveEmpresaThemeFromSession(…))` → `syncPsShellBridgeTokens` → `navigate` (R-O1p-03). |
| **TR-D-06** | **Pin:** bump `@paqsuite/react-core` al **primer release Cloudsmith** que incluya **T-S3-01b** cerrado (Framework `VERSION` orientativo **≥ 2.4.30-beta.54**; D1 fija semver exacto). `paqsuite/laravel-core` solo si changelog oleada lo exige. Sin `file:` en lock hacia `develop`. |
| **TR-D-07** | **Lab humo:** documentar en ops usuario/tenant con **≥2** empresas y temas `paqsuite.*` distintos; si MONO prod N=1, humo solo en lab (SPEC §3.4). |
| **TR-D-08** | **Anti-fork:** `rg "authPage|pqAuthEmpresaSelector" frontend/src` sin nuevos usos en host salvo comentarios; sin `.css` nuevo para selector. |
| **TR-D-09** | **(C1)** D1 fija pin semver con evidencia T-S3-01b; F1 no cierra TR-CA-01 sin bump acordado; opcional limpiar `.authPage` huérfano en `index.css` si grep confirma cero usos. |
| **TR-D-03bis** | **(C1)** En Partes hoy **MUST** añadir `company.selector.title` (+ `hint` opcional) en 5 locales — no hay `registerEmpresaSelectorI18nResources` en pin beta.52. |

---

## Alcance D (tareas técnicas)

### T0 — Línea base (verificación pre-cambio)

| Archivo | Estado actual | Objetivo |
|---------|---------------|----------|
| `frontend/src/features/auth/ShellPage.tsx` — `SelectEmpresaPage` | `<main className="authPage">`, sin `locale` | TR-D-01, TR-D-02, TR-D-03, TR-D-04 |
| `frontend/src/app/AppRouter.tsx` | Ruta `/select-empresa` | Sin cambio de ruta |
| `frontend/src/features/partes/mobile/partesMobilePolicy.ts` | `/select-empresa` allowlist | Sin regresión |
| `frontend/src/main.tsx` | `auth.css` import O1 | Sin cambio salvo bump |

### T1 — Pin SDK y ritual bump (SPEC §3.2 A)

- Bump `frontend/package.json` según TR-D-06; `npm ci` con `CLOUDSMITH_READ_TOKEN`.
- Diff ritual: exports `EmpresaSelectorPage`, `AuthCardLayout`, changelog SDK-3; reglas **43** / **45** (`docs/01-arquitectura/ritual-bump-sdk.md` si aplica).
- Si pin no publicado: documentar en D1 `PAQ_REPO_LAB=1` local; PR productivo **espera** pin (R-O1p-05).

### T2 — Refactor `SelectEmpresaPage` (SPEC §3.2 B, B2, D, E)

- Aplicar TR-D-01…04 en `ShellPage.tsx`.
- Map `empresas` desde sesión sin cambiar forma (`id`, `nombreEmpresa`, `theme`).
- Verificar testids SDK: `empresaSelector.page`, `empresaSelector.option.{id}` (CA-09).

### T3 — Runtime tema al abrir (SPEC §3.2 C)

- Smoke/assert: al montar selector tras login, `document.documentElement.getAttribute('data-ps-theme')` coherente con sesión O1 (Vitest opcional con `jsdom` o nota F1).
- No reintroducir `applyDevExtremeTheme` legacy en esta ruta.

### T4 — i18n (SPEC §3.2 D)

- Añadir claves `company.selector.*` en 5 JSON si TR-D-03 aplica.
- **Prohibido** literales ES nuevos en JSX del wrapper.

### T5 — Tests unitarios (SPEC §3.2 H)

- Nuevo `frontend/src/features/auth/selectEmpresaPage.test.tsx` (helper `resolveSelectEmpresaLocale()` exportado desde el mismo módulo o `selectEmpresaLocale.ts` — C1):
  - Render con mock `EmpresaSelectorPage` / sesión: existe `shellSelectorPage`.
  - No contiene clase `authPage` en wrapper host.
  - `resolveSelectEmpresaLocale` devuelve locale de sesión o guest.
- `npm run test:run` verde (TR-CA-05).

### T6 — Documentación (SPEC §3.2 F, G)

- `adopcion-ui-profesional-partes.md` — sección **O1′** (TR-D-07).
- En F1: actualizar [GEN-101-ui-profesional-partes-verificacion.md](../../../02-producto/GEN-101-ui-profesional-partes-verificacion.md) fila **4.5** con evidencia.

### T7 — Pruebas E / humo F1

- **E:** `cd frontend && npm test` — **2026-12-21:** **87** archivos / **284** tests OK (incl. `selectEmpresaLocale`, `selectEmpresaPage`).
- **Humo manual F1:** login lab N>1 → `/select-empresa` → tiles + fondo coherente login; elegir 2 empresas con paletas distintas (CA-01, CA-02); 0 empresas (CA-07); idioma FR en título (CA-06).
- **E2E:** no obligatorio en TR salvo regresión detectada en D.
- **PHPUnit:** no ejecutado (sin cambio BE).

### T8 — Checklist merge (extracto)

- [x] C1 apto · D1 aprobado
- [x] TR-D-08 sin fork CSS host (`authPage` eliminado host + `index.css`)
- [x] Cadena post-select intacta (TR-D-05)
- [x] Pin **2.4.30-beta.54** + lock Cloudsmith (D 2026-12-21)
- [ ] Footer/login smoke ligero sin regresión (HU CA-05) — F1
- [ ] TR-CA-01 humo visual **4.5** — F1 lab N>1

---

## Superficie técnica

| Capa | Cambio |
|------|--------|
| **FE** | `ShellPage.tsx` (`SelectEmpresaPage`), i18n JSON, tests, posible bump pin |
| **BE** | **Sin cambio** (SPEC §3.3) |
| **SQL/SP** | **Sin cambio** |
| **Docs** | adopción O1′, verificación **4.5**, README oleadas |
| **Mobile** | Sin cambio patrón; ruta allowlist intacta |

---

## Fuera de alcance D

- `packages/js/react-core` — Framework **T-S3-01b**.
- API empresas / `resolveEmpresaGate` / gate MONO N=1.
- Avatar «cambiar empresa» (misma ruta `/select-empresa` puede reutilizarse; no es CA de cierre 4.5 si post-login OK).
- E2E Playwright dedicado salvo decisión en D1.

---

## Criterios TR (trazabilidad HU)

| ID TR | HU | Verificación |
|-------|-----|--------------|
| **TR-CA-01** | CA-01 | Humo `/select-empresa` + `data-ps-theme` con pin SDK-3 |
| **TR-CA-02** | CA-02 | Humo ≥2 temas `paqsuite.*` tras selección |
| **TR-CA-03** | CA-03 | PR sin CSS fork selector; TR-D-08 |
| **TR-CA-04** | CA-04 | Fila **4.5** verificación host |
| **TR-CA-05** | CA-05 | `npm run test:run` |
| **TR-CA-06** | CA-06 | Humo FR + claves `company.*` / props |
| **TR-CA-07** | CA-07 | Sesión vacía → blocked i18n |
| **TR-CA-08** | CA-08 | `data-ps-theme` al abrir selector |
| **TR-CA-09** | CA-09 | testids `shellSelectorPage` + SDK |
| **TR-CA-10** | CA-10 | Ops O1′ documentado |

---

## Trazabilidad HU → tarea

| HU CA | Tarea |
|-------|-------|
| CA-01 | T1, T2, T3, T7 |
| CA-02 | T2, T5, T7 |
| CA-03 | T2, T8, TR-D-08 |
| CA-04 | T6 |
| CA-05 | T5, T7 |
| CA-06 | T2, T4, T7 |
| CA-07 | T2, T4, T5 |
| CA-08 | T3, T7 |
| CA-09 | T2, T5 |
| CA-10 | T6 |

---

## Riesgos D

| Riesgo | Mitigación |
|--------|------------|
| SDK-3 no publicado | Lab `PAQ_REPO_LAB=1`; PR pin cuando Cloudsmith tenga T-S3-01b |
| MONO sin lab N>1 | TR-D-07 obligatorio en ops |
| Título ES default SDK | TR-D-03 |

---

## Historial

| Fecha | Parte | Nota |
|-------|-------|------|
| 2026-12-21 | C | TR-update O1′ creada — **Especificado** |
| 2026-12-21 | C1 | Apto con observaciones — TR-D-09 / TR-D-03bis |
| 2026-12-21 | D1 | Plan implementación aprobado |
| 2026-12-21 | D | FE: `selectEmpresaLocale`, wrapper, i18n, pin beta.54, tests (5), ops O1′ |
| 2026-12-21 | E | Vitest suite completa 87/284 OK |