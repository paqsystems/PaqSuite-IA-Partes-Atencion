# Adopción — UI profesional PaqSuite (Partes-Atención)

SoT épica: Framework [SPEC-001-ui-profesional](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/05-open-spec/updates/001-Generalidades/SPEC-001-ui-profesional-paqsuite.md).

SoT operativo transversal: Framework [adopcion-ui-profesional.md](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/06-operacion/adopcion-ui-profesional.md).

**Maestro oleadas host:** [GEN-101-ui-profesional-partes-maestro.md](../02-producto/GEN-101-ui-profesional-partes-maestro.md) · **O1–O2 Finalizado** (Parte I 2026-12-16): [TR O1](../04-tareas/100-SistemaPartes/TR-UI-PROF-partes-oleada-01-runtime.md) · [TR O2](../04-tareas/100-SistemaPartes/TR-UI-PROF-partes-oleada-02-menu-i18n.md).

**Piloto de referencia:** PedidosWeb [TR-SPEC-101-071](https://github.com/paqsystems/PaqSuite-IA-PedidosWeb/blob/develop/docs/04-tareas/updates/101-PedidosWeb/TR-SPEC-101-071-ui-profesional-adopcion-sdk.md).

---

## Estado de adopción (2026-12-15)

| Ítem | Estado |
|------|--------|
| Imports `paq.css` + `shell.css` + `auth.css` en `main.tsx` | Hecho |
| Runtime `applyPsAppearance` vía `applyPartesAppearance` | Hecho (O1 D) |
| Tema sesión desde `pq_empresa` (`paqsuite.*`) | Hecho — login/`me` + `resolveSessionThemeKey` |
| `syncPsShellBridgeTokens` en shell | Hecho — `ShellPage` |
| Pin `@paqsuite/react-core` **2.4.30-beta.54** | Hecho (O1′ D 2026-12-21; SDK-3 selector) |
| Pin `paqsuite/laravel-core` **1.3.18-beta.49** | Hecho (O1 D) |
| Verificación GEN-101 host | [GEN-101-ui-profesional-partes-verificacion.md](../02-producto/GEN-101-ui-profesional-partes-verificacion.md) |

---

## Pin SDK (objetivo oleada O1)

| Paquete | Pin objetivo |
|---------|----------------|
| `@paqsuite/react-core` | **2.4.30-beta.54** (O1′ GEN-05 / SDK-3) |
| `paqsuite/laravel-core` | **1.3.18-beta.49** |
| `paqsuite/laravel-core` | Alineado ritual bump producto (`docs/01-arquitectura/ritual-bump-sdk.md`) |

Instalación: `CLOUDSMITH_READ_TOKEN` (regla BASE **45**). Lab local sin publicar pin: `PAQ_REPO_LAB=1` — **no** commitear `file:` al Framework.

---

## CSS — orden obligatorio (host)

Igual que Framework adopción:

1. Tema DevExtreme vía **`applyPsAppearance`** (no importar DX dentro de `paq.css`).
2. `import '@paqsuite/react-core/paq.css'`
3. `import '@paqsuite/react-core/auth.css'` (login GEN-04)
4. `import '@paqsuite/react-core/shell.css'`

CSS **dominio** permitido: pantallas Partes (`partesMobileProcess.css`, masivo, etc.). **Prohibido:** copiar `pedidosWebShellMenuFix.css`, `paqsuite-framework.css`, overrides `.dx-datagrid-rowsview` (reglas **47**, **44**).

---

## Runtime apariencia (post-O1)

```ts
import { applyPsAppearance } from '@paqsuite/react-core'
import { applyPartesAppearance } from './theme/applyPartesAppearance'

void applyPartesAppearance(sessionThemeKey) // delega en applyPsAppearance + clave paqsuite.*
```

- **ThemeProvider** y login: conservar claves `paqsuite.*` (`resolveSessionThemeKey`).
- **Shell:** `syncPsShellBridgeTokens()` cuando cambie el tema de sesión.
- **ABM empresas:** preview/restore con `applyPartesAppearance`; **sin** `reloadOnGroupChange`.

---

## Backend MONO — tema

- Apariencia vigente = empresa en `pq_empresa` (no `users.theme` legacy).
- Login / `me`: `empresas[].theme` en UI como `paqsuite.*`.
- Implementación: ver TR O1 `EmpresaShellThemeResolver` + extensión `SpUserEmpresasResolver`.

---

## Footer (regla 46)

| Prop SDK | Partes |
|----------|--------|
| `empresa` | Código tenant (`X-Paq-Cliente`) |
| `cliente` | Nombre visible instalación (`installationName` o equivalente backend) |

No duplicar el mismo string en ambos campos.

---

## Smoke mínimo O1

1. Login con `data-ps-theme` coherente.
2. Tres apariencias (2 claras + 1 oscura) vía ABM empresas o datos seed.
3. Preview ABM: modal abierto tras Aplicar.
4. Una grilla (`/partes/informes/consulta-detallada`).
5. Footer tenant ≠ nombre instalación.

Detalle: [verificación GEN-101 Partes](../02-producto/GEN-101-ui-profesional-partes-verificacion.md).

---

## Oleada O2 — menú e i18n (GEN-07 / 42)

| Paso | Acción |
|------|--------|
| Migrate | `php artisan migrate` — columnas `descripcion` / `description_key` en `pq_menus` si faltan |
| DML menú | Ejecutar `backend/scripts/sql/pq_menus_gen101_o2_iconos_descripcion.sql` en BD empresa (idempotente) |
| SP menú | Redesplegar `database/sp/pq_sp_user_menu.sql` **y** `database/sp/pq_sp_admin_menu_list_enabled.sql` (`installation:update` o `php scripts/dev/run-sp-file.php`) |
| FE | `ShellPage` → `navigationCrumb`; catálogo `productI18n` + `menu.desc.*` |
| Validate | Desde `backend/`: `php artisan paqsuite:menu-i18n:validate` (repo root vía `PAQSUITE_MENU_I18N_REPO_ROOT` si aplica) |
| Humo | ES + **FR**: menú, miga `/archivos/partes/asistentes`, subtítulo proceso, riel colapsado |

Framework: [adopcion-menu-i18n.md](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/06-operacion/adopcion-menu-i18n.md).

---

## Ritual bump

Tras subir pin: diff `@paqsuite/create-app`, `registerGridI18nResources`, `registerEmpresasAdminI18nResources`, `syncDevExtremeLocale` (regla **43**).

O1 cerrada en **D** (runtime). O2: sección anterior + verificación host fila **5** (subset A1-02).

---

## Oleada O3 — grillas y maestros (GEN-11 / 43 / 44)

| Paso | Acción |
|------|--------|
| FE helper | `resolveMaestroGridColumnProps` — maestros `type: check` → `dataType="boolean"` |
| FE hook | `usePartesAuthPlatformHeaders()` — memo platform alineado a `ShellPage` |
| Inventario | `ProcessDataGrid` en `features/partes/**` + `partesUsuariosAdminPage.tsx`: hook + `key={\`${gridId}-${i18n.language}\`}` |
| Carga remota | Grillas `CustomStore` / remoto: **`LoadPanel`** hijo de `ProcessDataGrid` (`shading={false}`, `showPane={false}`); **no** `loading={true}` en `ProcessDataGrid` (overlay SDK bloquea pantalla — maestros, masivo, `ClienteTiposTareaPage`) |
| Anti-fork CSS | Sin `background` en `.dx-datagrid-rowsview` en CSS host (`rg` en PR) |
| Tests | `cd frontend` → `npm run test` (274 tests; subset O3: `maestroGrid`, `usePartesAuthPlatform`, `partesProcessDataGridO3Host`) |
| Humo **6** | `http://127.0.0.1:3102` (no `:3000`): Asistentes + consulta detallada; `.\scripts\dev\partes-lab-urls.ps1` |

Framework: [adopcion-gen-11-process-datagrid-refresh.md](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/06-operacion/adopcion-gen-11-process-datagrid-refresh.md).

TR: [TR O3 update](../04-tareas/updates/100-SistemaPartes/TR-UI-PROF-partes-oleada-03-grillas-maestros-update.md) · D1 [plan](../04-tareas/updates/100-SistemaPartes/TR-UI-PROF-partes-oleada-03-grillas-maestros-update-D1-plan.md).

---

## Oleada O1′ — selector post-login (GEN-05 / 4.5)

| Paso | Acción |
|------|--------|
| Pin | `@paqsuite/react-core` **≥ 2.4.30-beta.54** (SDK-3 **T-S3-01b** `EmpresaSelectorPage` UI profesional) |
| FE | `SelectEmpresaPage` → `EmpresaSelectorPage` SDK sin wrapper `authPage`; `resolveSelectEmpresaLocale()`; i18n `company.selector.title` / `hint` (5 locales) |
| Post-select | Conservar `changeActiveEmpresa` → `applyPartesAppearance` → `syncPsShellBridgeTokens` |
| Anti-fork | Sin CSS host selector; `rg "authPage|pqAuthEmpresaSelector" frontend/src` |
| Tests | `cd frontend` → `npm run test:run -- selectEmpresa` |
| Humo **4.5** | Usuario lab **N>1** empresas (`/select-empresa` tras login); ≥2 temas `paqsuite.*`; idioma FR en título |
| Lab N>1 | Si MONO prod tiene una sola empresa: asignar segunda empresa al usuario de prueba vía ABM empresas/seguridad o SQL documentado en el entorno — anotar tenant/usuario en esta sección al validar F1 |

Framework: GEN-101 §4.5 · [TR-UI-PROF-sdk-3](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/04-tareas/updates/001-Generalidades/TR-UI-PROF-sdk-3-shell-login-grilla-boolean.md).

TR host: [TR O1′ update](../04-tareas/updates/100-SistemaPartes/TR-UI-PROF-partes-oleada-01-selector-empresas-update.md) · [D1](../04-tareas/updates/100-SistemaPartes/TR-UI-PROF-partes-oleada-01-selector-empresas-update-D1-plan.md).