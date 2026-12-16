# Plan de implementación — TR-UI-PROF-partes-oleada-02 (menú e i18n)

**TR:** [TR-UI-PROF-partes-oleada-02-menu-i18n-update.md](./TR-UI-PROF-partes-oleada-02-menu-i18n-update.md)  
**C1:** [TR-…-C1-tr-ambiguity-review.md](./TR-UI-PROF-partes-oleada-02-menu-i18n-update-C1-tr-ambiguity-review.md)  
**Fecha:** 2026-12-16 · Parte **D1**  
**Jira:** [PIAPARTES-95](https://paqsystems.atlassian.net/browse/PIAPARTES-95)

## Alcance entendido

Cerrar oleada **O2** GEN-101 en Partes: catálogo `pq_menus` (iconos, tipos, descripciones, `label_key`), contrato **SP menú** alineado a laravel-core, catálogo i18n (`menu.*` + **`menu.desc.*`**), **migas** en topbar (`ShellHeaderCrumb`), subtítulos de proceso vía menú en páginas que ya usan `usePartesProcessPageChrome`, validación **`paqsuite:menu-i18n:validate`**, tests y doc humo punto 5 (subset A1-02). Sin O3/O4/O7.

## Fuentes leídas

- **SPEC:** `docs/05-open-spec/updates/100-SistemaPartes/SPEC-UI-PROF-partes-oleada-02-menu-i18n-update.md`
- **HU:** `docs/03-historias-usuario/updates/100-SistemaPartes/HU-UI-PROF-partes-oleada-02-menu-i18n-update.md`
- **TR:** mismo oleada O2 + decisiones TR-D-01…07
- **Código:** `PqMenuSeeder.php`, `pq_sp_user_menu.sql` (host), `ShellPage.tsx`, `usePartesProcessPageChrome.ts`, `productI18n.ts`, PW `ShellLayout.tsx`, laravel-core `pq_sp_user_menu.sql`
- **Pin:** `@paqsuite/react-core` **2.4.30-beta.52** (exports migas OK)

## Impacto esperado

### Base de datos

| Artefacto | Acción |
|-----------|--------|
| Migración | `2026_12_09_120000_add_pq_menus_description_columns.php` en entornos sin columnas |
| DML O2 | Nuevo `backend/scripts/sql/pq_menus_gen101_o2_iconos_descripcion.sql` — `UPDATE` por `codigo` (idempotente) |
| `pq_menus` datos | Procesos: meta de `PROCESS_META` (19 códigos). Agrupadores: ver tabla §D1-agrupadores |
| Seeder | Ajustes menores en `PqMenuSeeder` (icono opcional en `folder()`); **no** correr `DELETE` en prod |

#### §D1-agrupadores (TR-D-07)

| `codigo` | `process_type` | `icon_name` (O2) |
|----------|----------------|------------------|
| `inicio` | `F` | `NULL` (folder SDK) |
| `archivos` | `F` | `NULL` |
| `partes` | `F` | `NULL` |
| `informes` | `F` | `NULL` |
| `seguridad` | `F` | `NULL` |
| `parametros` | `F` | `NULL` |
| `soporte_tecnico` | `F` | `NULL` |

SQL O2: al menos asegurar `process_type = 'F'` y `label_key` no vacío en estas filas; opcional `icon_name` solo si el prototipo Partes define icono explícito (hoy: default folder).

### Backend

| Archivo / acción | Detalle |
|------------------|---------|
| **`database/sp/pq_sp_user_menu.sql`** | **TR-D-06 MUST:** copiar contrato laravel-core (`labelKey`, `descriptionKey`, `descriptionText`, `COL_LENGTH`) |
| **Manifest** | Regenerar `database/manifest/partesatencion-{semver}.json` tras cambio SP (`php tools/build-installation-manifest.php`) |
| **Deploy** | `php scripts/deploy-sp.php` o `installation:update` en lab; anotar en PR (regla **17**) |
| **`SpCaller.php`** | Actualizar stub `pq_sp_user_menu` si tests Feature leen menú (columnas nuevas) |
| **Validate** | Sin código PHP nuevo; `paqsuite:menu-i18n:validate` contra dictionary |

### Frontend

| Archivo | Cambio |
|---------|--------|
| `ShellPage.tsx` | `useLocation`, `resolveShellHeaderCrumb` + `ShellHeaderCrumb` → `navigationCrumb`; deps `menuItems`, `pathname`, `appT`, `locale` |
| `productI18n.ts` | +19 claves `menu.desc.{codigo}` × 5 locales (ES desde `PROCESS_META`) |
| `shellI18n.ts` / `common.json` | **Brand:** `menuSidebarLabelsFromT` → `title` vía `product.title` (o `t(productTitleI18nKey)`) para una fuente con `resolveAppProductTitle` |
| `usePartesProcessPageChrome` | Sin cambio funcional esperado si API trae `descriptionKey`; verificar en humo |
| Páginas proceso | Grep `<h1>` / títulos ES fijos en procesos de menú; quitar solo residuales |

**Referencia migas:** PedidosWeb `frontend/src/app/layout/ShellLayout.tsx` líneas ~182–241.

### Mobile

Sin features nuevas; ejecutar `partesMobilePolicy.test.ts` (regresión). No tocar kardex.

### Tests

| Capa | Archivo / comando |
|------|-------------------|
| Vitest | `partesMenuI18n.test.ts`, `shellI18n.test.ts`, `gen19HostWiring.test.ts` (assert `navigationCrumb` / imports en `ShellPage`) |
| Vitest nuevo (recomendado C1) | Test que liste `PROCESS_META` códigos y exija `menu.desc.{codigo}` en cada locale de `productI18nCatalogs` |
| PHPUnit | Solo si se toca `SpCaller` / menú API |
| Artisan | `cd backend` → `php artisan paqsuite:menu-i18n:validate` (repo root: `PAQSUITE_MENU_I18N_REPO_ROOT` = raíz monorepo Partes si hace falta) |
| E2E | Opcional; no bloqueante |
| F1 manual | Supervisor `PQ`, **ES + FR**, rutas CA-05 y consulta detallada; riel colapsado; `data-testid="shellHeaderCrumb"` |

### Documentación

- `docs/06-operacion/adopcion-ui-profesional-partes.md` — sección **O2**
- `docs/02-producto/GEN-101-ui-profesional-partes-verificacion.md` — fila **5** (5.A3, 5.A6, 5.B1, 5.C1, 5.C6, regresión 5.C3)

### DevOps

- Post-deploy: `migrate` + aplicar DML O2 en BD empresa + redeploy SP `pq_sp_user_menu`
- Sin bump SDK salvo regresión en exports (no esperada en beta.52)

## Orden de trabajo

1. **Precondición:** línea base con O1 (rama actual `feature/gen-101-o1-ui-prof-runtime` incluye `develop` + O1; ideal merge PR O1 → `develop` antes de PR O2).
2. **T1a — SP:** Editar `backend/database/sp/pq_sp_user_menu.sql` (contrato core). Regenerar manifest; deploy SP en lab.
3. **T1b — DML:** Crear `pq_menus_gen101_o2_iconos_descripcion.sql` (procesos + agrupadores §D1-agrupadores). Documentar ejecución manual post-migrate en adopción O2.
4. **T1c — Seeder / stub:** Revisar `PqMenuSeeder`; actualizar `SpCaller` si aplica.
5. **T2 — i18n:** `menu.desc.*` + alinear brand (`product.title` / `menu.brandTitle`). Quitar clave huérfana `menu.partes_consultas_agrupadas` solo si no existe en `pq_menus` y validate lo exige.
6. **T3 — ShellPage:** migas (`navigationCrumb`).
7. **T4 — Auditoría títulos:** grep procesos; humo subtítulo FR en Asistentes o Carga diaria.
8. **T5–T7:** Regresión i18n grilla; `rg` anti-fork; mobile policy tests.
9. **T6:** `menu-i18n:validate` exit 0 en lab.
10. **T8:** Tests Vitest + doc verificación + notas F1.

## Riesgos

| Riesgo | Mitigación |
|--------|------------|
| O1 no mergeado en `develop` | PR O2 apilado o rebase tras merge O1; humo en rama integrada |
| SP no redeployado en Forge | Checklist PR regla **17** |
| `validate` OK pero subtítulos FR vacíos | Test `menu.desc.*` + F1 explícito (validate no cubre descripciones) |
| Seeder destructivo en lab compartido | Solo SQL idempotente + `installation:update`; no `PqMenuSeeder` en prod |
| SQLite tests menú incompletos | Actualizar `SpCaller` en mismo PR |

## Tests a ejecutar (cierre D)

```powershell
cd c:\Programacion\PaqSuite-IA-Partes-Atencion\backend
php artisan paqsuite:menu-i18n:validate

cd ..\frontend
npm run test -- partesMenuI18n shellI18n gen19HostWiring
# o npm run test:run si el alcance toca más archivos
```

## Dudas / bloqueos

| Ítem | Estado |
|------|--------|
| Rama de implementación | **Pendiente usuario:** ¿O2 en `feature/gen-101-o1-ui-prof-runtime` (ampliar) o rama nueva `feature/gen-101-o2-*`? (regla **19** — requiere consentimiento para rama nueva) |
| DML en pipeline GEN-34 | Script SQL documentado en adopción; no está en manifest automático hoy — aceptado si TR/ops lo documentan |

Ningún bloqueo SPEC/HU/TR.

## Confirmación de alcance

- **Sin cambio funcional fuera de SPEC/HU/TR: Sí** — solo menú/i18n/migas/metadatos shell; no grillas booleanas, no §4.4, no admin presentation.

## Decisiones D1 cerradas (heredan C1)

| ID | Decisión |
|----|----------|
| D1-01 | SP `pq_sp_user_menu` = **primera** tarea backend (bloqueante para T3/T4 runtime) |
| D1-02 | Agrupadores = tabla §D1-agrupadores; `icon_name` null salvo cambio de producto |
| D1-03 | Brand sidebar = **`product.title`** canónico; `menu.brandTitle` delega o se unifica en `shellI18n` |
| D1-04 | Humo migas = `/archivos/partes/asistentes`, FR, texto con `·` en `shellHeaderCrumb` |
| D1-05 | Traducciones `menu.desc.*` = 19 procesos × 5 locales; ES = `PROCESS_META.descripcion` |