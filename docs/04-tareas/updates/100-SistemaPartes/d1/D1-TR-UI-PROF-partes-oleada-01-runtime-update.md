# Plan de implementación — TR-UI-PROF-partes-oleada-01 (O1 runtime MONO)

| Campo | Valor |
|-------|--------|
| **TR** | [TR-UI-PROF-partes-oleada-01](../../100-SistemaPartes/TR-UI-PROF-partes-oleada-01-runtime.md) |
| **C1** | [C1 tr-ambiguity-review](../TR-UI-PROF-partes-oleada-01-runtime-update-C1-tr-ambiguity-review.md) — **Apto con observaciones** |
| **Fecha** | 2026-12-15 · Parte **D1** |
| **Estado** | **Planificado** — **sin implementación D** hasta autorización explícita del usuario |

## Alcance entendido

Oleada **O1**: llevar Partes MONO al runtime UI profesional del SDK (pin ≥ beta.51, `applyPsAppearance`, tema sesión desde `pq_empresa`, shell bridge, ABM empresas preview sin reload, limpieza CSS conflictiva, footer regla 46, doc adopción). Sin menú iconos, §4.3 carga diaria, ni Smart Capture drawer.

## Fuentes leídas

- SPEC/HU/TR O1 (este repo)
- Plan maestro: `~/.cursor/plans/ui_profesional_partes_tango_890d960c.plan.md` § Partes O1–O10
- PW: `applyPedidosWebAppearance.ts`, `SessionContextBuilder.php`, `EmpresaShellThemeResolver.php`, `ShellLayout.tsx` (sync bridge)
- Partes: `devExtremeThemeSwitcher.ts`, `ThemeProvider.tsx`, `ShellPage.tsx` (footer), `SpUserEmpresasResolver.php`, `LoginController.php`
- Grep inventario: `applyShellTokens` solo en `devExtremeThemeSwitcher.ts`; **sin** `.dx-datagrid-rowsview` en host; hex en `index.css`, `MasivoInformarConfirmDialog.css`, `partesMobileProcess.css` (muchos como fallback `var(..., #hex)`)

## Decisiones propuestas (cerrar en D)

| ID | Decisión |
|----|----------|
| **C1-01** | **Fase O1:** API admin + sesión exponen `paqsuite.*`; `EmpresaThemeCatalog` persiste `paqsuite.*` (alinear IAT-79 / pin laravel-core). Script SQL idempotente stock→`paqsuite.*` solo si lab tiene filas legacy — opcional mismo PR. |
| **C1-02** | Footer: `empresa` = `resolvePlatformCliente()` (código tenant); `cliente` = nombre instalación desde backend (`installationName` en login/me o atributo middleware GEN-19). Investigar payload actual `SessionPayloadBuilder` / health en D. |
| **C1-M2** | Grilla F1: **`/partes/informes/consulta-detallada`** (ProcessDataGrid representativo). |

## Impacto esperado

### Base de datos

- Posible script idempotente actualizar `pq_empresa.theme` stock → `paqsuite.*` (solo si datos legacy).
- Sin cambio esquema salvo longitud columna si TR descubre límite.

### Backend

| Archivo / área | Acción |
|----------------|--------|
| `EmpresaShellThemeResolver.php` | **Crear** (espejo PW) |
| `SpUserEmpresasResolver.php` | Añadir `theme` → `toUiTheme()` |
| `UserEmpresasResolver.php` | Actualizar phpdoc return type |
| `LoginController.php` / `MeController.php` | Tema top-level MONO opcional desde resolver |
| `EmpresaThemeCatalog.php` / `EmpresasController.php` | Persistencia `paqsuite.*` |
| Tests | `EmpresaShellThemeResolverTest`, feature login `theme` |

### Frontend

| Archivo / área | Acción |
|----------------|--------|
| `applyPartesAppearance.ts` | **Crear** |
| `theme/model/normalizeThemeKey.ts` | **Crear** + tests |
| `devExtremeThemeSwitcher.ts` | Reducir a shim bootstrap o eliminar usos productivos |
| `ThemeProvider.tsx`, `main.tsx`, `authBootstrap.ts` | Cablear `applyPartesAppearance` |
| `ShellPage.tsx` | `syncPsShellBridgeTokens`; corregir `footer` props |
| `EmpresasAdminPage.tsx` | `applyPartesAppearance` |
| `i18n.ts` | Verificar `registerEmpresasAdminI18nResources` + grid register |
| CSS | Revisar `index.css` alertas (migrar a tokens si TR CA exige); **no** tocar dominio masivo/mobile salvo conflicto grilla |

### Tests

- Vitest: `normalizeThemeKey.test.ts`, migrar `devExtremeThemeSwitcher.test.ts`
- PHPUnit: resolver + login envelope
- Manual F1: 3 temas, ABM preview, consulta detallada, footer

### Documentación

- `docs/06-operacion/adopcion-ui-profesional-partes.md` (completar en D)
- `docs/01-arquitectura/mono-abm-empresas-gen06.md` — nota preview sin reload
- Maestro O1 estado → tras F1

### DevOps

- Bump locks con `CLOUDSMITH_READ_TOKEN`; si O0 no listo, solo lab local `PAQ_REPO_LAB=1` sin commit `file:`

## Orden de trabajo

1. **T1** Pin + `npm ci` / `composer install` + diff create-app anotado.
2. **T3** Backend resolver + empresas con `theme` (+ tests PHP).
3. **T2** `applyPartesAppearance` + ThemeProvider/main/authBootstrap.
4. **T4** EmpresasAdmin + registro i18n SDK si falta.
5. **Shell** `syncPsShellBridgeTokens` + footer T6.
6. **T5** Grep CSS; retirar `applyShellTokens` path.
7. **T7–T8** Doc adopción, Vitest, humo F1 subset verificación.

## Riesgos

| Riesgo | Mitigación |
|--------|------------|
| O0 no en Cloudsmith | Lab documentado; PR pin cuando publicado |
| Migración tema BD | Script opcional; dual read stock/paqsuite en catalog hasta migrar |
| Footer sin `installationName` BE | Spike en paso 2 Me/health; fallback documentado en F1 |
| Regresión i18n menú/grilla | Smoke FR + tests existentes menú |

## Tests a ejecutar (E)

```text
cd frontend && npm run test:run
cd backend && vendor/bin/phpunit --filter=EmpresaShellTheme
```

(+ feature login si se añade)

## Dudas / bloqueos

- Confirmar en D si `UserEmpresasQueryRepository` ya trae `theme` desde SP (lectura rápida laravel-core / SpCaller).
- Jira PIAPARTES: crear al iniciar D (usuario/regla).

## Confirmación de alcance

- **Sin cambio funcional fuera de SPEC/HU/TR O1: Sí** (solo presentación/runtime tema + footer datos canónicos + pin).
- **Implementación D:** pendiente autorización explícita del usuario tras este D1.