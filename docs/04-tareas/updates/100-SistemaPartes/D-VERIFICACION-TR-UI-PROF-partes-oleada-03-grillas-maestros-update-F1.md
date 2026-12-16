# Verificación del agente — TR-UI-PROF-partes-oleada-03 (grillas y maestros) F1

**TR:** [TR-UI-PROF-partes-oleada-03-grillas-maestros-update.md](./TR-UI-PROF-partes-oleada-03-grillas-maestros-update.md)  
**HU:** [HU-UI-PROF-partes-oleada-03-grillas-maestros-update.md](../../../03-historias-usuario/updates/100-SistemaPartes/HU-UI-PROF-partes-oleada-03-grillas-maestros-update.md)  
**D1:** [TR-…-D1-plan](./TR-UI-PROF-partes-oleada-03-grillas-maestros-update-D1-plan.md)  
**Fecha:** 2026-12-16 (ART)  
**Rama:** `feature/gen-101-o1-ui-prof-runtime` (cambios O3 locales)  
**Jira:** *Pendiente alta TR*

---

## Resultado

**Aprobado con observaciones**

---

## Evidencia revisada (8 ejes)

| # | Eje | Resultado |
|---|-----|-----------|
| 1 | **Alcance** | Inventario T0 cubierto (8 grillas Partes + `partesUsuariosAdminPage`); sin pivots, §4.4, migración SDK admin. |
| 2 | **Código** | `resolveMaestroGridColumnProps`, `usePartesAuthPlatformHeaders`, remount `key` + `i18n.language`; wiring test `partesProcessDataGridO3Host.test.ts`; grillas remotas con **`LoadPanel`** (sin `loading={true}` en SDK); masivo usa `listCatalogo('tipos-tarea')` para combo lote. |
| 3 | **Datos** | Sin migraciones/SP (esperado TR). |
| 4 | **Backend** | Sin cambios; listado asistentes vía SP `pq_sp_partes_usuarios_list` (contrato sin alteración O3). |
| 5 | **Frontend** | `data-testid` existentes en maestros (`partesMaestrosAsistentesGrid`, etc.); booleanos declarados en columnas maestro vía helper. |
| 5b | **Mobile** | N/A O3 (sin cambio kardex). |
| 6 | **Tests** | `npm run test` → **83** archivos / **274** tests OK (2026-12-16). |
| 7 | **Documentación** | `adopcion-ui-profesional-partes.md` §O3; verificación host fila **6** parcial; maestro oleadas O3. |
| 8 | **Trazabilidad** | TR checklist D+E; HU CA mapeados abajo. |

---

## Humo HU — criterios de aceptación

| CA | Estado | Evidencia |
|----|--------|-----------|
| **CA-01** Maestro booleanos | **Parcial (reprueba 2026-12-16)** | API `GET /api/v1/partes/asistentes`: `activo`/`supervisor` **Boolean** JSON. Browser `127.0.0.1:3102/archivos/partes/asistentes` carga grilla; validar visualmente celdas bool (no texto `true`/`false`). |
| **CA-02** Consulta detallada | **Parcial** | Columnas `sinCargo`/`presencial`/`cerrado` ya con `dataType="boolean"`; `platform` hook + remount locale. Sin captura visual bajo `data-ps-theme`. |
| **CA-03** i18n grilla | **Visto (código + tests)** | `registerGridI18nResources(i18n)` en bootstrap; `key={gridId}-${i18n.language}` inventario; pie dominio usa `grid.summary.*` SDK vía `partesGridSummary`. Cambio idioma en vivo **no** probado en browser. |
| **CA-04** Sin CSS fork | **Visto** | `rg dx-datagrid-rowsview` en `frontend/src/**/*.css` → 0 coincidencias. |
| **CA-05** Cableado GEN-11 | **Visto** | `partesProcessDataGridO3Host.test.ts`: `gridId`, hook platform, sin `buildAuthPlatformHeaders()` inline en grillas T0. |
| **CA-06** Automatizado | **Visto** | Suite Vitest completa OK (incl. `maestroGridColumns`, `usePartesAuthPlatformHeaders`, O3 host). |
| **CA-07** Checklist host #6 | **Visto (parcial doc)** | [GEN-101-ui-profesional-partes-verificacion.md](../../../02-producto/GEN-101-ui-profesional-partes-verificacion.md) fila 6 → «Visto O3 (parcial)». |

---

## Hallazgos críticos

Ninguno bloqueante para revisión humana del PR O3 (alcance FE cerrado según TR).

---

## Advertencias

1. **Humo browser** (reprueba): usar **`http://127.0.0.1:3102`** (Vite `strictPort` en `vite.config.ts`). `localhost:3000` falla porque `start-dev` anunciaba puerto equivocado (corregido 2026-12-16). Ver `.\scripts\dev\partes-lab-urls.ps1`.
2. Si el SP de listado devolviera `0`/`1` en JSON en lugar de bool, verificar render DX con `dataType="boolean"` en Asistentes; normalización BE quedaría fuera de O3 salvo defecto confirmado.
3. **`partesUsuariosAdminPage`**: `platform` sigue llegando por props del wrapper; solo se añadieron `gridId` + remount locale (alineado D1).

---

## Sugerencias

- E2E opcional: extender spec con `gridRefresh` en consulta detallada cuando auth E2E estable.
- Al crear Jira O3, enlazar este F1 y commit O3 en la misma Task.

---

## Tests (F1)

| Comando | Resultado |
|---------|-----------|
| `cd frontend && npm run test` | **274 passed** (duración ~93 s, 2026-12-16) |
| Subset O3 | `maestroGridColumns`, `usePartesAuthPlatformHeaders`, `partesProcessDataGridO3Host` incluidos en corrida completa |
| Backend PHPUnit | No corrido (sin cambio BE) |
| E2E Playwright | No corrido (opcional TR) |

---

## Pendientes

- Humo manual 5–10 min: Asistentes (celdas bool) + consulta detallada (pie/menú contextual **FR**).
- Parte **F** (cierre documental / gaps).
- Jira PIAPARTES Task O3.

---

## Recomendación final

**Apto para revisión humana** del PR oleada O3: implementación y regresión automatizada alineadas a TR/D1; completar humo visual TR-D-01 antes de marcar fila **6** como «Aprobado» final en verificación host.