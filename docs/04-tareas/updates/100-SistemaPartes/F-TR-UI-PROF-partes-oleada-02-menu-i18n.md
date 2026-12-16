# F — Verificación documental TR O2 menú e i18n (openspec-05)

**Fecha:** 2026-12-16 (ART) · Tras **E** + **F1**

| Campo | Valor |
|-------|--------|
| **TR** | [TR-UI-PROF-partes-oleada-02-menu-i18n-update.md](./TR-UI-PROF-partes-oleada-02-menu-i18n-update.md) |
| **HU** | [HU-UI-PROF-partes-oleada-02-menu-i18n-update.md](../../../03-historias-usuario/updates/100-SistemaPartes/HU-UI-PROF-partes-oleada-02-menu-i18n-update.md) |
| **SPEC** | [SPEC-UI-PROF-partes-oleada-02-menu-i18n-update.md](../../../05-open-spec/updates/100-SistemaPartes/SPEC-UI-PROF-partes-oleada-02-menu-i18n-update.md) |
| **F1** | [D-VERIFICACION-TR-UI-PROF-partes-oleada-02-menu-i18n-F1.md](./D-VERIFICACION-TR-UI-PROF-partes-oleada-02-menu-i18n-F1.md) — **Aprobado con observaciones** |
| **Resultado F** | **Aprobado con observaciones** |
| **Jira** | [PIAPARTES-95](https://paqsystems.atlassian.net/browse/PIAPARTES-95) · [PIAPARTES-94](https://paqsystems.atlassian.net/browse/PIAPARTES-94) |

---

## Resumen ejecutivo

La implementación **O2** cumple el contrato SPEC/HU/TR en código, catálogo i18n, migas shell, DML `pq_menus` y validación `paqsuite:menu-i18n:validate`. Durante **F1** se corrigió la proyección de descripción en **`pq_sp_admin_menu_list_enabled`** (SP efectivo del catálogo GEN-07 vía `StoredProcedureMenuQueryRepository`), además del SP `pq_sp_user_menu` ya previsto en TR-D-06.

**Completitud:** sí, salvo humo visual residual (riel colapsado, crumb en DOM, footer en shell vivo).  
**Corrección:** alineada a reglas **42**, **43**, **47**, **74**, **76** y GEN-07/02.  
**Coherencia:** HU ↔ TR ↔ SPEC ↔ adopción Partes actualizados en esta oleada.

---

## Matriz CA (HU / TR-CA)

| CA / TR-CA | HU | Veredicto F | Evidencia |
|------------|-----|-------------|-----------|
| CA-01 / TR-CA-01 | Iconos expandido | **OK (API + DML)** | `iconName` en API menú (`group` en asistentes); DML O2 aplicado |
| CA-02 / TR-CA-01 | Riel colapsado | **Parcial** | Sin captura browser; comportamiento SDK no reimplementado en host |
| CA-03 / TR-CA-02 | Toolbar/pie i18n | **OK (tests + validate)** | `shellI18n.test.ts`, validate exit 0 |
| CA-04 / TR-CA-02 | FR/EN menú + título | **OK (tests)** | `partesMenuI18n.test.ts`, `productI18nMenuDesc.test.ts` |
| CA-05 / TR-CA-03 | Miga `·` | **OK (tests)** | `shellHeaderCrumbPartes.test.ts` ES/FR |
| CA-06 / TR-CA-04 | validate | **OK** | Artisan + doc adopción O2 |
| CA-07 / TR-CA-05 | Anti-fork CSS | **OK** | grep sin matches |
| CA-08 / TR-CA-06 | Verif. fila 5 + adopción | **OK** | `GEN-101-ui-profesional-partes-verificacion.md` + `adopcion-ui-profesional-partes.md` |
| TR-CA-07 | Vitest menú/shell | **OK** | Parte E + F1 subset |
| TR-CA-08 | Footer **46** | **Parcial** | login/me con `installationName` ≠ tenant; shell DOM no recorrido en F1 |

---

## Código vs TR (muestra)

| Tema TR | Artefactos |
|---------|------------|
| T1 BD | `pq_menus_gen101_o2_iconos_descripcion.sql`, migración columnas, `PqMenuSeeder` (D) |
| T2 i18n | `productI18n.ts`, `productI18nMenuDesc.ts`, `shellI18n.ts` |
| T3 migas | `ShellPage.tsx` → `navigationCrumb` / `ShellHeaderCrumb` |
| T4 subtítulo | `usePartesProcessPageChrome` + menú `descriptionKey` (API tras fix SP admin) |
| T6 validate | `config/paqsuite.php` driver `productI18nTs` |
| SP | `pq_sp_user_menu.sql` + **`pq_sp_admin_menu_list_enabled.sql`** (F1) |
| Tests | `shellHeaderCrumbPartes.test.ts`, `partesMenuI18n.test.ts`, `gen19HostWiring.test.ts` |

---

## Tests (E — no repetir ejecución completa en F)

| Comando | Resultado (E/F1) |
|---------|------------------|
| `php artisan paqsuite:menu-i18n:validate` | OK |
| `php artisan test --filter=PartesIdentidad` | 6 OK |
| Vitest menú/shell (6+ tests) | OK |
| E2E menú | No ejecutado (opcional TR §8) |

---

## Gaps y deuda (no bloquean cierre F)

1. **Humo manual 5–10 min:** login `PQ` + `?cliente=DEV` → `/archivos/partes/asistentes` (ES/FR), comprobar `shellHeaderCrumb`, riel, avatar sin «Apariencia…».
2. **E2E opcional:** assert `data-testid="shellHeaderCrumb"`.
3. **Deploy:** en servidores, `migrate` + DML O2 + `installation:update` (SP admin actualizado en repo).
4. **TR-D-06 redacción:** mantener ambos SP (`pq_sp_user_menu` y `pq_sp_admin_menu_list_enabled`) en checklist ops — adopción O2 actualizada.

---

## Parte I

No aplica en esta corrida (updates O2 permanecen en `docs/.../updates/` hasta unificación manual **Finalizado**).

---

## Veredicto

Ciclo **A → F** de la oleada **O2** documentalmente **cerrado con observaciones**. La TR queda en **Pendiente de Revisión** hasta aceptación humana; **`Estado: Finalizado`** solo cuando el revisor lo indique (regla **07**). Siguiente paso operativo habitual: **Parte N** (PR a `develop`) cuando autorices commit/push.