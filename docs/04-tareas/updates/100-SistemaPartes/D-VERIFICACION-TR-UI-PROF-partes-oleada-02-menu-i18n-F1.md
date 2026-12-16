# Verificación del agente — TR-UI-PROF-partes-oleada-02-menu-i18n (F1)

**TR:** [TR-UI-PROF-partes-oleada-02-menu-i18n-update.md](./TR-UI-PROF-partes-oleada-02-menu-i18n-update.md)  
**E:** [E-VERIFICACION-TR-UI-PROF-partes-oleada-02-menu-i18n.md](./E-VERIFICACION-TR-UI-PROF-partes-oleada-02-menu-i18n.md)  
**Fecha:** 2026-12-16 (ART)  
**Rama:** `feature/gen-101-o1-ui-prof-runtime`  
**Jira:** [PIAPARTES-95](https://paqsystems.atlassian.net/browse/PIAPARTES-95)

---

## Resultado

**Aprobado con observaciones**

---

## Entorno de desarrollo (GEN-34 + arranque)

| Servicio | URL |
|----------|-----|
| Frontend | `http://localhost:3000` (`?cliente=DEV`) |
| Backend | `http://127.0.0.1:8010` |
| OpenAPI | `http://127.0.0.1:8010/api/documentation` |
| Login lab | `http://localhost:3000/login?cliente=DEV` |

**Pasos ejecutados en esta sesión:**

1. `scripts/dev/sync-installation-sql.ps1` — OK (manifest `partesatencion-1.3.18-beta.49.json` generado en corrida previa).
2. DML O2: `php scripts/dev/run-o2-menu-dml.php` — OK (`pq_menus_gen101_o2_iconos_descripcion.sql`).
3. Seed usuarios lab: `php artisan db:seed --class=Database\Seeders\PqRolSeeder`.
4. Corrección runtime menú: proyección `descriptionKey` / `descriptionText` en `pq_sp_admin_menu_list_enabled.sql` + deploy `php scripts/dev/run-sp-file.php database/sp/pq_sp_admin_menu_list_enabled.sql` (el catálogo GEN-07 usa este SP, no solo `pq_sp_user_menu`).
5. `frontend/.env.local`: `VITE_API_PROXY_TARGET=http://127.0.0.1:8010` (alinear con `start-dev.ps1`).

**Credenciales humo:** usuario `PQ` / contraseña del seed (`PqRolSeeder`).

---

## Evidencia revisada

| Eje | Evidencia |
|-----|-----------|
| Alcance O2 | DML menú, `productI18n` + `menu.desc.*`, `ShellPage` migas, SP menú, validate GEN-07, adopción O2 |
| BD | Fila `partes_asistentes`: `icon_name=group`, `description_key`, `descripcion` en `pq_menus` |
| API menú | Tras fix SP: nodo `menu.partes_asistentes` con `descriptionKey`, `descriptionText`, `iconName`, `routeName=/archivos/partes/asistentes` |
| Auth / footer 46 | Login/me `PQ` + `X-Paq-Cliente: DEV`: `theme=paqsuite.greenmist.generic`, `installationName=Paqsystemes DEVELOP`, `empresas[0].nombreEmpresa=PaqSuite Develop` |
| Anti-fork | `rg pedidosWebShellMenuFix|paqMenuSidebar frontend/src` — 0 coincidencias |
| Tests E (re-ejecución F1) | `paqsuite:menu-i18n:validate` OK; Vitest subset menú/migas 6 tests OK |

---

## Humo TR-CA (manual / automatizado)

| TR-CA | Estado | Nota |
|-------|--------|------|
| TR-CA-01 iconos / riel | **Parcial** | API confirma `iconName` por proceso; riel colapsado no capturado en browser automatizado |
| TR-CA-02 menú FR | **Visto (tests)** | `partesMenuI18n.test.ts` + `shellHeaderCrumbPartes.test.ts` (FR) |
| TR-CA-03 migas `·` | **Visto (tests)** | `shellHeaderCrumbPartes.test.ts` — «Archivos · Asistentes» ES/FR |
| TR-CA-04 validate | **Visto** | Artisan OK |
| TR-CA-05 anti-fork | **Visto** | grep PR |
| TR-CA-06 doc adopción | **Visto** | `adopcion-ui-profesional-partes.md` O2 (Parte D) |
| TR-CA-07 Vitest | **Visto** | Corrida F1 subset |
| TR-CA-08 footer 46 | **Parcial** | Contrato login/me con `installationName` ≠ código tenant; shell vivo no recorrido en browser (sesión FE no persistió en MCP; API OK) |

---

## Hallazgos críticos

Ninguno bloqueante tras alinear `pq_sp_admin_menu_list_enabled` con columnas de descripción.

---

## Advertencias

1. **Parte D** actualizó `pq_sp_user_menu` pero el runtime de menú autorizado usa **`pq_sp_admin_menu_list_enabled`** — gap cerrado en F1; incluir el SP admin en el mismo commit/PR que O2 y volver a desplegar en install/update.
2. Humo **browser** completo (sidebar, `shellHeaderCrumb` DOM, avatar sin «Apariencia…») queda para pasada manual rápida en `http://localhost:3000/login?cliente=DEV` tras reiniciar Vite si se cambió `.env.local`.
3. Lab RDS requirió `PqRolSeeder` para credenciales `PQ` (401 antes del seed).

---

## Tests (F1)

| Comando | Resultado |
|---------|-----------|
| `php artisan paqsuite:menu-i18n:validate` | OK |
| `npm run test -- shellHeaderCrumbPartes productI18nMenuDesc partesMenuI18n` | 6 passed |
| API `dump-menu-node.ps1` (post-SP) | `descriptionKey` + `descriptionText` presentes |

---

## Pendientes

- Captura manual o E2E: `data-testid="shellHeaderCrumb"` en `/archivos/partes/asistentes` (ES + FR).
- Parte **F** — [F-TR-O2](./F-TR-UI-PROF-partes-oleada-02-menu-i18n.md) (2026-12-16).
- Manifest install: registrar cambio SP `pq_sp_admin_menu_list_enabled` en próximo bump manifest si no se regenera en el mismo PR.

---

## Recomendación final

**Apto para revisión humana** de O2: contrato menú + i18n + migas cubiertos por tests y API; completar humo visual shell (5–10 min) en lab DEV. Incluir en el PR el fix de **`pq_sp_admin_menu_list_enabled.sql`** y **`SpCaller.php`** (stub sqlite).