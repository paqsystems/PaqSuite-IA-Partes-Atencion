# Plan de implementación — TR-UI-PROF-partes-oleada-01-selector-empresas (O1′)

**TR:** [TR-UI-PROF-partes-oleada-01-selector-empresas-update.md](./TR-UI-PROF-partes-oleada-01-selector-empresas-update.md)  
**C1:** [TR-…-C1-tr-ambiguity-review.md](./TR-UI-PROF-partes-oleada-01-selector-empresas-update-C1-tr-ambiguity-review.md)  
**Jira:** [PIAPARTES-104](https://paqsystems.atlassian.net/browse/PIAPARTES-104)  
**Fecha:** 2026-12-21 · Parte **D1**

## Alcance entendido

Cerrar oleada **O1′** GEN-101 punto **4.5** en Partes (solo **frontend web** + **docs ops**): alinear `/select-empresa` al patrón **GEN-05** del pin **SDK-3** — quitar wrapper `authPage`, cablear `locale` e i18n título, conservar cadena tema post-select O1, bump `@paqsuite/react-core` cuando Cloudsmith exponga **T-S3-01b**, Vitest mínimo y humo lab **N>1**. Sin API/SP, sin CSS fork tiles, sin rediseño mobile.

**Humo F1:** `/select-empresa` tras login multi-empresa; ≥2 paletas `paqsuite.*`; idioma FR en copy visible; fila **4.5** en checklist host.

## Fuentes leídas

- **SPEC:** `docs/05-open-spec/updates/100-SistemaPartes/SPEC-UI-PROF-partes-oleada-01-selector-empresas-update.md`
- **HU:** `docs/03-historias-usuario/updates/100-SistemaPartes/HU-UI-PROF-partes-oleada-01-selector-empresas-update.md`
- **TR:** T0–T8, TR-D-01…09, TR-D-03bis, TR-CA-01…10
- **C1:** C1-01 pin visual, C1-02 i18n MUST, hallazgos `authPage` / `index.css`
- **Código:** `ShellPage.tsx` (`SelectEmpresaPage`), `AppRouter.tsx`, `LoginPage.tsx` (patrón `getGuestLocale`), `index.css` (`.authPage`), `partesMobilePolicy.ts`, pin `package.json` **beta.52**
- **Framework:** TR-UI-PROF-sdk-3 T-S3-01b; `VERSION` react-core **beta.54**

## Impacto esperado

### Base de datos

Sin cambio.

### Backend

Sin cambio.

### Frontend

| Archivo | Cambio |
|---------|--------|
| **`features/auth/selectEmpresaLocale.ts`** | **Nuevo** — `resolveSelectEmpresaLocale()` = `normalizeLocale(getAuthSession()?.user.locale ?? getGuestLocale()) ?? 'es'` (TR-D-02, testeable C1). |
| **`features/auth/ShellPage.tsx`** | `SelectEmpresaPage`: quitar `<main className="authPage">`; wrapper `<div data-testid="shellSelectorPage">`; props `locale`, `title`/`hint` vía `t('company.selector.*')`; resto TR-D-04/05. |
| **`i18n/locales/*/common.json`** (5) | **Nuevo** `company.selector.title`, opcional `company.selector.hint` (TR-D-03bis **MUST**). |
| **`index.css`** | Si grep post-cambio: **eliminar** bloque `.authPage` huérfano (C1-M2 / TR-D-09). |
| **`package.json` / `package-lock.json`** | Bump `@paqsuite/react-core` a release con T-S3-01b (objetivo **≥ 2.4.30-beta.54** si publicado). |
| **`features/auth/selectEmpresaPage.test.tsx`** | **Nuevo** — mock `@paqsuite/react-core` `EmpresaSelectorPage`; asserts wrapper + locale helper. |

**No tocar:** `AppRouter` ruta, `changeActiveEmpresa` semántica, `packages/js/react-core` (Framework).

### Mobile

Sin cambio UI. Verificar `partesMobilePolicy.test.ts` en suite completa si existe (no bloqueante).

### Tests

| Capa | Archivo / comando |
|------|-------------------|
| Vitest | `selectEmpresaLocale.test.ts` + `selectEmpresaPage.test.tsx` |
| **E** | `cd frontend && npm run test:run -- selectEmpresa` |
| PHPUnit | No |
| E2E | No obligatorio TR |
| **F1 manual** | Ver § Humo abajo |

### Documentación

- `docs/06-operacion/adopcion-ui-profesional-partes.md` — nueva sección **## Oleada O1′ — selector post-login (GEN-05 / 4.5)** (después de O3): pin, URL, lab N>1, comandos test, criterio F1 visual.
- `docs/02-producto/GEN-101-ui-profesional-partes-verificacion.md` — fila **4.5** en F1.
- `TR` — enlazar este D1; estado al cerrar D.

### DevOps

- Requiere `CLOUDSMITH_READ_TOKEN` para `npm ci` tras bump.
- Sin migrate/seed obligatorio; **lab N>1** puede necesitar alta manual segunda fila `pq_empresa` + usuario (documentar en ops, no script nuevo salvo ya exista en repo).

## Orden de trabajo

1. **Pin (T1):** Comprobar registry `@paqsuite/react-core@2.4.30-beta.54` (o primera versión changelog con T-S3-01b). Si OK: bump + `npm ci`. Si no: seguir D con beta.52 documentando **TR-CA-01 parcial** hasta bump (C1-01).
2. **Tests primero (T5):** `selectEmpresaLocale.ts` + tests; luego `selectEmpresaPage.test.tsx` con mock SDK (fallará hasta paso 3).
3. **i18n (T4):** Añadir `company.selector.title` / `hint` en 5 `common.json` (ES alineado a copy SDK «Seleccione la empresa»).
4. **Refactor wrapper (T2):** `SelectEmpresaPage` según TR-D-01…05; import `resolveSelectEmpresaLocale`.
5. **CSS (TR-D-09):** Quitar `.authPage` de `index.css` si sin referencias.
6. **Anti-fork (TR-D-08):** `rg "authPage|pqAuthEmpresaSelector" frontend/src`.
7. **Docs (T6):** Sección O1′ en adopción + plantilla tabla lab (tenant, usuario, empresas, temas).
8. **E:** Vitest selectEmpresa + regresión `npm run test:run` si tiempo.
9. **F1:** Humo browser + actualizar fila **4.5**; no cerrar TR-CA-01 completo sin pin SDK-3 si visual aún legacy.

## Humo manual (D1-07)

| Paso | Criterio |
|------|----------|
| Lab | Usuario con **≥2** empresas en sesión; temas `paqsuite.*` distintos (editar en ABM empresas si hace falta). |
| Login | `/?cliente={tenant}` → credenciales → llegada a `/select-empresa` si gate aplica. |
| Visual | Tiles legibles; sin columna estrecha 28rem; fondo coherente con login; `data-ps-theme` en documento. |
| Select | Elegir empresa A → shell; volver vía avatar «cambiar empresa» si habilitado; elegir B → tema distinto. |
| i18n | Cambiar idioma en login (FR) antes de selector → título traducido. |
| 0 empresas | Simular sesión vacía (test o lab) → `shell.blockedNoCompany`. |

**Lab pendiente documentar en ops:** si no hay usuario N>1 en DEV, D anota procedimiento (segunda empresa + permiso usuario) en adopción O1′ — sin inventar SQL fuera de TR salvo script ya existente en repo.

## Riesgos

| Riesgo | Mitigación |
|--------|------------|
| beta.54 no en Cloudsmith | Wrapper + i18n + tests en D; F1 visual diferido; R-O1p-05 |
| Sin lab N>1 | Documentar; CA-01/02 F1 bloqueados hasta lab |
| `changeActiveEmpresa` async | No alterar orden `applyPartesAppearance` antes `navigate` (TR-D-05) |
| Avatar reusa misma ruta | Humo breve al cambiar empresa (C1-M4) |

## Tests a ejecutar (cierre D)

```powershell
cd c:\Programacion\PaqSuite-IA-Partes-Atencion\frontend
npm run test:run -- selectEmpresa

rg "authPage|pqAuthEmpresaSelector" src
```

## Dudas / bloqueos

| Ítem | Estado |
|------|--------|
| Rama Git | Trabajar en **rama actual** del usuario; no crear rama sin consentimiento (regla **19**) |
| Pin exacto | **D1-01:** intentar **2.4.30-beta.54**; si 404, mantener beta.52 y anotar en PR |
| Usuario lab N>1 | **D1-02:** documentar en ops; opcional validar con humano en F1 |

Ningún bloqueo SPEC/HU/TR para iniciar **D** (wrapper + i18n + tests).

## Confirmación de alcance

- **Sin cambio funcional fuera de SPEC/HU/TR: Sí** — presentación selector + pin + docs 4.5; sin API, sin gate MONO, sin Framework SDK en host.

## Decisiones D1 cerradas (C1 + TR)

| ID | Decisión |
|----|----------|
| **D1-01** | Pin objetivo **≥ 2.4.30-beta.54** si disponible en Cloudsmith; TR-CA-01 completo solo con T-S3-01b en pin instalado (C1-01 **MUST**). |
| **D1-02** | i18n **MUST** `company.selector.title` (+ `hint` opcional) en 5 locales — no esperar register SDK (TR-D-03bis). |
| **D1-03** | Helper **`resolveSelectEmpresaLocale`** en módulo dedicado; `SelectEmpresaPage` lo usa (T5/C1). |
| **D1-04** | Wrapper = `<div data-testid="shellSelectorPage">` + `EmpresaSelectorPage` hijo directo; sin `authPage` (TR-D-01). |
| **D1-05** | Tras refactor, **eliminar** `.authPage` de `index.css` si grep cero matches (TR-D-09). |
| **D1-06** | **Humo F1:** `/select-empresa` + cambio paleta + FR; checklist **4.5**; avatar cambio empresa smoke opcional breve. |
| **D1-07** | No E2E nuevo en D salvo regresión detectada. |
| **D1-08** | `laravel-core` sin bump salvo incompatibilidad npm pin (improbable O1′). |

## Mapa tarea TR → pasos D

| TR | Paso D |
|----|--------|
| T1 | 1 |
| T5 | 2 |
| T4 | 3 |
| T2 | 4 |
| T3 | 4 + F1 |
| T6 | 7 + F1 fila 4.5 |
| T7 / E | 8 |
| T8 | checklist PR |

## Aprobación D1

**Plan aprobado para Parte D** — 2026-12-21 (SDD D1).