# Verificación del agente — TR-UI-PROF-partes-oleada-01-runtime (F1)

**TR:** [TR-UI-PROF-partes-oleada-01-runtime-update.md](./TR-UI-PROF-partes-oleada-01-runtime-update.md)  
**Fecha:** 2026-12-15 (ART)  
**Partes:** E (tests) + F1 (humo subset O1)

---

## Resultado

**Aprobado con observaciones**

---

## Evidencia revisada

| Eje | Evidencia |
|-----|-----------|
| Alcance O1 | Runtime `applyPartesAppearance`, BE `theme` / `installationName`, footer 46, GEN-06 sin reload, pins beta.52 / laravel beta.49 |
| Código | `gen19HostWiring.test.ts` (O1 shell/footer/bootstrap), wiring estático ShellPage |
| Backend | PHPUnit login/me + augmenter + resolvers |
| Frontend | Vitest 248 tests; login DEV cargó `--ps-font-body` y layout GEN-04 |
| Tests | Ver sección Tests |
| TR-CA-01 hex | Sin override `.dx-datagrid-rowsview`. Hex residuales en `index.css` / dominio con `var(--pq-*, fallback)` — no introducido por O1; deuda previa documentada |
| TR-CA-04 | Grep: 0 coincidencias `dx-datagrid-rowsview` en `frontend/src` |

---

## Hallazgos críticos

Ninguno bloqueante para merge técnico O1.

---

## Advertencias

1. **Humo autenticado (5, 6, 9.x, footer en shell):** login browser/API devolvió **401** contra `backend/.env` actual (distinto al SQLite de `RefreshDatabase` en Feature tests). No se pudo validar footer vivo ni ABM preview en esta sesión.
2. **`PAQ_REPO_LAB=1`:** faltaba alias Vite `@paqsuite/react-core/paq.css` — corregido en `vite.config.ts` (junto a auth/shell.css).
3. **`data-ps-theme` en login sin sesión:** valor observado `azul` (eje paleta SDK); sesión autenticada debe reflejar `paqsuite.*` desde login/me (cubierto por tests API).
4. **`npm run typecheck`:** falla por deuda TS preexistente del repo (no regresión O1 en tests Vitest).
5. **TR-CA-03 tres apariencias visuales:** no hay capturas; evidencia **lógica** vía tests `resolveSessionThemeKey` + normalización PHP stock→paqsuite.

---

## Tests (Parte E)

| Comando | Resultado |
|---------|-----------|
| `cd frontend && npm test` | **OK** — 78 files, **248** tests |
| `cd backend && vendor\bin\phpunit tests\Unit\EmpresaShellThemeResolverTest.php tests\Unit\Support\EmpresaThemeCatalogTest.php tests\Unit\SessionAuthPayloadAugmenterTest.php tests\Feature\ApiV1AuthAndSystemTest.php` | **OK** — 8 tests (incl. login/me `theme` + `installationName`) |

**Añadidos en E:** `applyPartesAppearance.test.ts`, `SessionAuthPayloadAugmenterTest.php`, ampliación `ApiV1AuthAndSystemTest`, fixes `shellI18n.test.ts` / `ReportDesignerHostPage.test.ts`, tests O1 en `gen19HostWiring.test.ts`.

---

## Humo F1 (subset O1)

| Ítem verificación | Estado | Nota |
|-------------------|--------|------|
| **1** Login | **Visto (parcial)** | `http://127.0.0.1:3102/login?cliente=DEMO` — DX, i18n, `--ps-font-body` IBM Plex Sans |
| **5** Shell parcial | **Pendiente humo auth** | Wiring footer/tema verificado en código + tests |
| **6** Grilla | **Pendiente humo auth** | — |
| **9.1–9.2** ABM empresas | **Pendiente humo auth** | Callbacks `applyPartesAppearance` en código |
| **Footer 46** | **Pendiente humo auth** | `empresa`/`cliente` cableado en `ShellPage.tsx` |
| **TR-CA-03** 3 temas | **Visto (tests)** | Tres claves `paqsuite.*` en test Vitest + normalización SP resolver |

---

## Pendientes

- Humo manual autenticado en entorno con tenant/credenciales válidos (o tras `paqsuite:installation:update` local).
- Parte **F** openspec-05 / cierre usuario si aplica.
- Parte **N** PR cuando el usuario lo pida.

---

## Recomendación final

**Apto para revisión humana** de O1: tests E verdes y contrato login/me demostrado en Feature tests. Completar humo visual shell/grilla/ABM cuando el backend local acepte login `DEMO` + seed documentado.