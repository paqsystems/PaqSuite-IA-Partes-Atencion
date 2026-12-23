# Revisión de ambigüedad — TR-UI-PROF-partes-oleada-01-selector-empresas (O1′)

**TR:** [TR-UI-PROF-partes-oleada-01-selector-empresas-update.md](./TR-UI-PROF-partes-oleada-01-selector-empresas-update.md)  
**HU:** [HU-UI-PROF-partes-oleada-01-selector-empresas-update.md](../../../03-historias-usuario/updates/100-SistemaPartes/HU-UI-PROF-partes-oleada-01-selector-empresas-update.md)  
**SPEC:** [SPEC-UI-PROF-partes-oleada-01-selector-empresas-update.md](../../../05-open-spec/updates/100-SistemaPartes/SPEC-UI-PROF-partes-oleada-01-selector-empresas-update.md)  
**Fecha:** 2026-12-21 · Parte **C1**

## Resultado general

**Apto con observaciones** — Puede pasar a **D1/D** si D1 eleva a **MUST**: (1) criterio de pin SDK-3 verificable (T-S3-01b), (2) claves `company.selector.*` en 5 locales (no existe `registerEmpresaSelectorI18nResources` en pin actual), (3) lab N>1 documentado antes de F1 visual completo.

**Veredicto:** **Puede pasar a D1/D: Sí** (con observaciones obligatorias en D1).

## Hallazgos técnicos (repo)

| Hallazgo | Evidencia |
|----------|-----------|
| Wrapper legacy | `ShellPage.tsx` `SelectEmpresaPage`: `<main className="authPage">` + `EmpresaSelectorPage` sin prop `locale` |
| CSS host `authPage` | `frontend/src/index.css` `.authPage { max-width: 28rem; … }` — **solo** usado por selector hoy; pisa layout full-screen del SDK |
| Ruta | `AppRouter.tsx` `/select-empresa` → `SelectEmpresaPage` |
| Pin actual | `@paqsuite/react-core` **2.4.30-beta.52** — sin `registerEmpresaSelectorI18nResources` en paquete instalado |
| SDK layout | `EmpresaSelectorPage` monta `AuthCardLayout` con `embedded=false` (Framework source) |
| Post-select O1 | Cadena `changeActiveEmpresa` → `applyPartesAppearance` → `syncPsShellBridgeTokens` presente en wrapper |
| i18n bloqueo | `shell.blockedNoCompany` en 5 locales `common.json` |
| i18n título | Sin claves `company.selector.*` en host |
| Mobile | `partesMobilePolicy.ts` incluye `/select-empresa` |
| Tests | Sin `ShellPage` / `selectEmpresaPage` Vitest dedicado aún |
| Framework pin SoT | `VERSION` react-core **2.4.30-beta.54** (orientativo TR-D-06) |

## Ambigüedades críticas

| ID | Tema | Riesgo |
|----|------|--------|
| **C1-01** | **Pin vs CA-01 visual** | Host en **beta.52** puede implementar wrapper/i18n/tests antes del bump; **CA-01 / TR-CA-01** exigen UI SDK-3. Dos devs podrían cerrar D sin bump y declarar F1 “parcial” sin criterio. |
| **C1-02** | **TR-D-03 condicional** | “Si el pin no exporta register…” — hoy **no** exporta; D1 debe **asumir MUST** altas `company.selector.title` (+ hint opcional) en 5 JSON, no bifurcar en implementación. |

## Ambigüedades menores

| ID | Tema | Nota |
|----|------|------|
| C1-M1 | **Ruta T0 `frontend/main.tsx`** | Corregido a `frontend/src/main.tsx` en TR (typo C). |
| C1-M2 | **`.authPage` en `index.css`** | Tras TR-D-01, clase puede quedar huérfana; D1: eliminar regla o comentar deuda si ningún otro uso (grep actual: solo selector). |
| C1-M3 | **TR-CA-08 en Vitest** | T3 “opcional jsdom”; D1: humo manual F1 suficiente si no hay helper estable de tema en test. |
| C1-M4 | **Avatar → `/select-empresa`** | `ShellPage` navega a misma ruta al cambiar empresa; fuera de alcance TR pero **beneficia** CA-01 — no regresión en humo breve. |
| C1-M5 | **Lab datos** | TR-D-07 sin usuario concreto; ops debe nombrar credencial en T6 (PO-O1p-01). |
| C1-M6 | **E2E** | Coherente HU/TR — Vitest + humo manual. |

## Contradicciones TR ↔ HU ↔ SPEC

| Tema | Nota |
|------|------|
| Ninguna bloqueante | TR-CA-01…10 cubren CA-01…10; sin cambio API alineado SPEC §3.3 |
| Dependencia Framework | TR prereq sdk-3 coherente con SPEC §6 |

## Supuestos detectados

- Login/`me` siguen entregando `empresas[]` con `theme` (O1).
- `auth.css` en bootstrap suficiente tras quitar `authPage`.
- Bump laravel-core no requerido salvo changelog SDK-3.

## Preguntas para decisión humana

Ninguna **bloqueante** para D1.

## Recomendaciones de ajuste (TR / D1)

1. **TR-D-09 (C1):** D1 documenta semver pin **mínimo** con checklist: changelog Framework T-S3-01b + humo visual 4.5; no marcar TR-CA-01 OK en F1 sin pin acordado.
2. **TR-D-03:** tratar como **obligatorio** en Partes (C1-02) hasta que SDK exporte register GEN-05.
3. **T5:** extraer `resolveSelectEmpresaLocale()` (misma expresión TR-D-02) en `features/auth/` para test unitario sin montar DX.
4. **T6:** tabla lab: tenant, usuario, N empresas, temas distintos.
5. **TR T0:** ruta `src/main.tsx`.

## Checklist 10 ejes (resumen)

| Eje | Resultado |
|-----|-----------|
| 1 Alcance | OK — FE + docs; ⊆ HU/SPEC |
| 2 Actores | OK — autenticado web |
| 3 API / BE | OK — sin cambio |
| 4 Seguridad | OK — ruta tras login; sin API nueva |
| 5 Datos / seed | Observación — lab N>1 en ops (C1-M5) |
| 6 UI / flujo | OK — TR-D-01/05 claros |
| 7 i18n | Observación — C1-02 MUST claves host |
| 8 Tests | OK — T5 + humo; TR-CA mapeados |
| 9 Dependencias | Observación — C1-01 pin SDK-3 |
| 10 Coherencia | OK — typo main.tsx corregido en TR |

## Veredicto

**Puede pasar a D1/D: Sí** (con observaciones C1-01, C1-02 y recomendaciones TR-D-09 en D1).