# TR-UI-PROF — Oleada O1: runtime apariencia MONO (Partes)

| Campo | Valor |
|-------|--------|
| **HU** | [HU-UI-PROF-partes-oleada-01](../../../03-historias-usuario/100-SistemaPartes/HU-UI-PROF-partes-oleada-01-runtime.md) |
| **SPEC** | [SPEC-UI-PROF-partes-oleada-01](../../../05-open-spec/100-SistemaPartes/SPEC-UI-PROF-partes-oleada-01-runtime.md) |
| **SPEC transversal** | Framework `SPEC-001-ui-profesional-paqsuite` |
| **Maestro** | [GEN-101-ui-profesional-partes-maestro.md](../../../02-producto/GEN-101-ui-profesional-partes-maestro.md) |
| **Jira** | Proyecto **PIAPARTES** · Epic Framework **PIAFRAME-166** |
| **Estado** | **Finalizado** (Parte I — unificación 2026-12-16; D+E+F1 2026-12-15) |
| **Verificación F1** | [D-VERIFICACION-TR-UI-PROF-partes-oleada-01-runtime-F1.md](./D-VERIFICACION-TR-UI-PROF-partes-oleada-01-runtime-F1.md) — **Aprobado con observaciones** |
| **Dependencias** | O0: `@paqsuite/react-core` ≥ **2.4.30-beta.51**; `paqsuite/laravel-core` según ritual bump oleada |
| **C1** | [TR-...-C1-tr-ambiguity-review.md](../updates/100-SistemaPartes/TR-UI-PROF-partes-oleada-01-runtime-update-C1-tr-ambiguity-review.md) |
| **D1** | [D1-TR-UI-PROF-partes-oleada-01](../updates/100-SistemaPartes/d1/D1-TR-UI-PROF-partes-oleada-01-runtime-update.md) |
| **GEN** | GEN-19, GEN-06, GEN-04, GEN-05, GEN-02, 46 |

## PO-08 — Documentación operativa

Crear/actualizar **`docs/06-operacion/adopcion-ui-profesional-partes.md`** en este repo; enlace al SoT Framework `docs/06-operacion/adopcion-ui-profesional.md` (ruta GitHub Framework).

## Alcance D (espejo TR-SPEC-101-071 + gaps Partes)

### T1 — Pin SDK y ritual bump

- Bump `frontend/package.json` → `@paqsuite/react-core` ≥ **2.4.30-beta.51**; `backend/composer.json` → `paqsuite/laravel-core` alineado changelog oleada (mínimo compatible GEN-06 IAT-79 / shell bridge).
- Regenerar `package-lock.json` / `composer.lock` con `CLOUDSMITH_READ_TOKEN` (no `file:` en PR).
- Diff `@paqsuite/create-app` misma oleada: `main.tsx`, `i18n.ts` (`registerGridI18nResources`, `registerEmpresasAdminI18nResources`), exports `applyPsAppearance`, `syncPsShellBridgeTokens`.
- Actualizar `docs/01-arquitectura/ritual-bump-sdk.md` si cambia pin documentado.

### T2 — Frontend runtime (`applyPartesAppearance`)

- Nuevo módulo `frontend/src/theme/applyPartesAppearance.ts` (patrón `applyPedidosWebAppearance` PW): `resolveSessionThemeKey` / `resolvePaqsuiteThemeKey` + `applyPsAppearance`.
- Nuevo `frontend/src/theme/model/normalizeThemeKey.ts` (o equivalente): **no** convertir `paqsuite.orange.compact` → `generic.light` antes de runtime.
- Deprecar camino productivo en `devExtremeThemeSwitcher.ts`: retirar `applyShellTokens` / `PENDING_EMPRESA_THEME_KEY` / `reloadOnGroupChange` de flujos shell; mantener tests migrados o shim mínimo bootstrap si TR lo documenta.
- `frontend/src/app/providers/ThemeProvider.tsx`: usar `applyPartesAppearance` + `resolveSessionThemeKey`.
- `frontend/src/main.tsx`: bootstrap pre-mount con tema sesión almacenada (patrón PW `resolveSessionThemeKey(getStoredSession()…)`).
- `frontend/src/features/auth/authBootstrap.ts` / post-login: aplicar tema empresa tras login.
- `frontend/src/features/auth/ShellPage.tsx` (`AuthenticatedShell`): `useEffect` → `syncPsShellBridgeTokens()` cuando cambie tema activo de sesión.

### T3 — Backend sesión MONO (tema empresa)

