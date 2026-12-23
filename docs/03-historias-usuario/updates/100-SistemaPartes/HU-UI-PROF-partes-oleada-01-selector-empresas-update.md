# HU-UI-PROF — Oleada O1′: selector empresas post-login (Partes)

| Campo | Valor |
|-------|--------|
| **ID** | HU-UI-PROF-partes-oleada-01-selector-empresas |
| **SPEC origen** | [SPEC-UI-PROF-partes-oleada-01-selector-empresas-update](../../../05-open-spec/updates/100-SistemaPartes/SPEC-UI-PROF-partes-oleada-01-selector-empresas-update.md) |
| **A1 SPEC** | [Revisión ambigüedad SPEC](../../../05-open-spec/updates/100-SistemaPartes/SPEC-UI-PROF-partes-oleada-01-selector-empresas-update-A1-spec-ambiguity-review.md) — apto con observaciones |
| **SPEC transversal** | Framework `SPEC-001-ui-profesional-paqsuite` (**SDK-3**) · `SPEC-001-05` (GEN-05) |
| **Maestro** | [GEN-101-ui-profesional-partes-maestro.md](../../../02-producto/GEN-101-ui-profesional-partes-maestro.md) · **O1′** |
| **Épica Framework** | [PIAFRAME-166](https://paqsystems.atlassian.net/browse/PIAFRAME-166) |
| **Épica producto Jira** | [PIAPARTES-102](https://paqsystems.atlassian.net/browse/PIAPARTES-102) |
| **Jira** | [PIAPARTES-103](https://paqsystems.atlassian.net/browse/PIAPARTES-103) |
| **Oleada** | O1′ — Selector post-login UI profesional (GEN-101 **4.5**) |
| **Superficie** | Web: ruta `/select-empresa` tras login. Mobile: sin rediseño (policy existente). |
| **Prioridad** | Must (cierra hueco visual entre auth y shell; checklist **4.5**) |
| **Estado** | **Especificado** — Parte **B** / **B1** / **C** ✓ 2026-12-21 |
| **Dependencias** | O1 **Finalizado**; pin `@paqsuite/react-core` con UI profesional en `EmpresaSelectorPage` (**SDK-3** / TR-UI-PROF-sdk-3) |
| **TR** | [TR-UI-PROF-partes-oleada-01-selector-empresas-update](../../../04-tareas/updates/100-SistemaPartes/TR-UI-PROF-partes-oleada-01-selector-empresas-update.md) · Jira [PIAPARTES-104](https://paqsystems.atlassian.net/browse/PIAPARTES-104) |
| **GEN** | **GEN-05** (`EmpresaSelectorPage`) · **GEN-19** (tema post-select, ya cableado O1) · **GEN-04** (gate auth) |

**Plantilla regla 19:**  
Selector post-login Partes: adoptar **GEN-05** (`EmpresaSelectorPage`). No reimplementar tiles ni CSS en el host. SoT visual: Framework SDK-3 + `auth.css` / tokens `--ps-*`. Host: wrapper `SelectEmpresaPage`, bump pin, `locale` + i18n `company.*`, humo `/select-empresa`, doc ops O1′.

---

## Trazabilidad SPEC

| Referencia SPEC | Entregable / criterio HU |
|-----------------|--------------------------|
| §3.1 ruta `AppRouter` | Mantener; sin mover ruta |
| §3.2 **A** pin SDK-3 | Alcance pin; CA-01; regla 4 |
| §3.2 **B** wrapper PO-A1-01 | CA-03, CA-08; decisiones PO-A1-01 |
| §3.2 **B2** `locale` | CA-06; PO-A1-02 |
| §3.2 **C** `data-ps-theme` al abrir | CA-01, **CA-08** |
| §3.2 **D** i18n `company.*` + `shell.blockedNoCompany` | CA-06, CA-07; regla 5; R-O1p-07 |
| §3.2 **E** `data-testid` | **CA-09** |
| §3.2 **F** ops O1′ | **CA-10** |
| §3.2 **G** checklist **4.5** | CA-04 |
| §3.2 **H** Vitest wrapper | CA-05 |
| §3.4 fila N>1 / selección / 0 / MONO N=1 | Gherkin + CA-01…02, CA-07 |
| CA-O1p-01…05 | CA-01…05 |
| R-O1p-01…07 | Reglas de negocio 1…10 |
| §6 dependencias lab N>1 | Supuestos; PO-O1p-01 |

### Entregables técnicos (previsión TR — sin ampliar alcance SPEC)

| Capa | Artefacto |
|------|-----------|
| FE | `frontend/src/features/auth/ShellPage.tsx` — `SelectEmpresaPage` (wrapper + props SDK) |
| FE | `frontend/package.json` / `package-lock.json` — pin `@paqsuite/react-core` SDK-3 |
| FE | `frontend/src/i18n/locales/{es,en,pt,fr,it}/common.json` — claves `company.*` si faltan para título/hint (R-O1p-07) |
| FE | Test Vitest bajo `frontend/src/` si cambia markup (`ShellPage` o módulo dedicado) |
| Docs | `docs/06-operacion/adopcion-ui-profesional-partes.md` — sección **O1′** |
| Docs | `docs/02-producto/GEN-101-ui-profesional-partes-verificacion.md` — fila **4.5** en F1 |
| Ops | Lab humo N>1 documentado (usuario/tenant) en adopción O1′ |

---

## Narrativa

Como **usuario de Partes con más de una empresa habilitada**, quiero **elegir empresa en una pantalla post-login con la misma apariencia profesional** que login y recuperación de clave, para continuar al shell sin un salto visual ni estilos legacy en el selector.

---

## Contexto funcional

Tras **O1**, el runtime de tema (`applyPartesAppearance`, `data-ps-theme`) ya aplica al shell; la ruta `/select-empresa` sigue envolviendo `EmpresaSelectorPage` en `<main className="authPage">`, lo que **duplica o pisa** el layout auth del SDK (`AuthCardLayout` interno al export GEN-05).

En **MONO** con una sola empresa el gate omite el selector en flujo normal; el humo del checklist **4.5** usa **lab N>1** documentado en ops.

Esta HU **no** cubre «cambiar empresa» desde avatar ni cambios de API SPEC-001-05.

---

## Decisiones producto (A1)

| ID | Decisión |
|----|----------|
| **PO-A1-01** | No `authPage` ni segundo layout auth: `EmpresaSelectorPage` default (`embedded=false`) ya incluye `AuthCardLayout`; wrapper host como máximo contenedor neutro con `data-testid="shellSelectorPage"`. |
| **PO-A1-02** | Pasar `locale` activo del shell/login a `EmpresaSelectorPage` (orden de tiles). |
| **A1-M2** | Pin semver mínimo → fijar en **TR D1** al publicar SDK-3. |
| **A1-M5** | Props `title` / `hint` con `t('company.*')` si el pin no registra i18n GEN-05 en bootstrap. |
| **B1-01** | `embedded` permanece **false** (default); no usar modo `embedded` salvo que una TR futura lo exija con layout host explícito (fuera de O1′). |
| **B1-02** | **Locale en ruta suelta:** `SelectEmpresaPage` no está bajo `ShellPage`; resolver locale como login: `normalizeLocale(getAuthSession()?.user.locale ?? getGuestLocale())` (equivalente a PO-A1-02 / SPEC B2). |
| **B1-03** | **`shell.blockedNoCompany`** ya existe en 5 locales del host; **título selector** hoy depende del default ES del SDK — TR debe cubrir `company.*` en 5 locales si el pin SDK-3 no registra copy GEN-05. |

---

## Alcance incluido

- Bump pin `@paqsuite/react-core` (y laravel-core si el release lo exige) según **SDK-3**; ritual bump reglas **43** / **45**.
- Refactor `SelectEmpresaPage`: retirar `authPage`; cablear `locale`; i18n existente `shell.blockedNoCompany` + `company.*` en título/hint si aplica.
- Conservar cadena post-select: `changeActiveEmpresa` → `applyPartesAppearance` → `syncPsShellBridgeTokens` → `navigate`.
- Verificar `data-ps-theme` / tokens al abrir selector (herencia O1; sin runtime legacy).
- Documentar sección **O1′** en `adopcion-ui-profesional-partes.md` (humo N>1, pin).
- Vitest mínimo si cambia markup del wrapper (assert `shellSelectorPage`, ausencia de `authPage`, props `locale` si testeable).
- Cierre checklist host fila **4.5** en F1 (referencia Framework §4.5).
- Humo manual: foco visible y fondo coherente con login (SPEC §3.4); tras `firstLogin` o change-password si el gate redirige a selector.

---

## Fuera de alcance

- Estilos y markup de tiles dentro de `packages/js/react-core` (**Framework SDK-3**).
- API empresas, `X-Company-Id`, `resolveEmpresaGate`, auto-select N=1 MONO.
- CSS fork `pqAuthEmpresaSelector*` o copia de `auth.css` en el host.
- Mobile kardex / policy **O9**.
- Rediseño «cambiar empresa» desde menú avatar.

---

## Reglas de negocio

1. El selector usa exclusivamente el export **GEN-05**; el host no duplica tiles ni buscador DX.
2. Tras elegir empresa, **must** aplicarse el tema `paqsuite.*` de la fila seleccionada antes de mostrar el shell destino (R-O1p-03).
3. Sin nuevos colores hex ni overrides en CSS host sobre auth/selector (R-O1p-02, R-O1p-06).
4. Locks Cloudsmith en PR a `develop`; sin `file:` commiteado (R-O1p-04).
5. Usuario con **0** empresas ve mensaje bloqueado traducido; la pantalla no queda en blanco.
6. Flujo login → forgot → selector mantiene contratos GEN-04 sin cambio de envelope.
7. Si el pin SDK-3 no está en Cloudsmith, no mergear a `develop` con `file:` en lock (R-O1p-05); lab documentado en TR.
8. Props del SDK: `empresas`, `onSelect`, `blockedMessage` obligatorias; no omitir `theme` en el map de sesión (ya presente en línea base §3.1).
9. Ruta `/select-empresa` permanece en policy mobile allowlist sin rediseño native (**O9**).
10. Título/hint del selector no pueden quedar solo en español del default SDK si el usuario tiene locale distinto (R-O1p-07).

---

## Criterios de aceptación

### CA-01 — Apariencia alineada (CA-O1p-01)

**Dado** un usuario de lab con **≥2** empresas y pin **SDK-3** acordado  
**Cuando** navega a `/select-empresa` tras login  
**Entonces** la pantalla muestra tiles DX legibles, tipografía cuerpo coherente con login y `data-ps-theme` en el documento.

### CA-02 — Tema tras selección (CA-O1p-02)

**Dado** dos empresas de lab con paletas `paqsuite.*` distintas  
**Cuando** el usuario selecciona cada una en turnos  
**Entonces** el shell/dashboard refleja `data-ps-theme` acorde a la empresa elegida.

### CA-03 — Sin fork CSS host (CA-O1p-03)

**Dado** el diff de la oleada en `frontend/src`  
**Cuando** se revisa CSS y wrapper del selector  
**Entonces** no hay hojas nuevas que dupliquen `EmpresaSelectorPage` / `auth.css` del SDK ni wrapper `authPage` legacy.

### CA-04 — Checklist 4.5 (CA-O1p-04)

**Dado** el cierre F1 de la TR  
**Cuando** se actualiza [GEN-101-ui-profesional-partes-verificacion.md](../../../02-producto/GEN-101-ui-profesional-partes-verificacion.md)  
**Entonces** la fila **4.5** queda marcada con evidencia (nota o captura).

### CA-05 — Tests (CA-O1p-05)

**Dado** el ámbito de cambios de la TR  
**Cuando** se ejecuta `npm run test:run` en `frontend`  
**Entonces** Vitest queda verde y no hay regresión de humo ligero login/forgot.

### CA-06 — Locale e i18n (§3.2 B2, D)

**Dado** idioma **FR** (u otro distinto de ES) activo antes del selector  
**Cuando** se muestra `/select-empresa`  
**Entonces** título/hint/bloqueo usan claves i18n del host (no literal ES fijo del SDK como único texto visible).

### CA-07 — Cero empresas (§3.4)

**Dado** sesión con lista de empresas vacía  
**Cuando** el usuario llega al selector  
**Entonces** se muestra `blockedMessage` traducido (`shell.blockedNoCompany`) sin error de render.

### CA-08 — Tokens al abrir (§3.2 C)

**Dado** runtime O1 activo tras login  
**Cuando** se renderiza `/select-empresa`  
**Entonces** `document.documentElement` conserva `data-ps-theme` y variables `--ps-*` coherentes (sin reset a runtime auth legacy).

### CA-09 — Testids estables (§3.2 E)

**Dado** la pantalla del selector con empresas  
**Cuando** se inspecciona el DOM  
**Entonces** existen `data-testid="shellSelectorPage"` y los del SDK (`empresaSelector.page`, `empresaSelector.option.{id}` por fila).

### CA-10 — Documentación ops (§3.2 F)

**Dado** el cierre de implementación  
**Cuando** se revisa `adopcion-ui-profesional-partes.md`  
**Entonces** incluye subsección **O1′** con pin mínimo SDK-3 e instrucciones humo **N>1**.

---

## Escenarios Gherkin

```gherkin
Feature: Partes — selector empresas UI profesional (O1′)

  Scenario: Tiles legibles tras login multi-empresa
    Given un usuario con acceso a al menos dos empresas en lab
    And el tema runtime O1 ya está activo en documento
    When completa login y es redirigido a "/select-empresa"
    Then ve la lista de empresas como tiles DevExtreme
    And no hay doble marco auth legacy alrededor del SDK
    And data-testid "shellSelectorPage" está presente

  Scenario: Aplicar tema al elegir empresa
    Given el usuario en "/select-empresa"
    When selecciona una empresa con tema paqsuite distinto al default
    Then applyPartesAppearance aplica la paleta de esa empresa
    And el usuario llega al destino del shell sin pantalla rota

  Scenario: Sin empresas habilitadas
    Given sesión sin empresas en el payload
    When abre "/select-empresa"
    Then ve el mensaje de bloqueo i18n
    And no puede continuar al shell operativo

  Scenario: MONO una empresa omite selector
    Given instalación MONO con una sola empresa para el usuario
    When completa login
    Then no permanece en "/select-empresa" en el flujo normal

  Scenario: Idioma distinto de español en el selector
    Given el usuario con locale "fr" persistido en sesión
    When navega a "/select-empresa"
    Then el título o hint visible no es únicamente el literal español por defecto del SDK
    And el mensaje de bloqueo usa la clave shell.blockedNoCompany si no hay empresas

  Scenario: Post first-login hacia selector
    Given un usuario multi-empresa que debe completar first-login o cambio de clave obligatorio
    When finaliza ese flujo y el gate de empresas aplica
    Then llega a "/select-empresa" con la misma familia visual auth que el login
```

---

## Supuestos explícitos

- `main.tsx` sigue importando `auth.css` / `paq.css` desde O1.
- Framework entrega UI profesional en `EmpresaSelectorPage` en el pin referenciado por SDK-3.
- Lab N>1 existe o se documenta seed/SQL en ops para humo **4.5** en instalación MONO.

---

## Preguntas abiertas

| ID | Pregunta | Nota |
|----|----------|------|
| PO-O1p-01 | ¿Usuario/tenant canónico para humo N>1 en dev Partes? | Resolver en ops § O1′ (no bloquea B/C). |
| PO-O1p-02 | ¿Versión exacta del pin en PR productivo? | TR D1 tras publicación SDK-3. |
| PO-O1p-03 | Nombres exactos de claves `company.*` en JSON host | TR: alinear a catálogo SDK-3 si existe; si no, prefijo `company.selector.*` en 5 locales |

---

## Riesgos de ambigüedad

- Pin SDK-3 no publicado → cierre visual incompleto hasta bump; lab `PAQ_REPO_LAB=1` temporal (R-O1p-05).
- Humo MONO sin lab multi-empresa → 4.5 no verificable en prod N=1.
- Cierre visual CA-01 depende de Framework; host puede cerrar wrapper/i18n/tests antes del pin publicado.

---

## B1 — enriquecimiento (2026-12-21)

| Verificación B1 | Resultado |
|-----------------|-----------|
| CA del SPEC sin hueco en HU | CA-01…10 cubren §3.2 y CA-O1p-01…05 |
| Gherkin camino feliz / error / edge | Multi-empresa, 0 empresas, MONO N=1, locale, first-login |
| Alcance ≠ SPEC | Sin ampliación |
| Entregables TR identificables | Tabla arriba |

**Lista para TR: Sí con observaciones** (PO-O1p-01 lab; PO-O1p-02 pin; PO-O1p-03 claves `company.*`; humo visual CA-01 sujeto a SDK-3).

**Evidencia leída:** SPEC-update O1′ completo · A1 · HU post-B · línea base `SelectEmpresaPage` en `ShellPage.tsx` (wrapper `authPage`, sin `locale`).

---

## Trazabilidad

Índice oleadas: [README-GEN-101-ui-profesional-oleadas.md](../../../04-tareas/updates/100-SistemaPartes/README-GEN-101-ui-profesional-oleadas.md). Humo: [GEN-101-ui-profesional-partes-verificacion.md](../../../02-producto/GEN-101-ui-profesional-partes-verificacion.md) · **4.5**.