- Introducir `App\Services\Auth\EmpresaShellThemeResolver` (espejo PW): primera empresa habilitada en `pq_empresa` → `EmpresaThemeCatalog::toUiTheme`.
- Extender `SpUserEmpresasResolver::resolveForUser` para incluir **`theme`** (`paqsuite.*`) por empresa vía `UserEmpresasQueryRepository` / SP existente.
- Opcional según contrato actual: campo top-level `theme` en payload login/`me` para MONO (empresa única) — documentar en OpenAPI si se agrega.
- Alinear `EmpresaThemeCatalog` / `EmpresasController` con persistencia **`paqsuite.*`** canónica (IAT-79) si el pin laravel-core/SDK lo exige; migración datos stock→`paqsuite.*` solo si TR acota script idempotente.

### T4 — GEN-06 wrapper empresas

- `frontend/src/features/admin/security/EmpresasAdminPage.tsx`: importar `applyPartesAppearance`; callbacks preview/restore/saved; **`reloadOnGroupChange: false`** implícito (no pasar reload).
- Verificar `registerEmpresasAdminI18nResources(i18n, 'common')` en bootstrap (ficha GEN-06 regla 44).

### T5 — Limpieza CSS

Inventario D1 (ejecutar en D):

```text
rg "#[0-9A-Fa-f]{3,8}" frontend/src --glob "*.{css,tsx,ts}"
rg "\.dx-datagrid-rowsview" frontend/src
rg "shellAppearanceBridge|applyShellTokens" frontend/src
```

- Eliminar o acotar overrides prohibidos (regla **44**). CSS dominio legítimo conservar (`partesMobileProcess.css`, etc.).

### T6 — Footer regla 46

- Verificar `ShellLayout` SDK recibe `footer.empresa` = código tenant y `footer.cliente` = nombre instalación (backend `installationName` o equivalente Partes); corregir wiring en `ShellPage.tsx` si duplica tenant.

### T7 — Documentación

- Completar `docs/06-operacion/adopcion-ui-profesional-partes.md` (pin, orden CSS, runtime, smoke, lab).

### T8 — Tests y smoke

- Actualizar `devExtremeThemeSwitcher.test.ts` → tests de `normalizeThemeKey` / `applyPartesAppearance`.
- Vitest: `resolveSessionThemeKey` conserva `paqsuite.*`.
- PHPUnit: `EmpresaShellThemeResolverTest` (mock repository).
- Humo manual F1: filas **1, 5 parcial, 6, 9.1–9.2, footer** en [verificación](../../../02-producto/GEN-101-ui-profesional-partes-verificacion.md).
- **Residual (dic-2026):** fila **4.5** selector post-login — fuera del cierre O1; **TR-update O1** tras UI profesional GEN-05 en pin SDK-3 (Framework).

## Fuera de alcance D

- Menú iconos (O2), §4.3/§4.4 carga diaria (O4), Smart Capture shell IA (O5).
- Presentación UI profesional de `/select-empresa` (GEN-101 **4.5**) — ver TR-update O1 + SDK-3 Framework.
- `npm run build:mobile` salvo regresión por touch accidental — no es CA O1.

## Criterios TR

| ID | Verificación |
|----|----------------|
| TR-CA-01 | Script/grep hex documentado en PR |
| TR-CA-02 | `npm run test:run` (Vitest tema) + PHPUnit resolver |
| TR-CA-03 | Evidencia 3 temas en F1 (capturas o nota humo) |
| TR-CA-04 | Checklist CA-O1-04 footer + grilla sin override rowsview |
| TR-CA-05 | Preview ABM: modal abierto tras Aplicar |

## BD / BE

- Sin migrate obligatorio salvo que IAT-79 exija ampliar whitelist/`pq_empresa.theme` length — si aplica, script idempotente en `backend/scripts/sql/` documentado en PR.
- Acceso negocio por SP (regla **74**).

## Estrategia de pruebas (§8)

| Capa | Qué |
|------|-----|
| Unit PHP | `EmpresaShellThemeResolver`, normalización tema |
| Unit FE | `normalizeThemeKey`, `applyPartesAppearance` (mock `applyPsAppearance`) |
| Integración | Login/me incluye `theme` en empresas (Feature test existente o nuevo) |
| Manual F1 | 3 apariencias, ABM preview, consulta detallada o asistentes grilla |

## Tareas resumen

| ID | Tarea |
|----|--------|
| T-PARTES-O1-01 | T1 pin + locks |
| T-PARTES-O1-02 | T2 runtime FE |
| T-PARTES-O1-03 | T3 backend sesión |
| T-PARTES-O1-04 | T4 EmpresasAdmin |
| T-PARTES-O1-05 | T5 CSS + T6 footer |
| T-PARTES-O1-06 | T7 doc + T8 tests/smoke |