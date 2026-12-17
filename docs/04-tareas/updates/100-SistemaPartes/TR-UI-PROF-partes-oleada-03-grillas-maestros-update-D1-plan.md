# Plan de implementación — TR-UI-PROF-partes-oleada-03 (grillas y maestros)

**TR:** [TR-UI-PROF-partes-oleada-03-grillas-maestros-update.md](./TR-UI-PROF-partes-oleada-03-grillas-maestros-update.md)  
**C1:** [TR-…-C1-tr-ambiguity-review.md](./TR-UI-PROF-partes-oleada-03-grillas-maestros-update-C1-tr-ambiguity-review.md)  
**Fecha:** 2026-12-16 · Parte **D1**  
**Jira:** *Alta al iniciar D* (Epic Framework **PIAFRAME-166**)

## Alcance entendido

Cerrar oleada **O3** GEN-101 en Partes (solo **frontend web**): alinear todas las instancias `ProcessDataGrid` del inventario T0 con **GEN-11** — booleanos vía `dataType="boolean"` (maestros centralizados en `MaestroCrudPage`), **`platform` memoizado** con hook compartido, **remount por idioma** en grillas, verificación anti-fork CSS filas, tests Vitest y doc humo **punto 6**. Sin pivots (7), §4.3/§4.4 (O4), ni migración a `UsuariosAdminPage` SDK (O7).

Humo F1 representativo: **`/archivos/partes/asistentes`** + **`/partes/informes/consulta-detallada`** (TR-D-01 / HU A1-01).

## Fuentes leídas

- **SPEC:** `docs/05-open-spec/updates/100-SistemaPartes/SPEC-UI-PROF-partes-oleada-03-grillas-maestros-update.md`
- **HU:** `docs/03-historias-usuario/updates/100-SistemaPartes/HU-UI-PROF-partes-oleada-03-grillas-maestros-update.md`
- **TR:** oleada O3 + TR-D-01…07, T0–T9
- **C1:** C1-01 (helper bool), C1-02 (deps platform), C1-M1…M6
- **Código:** `MaestroCrudPage.tsx`, `PartesMaestrosPages.tsx`, inventario `ProcessDataGrid` en `features/partes/**`, `partesUsuariosAdminPage.tsx`, `ShellPage.tsx` (deps platform), `platformContext.ts`, `ProcesoMasivoPage.tsx` (patrón deps correcto), `PartesConsultasPages.tsx` (`useMemo([], [])` defectuoso)
- **Pin:** `@paqsuite/react-core` ≥ **2.4.30-beta.52** (sin bump salvo regresión bool)

## Impacto esperado

### Base de datos

Sin cambio.

### Backend

Sin cambio esperado. Si humo Asistentes muestra `0`/`1` o texto crudo en celdas bool, **solo entonces** evaluar normalización en API/serialización (fuera del alcance O3 hasta evidencia F1).

### Frontend

| Archivo | Cambio |
|---------|--------|
| **`maestros/resolveMaestroGridColumnProps.ts`** | **Nuevo** — única vía TR-D-02: `dataType` explícito en columna gana; si no, `fields` con `type: 'check'` y `key === dataField` → `boolean`. |
| **`maestros/MaestroCrudPage.tsx`** | Usar helper en `columns.map`; extender tipo `columns` (TR-D-03); `usePartesAuthPlatformHeaders()`; `key={\`${testIdPrefix}-${i18n.language}\`}` en `ProcessDataGrid` (TR-D-05 / C1-M5). |
| **`auth/usePartesAuthPlatformHeaders.ts`** | **Nuevo** — `useMemo(() => buildAuthPlatformHeaders(), deps)` con deps **idénticas** a `ShellPage` / `ProcesoMasivoPage`: `activeCompanyId`, `empresas[0]?.id`, `tenancy` (C1-02). |
| **`maestros/ClienteTiposTareaPage.tsx`** | Hook platform + `key` locale; sin columnas bool esperadas (C1-M6). |
| **`informes/PartesConsultasPages.tsx`** | Sustituir dos `useMemo([], [])` por hook; `key` en ambas grillas (`consultaDetallada`, `consultasAgrupadas`). |
| **`informes/PaqueteHorasPage.tsx`** | Hook + `key` (`paqueteHorasDetalle`). |
| **`informes/PartesDashboardPage.tsx`** | Hook + `key` (`dashboardTop`); sin bool (solo number). |
| **`carga/CargaDiariaPage.tsx`** | Hook + `key` (`cargaDiaria`); conservar `dataType="boolean"` existente. |
| **`carga/CargaPaquetesPage.tsx`** | Hook + `key` (`cargaPaquetes`); auditar bool — hoy ninguno (OK). |
| **`masivo/ProcesoMasivoPage.tsx`** | Reemplazar `useMemo` local duplicado por hook compartido + `key` (`procesoMasivo`). |
| **`admin/security/partesUsuariosAdminPage.tsx`** | T7: bool ya OK; añadir `gridId="partesAdminUsuarios"` si el SDK lo usa para layouts/refresh; `key` con `i18n.language`; `platform` sigue viniendo del wrapper (no forzar hook si props externas — documentar en PR). |

**Fuera de inventario T0 (no tocar en O3):** `ReportDesignerHostPage`, `UsuariosAdminPage`/`EmpresasAdminPage` wrappers, APIs `*Api.ts` que llaman `buildAuthPlatformHeaders()` fuera de grillas (C1-M4).

### Mobile

Sin cambio de patrón kardex. Regresión: `partesMobilePolicy.test.ts` si se ejecuta suite completa (no bloqueante O3).

### Tests

| Capa | Archivo / comando |
|------|-------------------|
| Vitest **T1** | `frontend/src/features/partes/maestros/maestroGridColumns.test.ts` — importa `resolveMaestroGridColumnProps`; casos check/bool override/explicit `dataType`; fixture opcional `activo: true` (C1-M1). |
| Vitest **T4** | `usePartesAuthPlatformHeaders.test.ts` — `renderHook` + misma referencia con deps estables; referencia nueva si cambia `activeCompanyId` (mock `getAuthSession`). |
| Vitest regresión | `platformContext.test.ts` sin romper; `gen19HostWiring` / grillas existentes si aplica. |
| **E (TR T9)** | `cd frontend && npm run test:run -- maestroGrid usePartesAuthPlatform` |
| PHPUnit | No esperado |
| E2E | Opcional (T9); no bloqueante |
| **F1 manual** | Login DEV + `?cliente=DEV`; Asistentes: columnas `activo`/`supervisor` como control bool SDK (no `true`/`false` texto); FR en consulta detallada: menú contextual pie grilla; TR-D-06 `rg` sin `background` en `.dx-datagrid-rowsview` |

### Documentación

- `docs/06-operacion/adopcion-ui-profesional-partes.md` — sección **O3** (inventario, hook, humo 6, comandos test) — PO-08
- `docs/02-producto/GEN-101-ui-profesional-partes-verificacion.md` — fila **6** → **Visto O3** con enlace F1
- `docs/02-producto/GEN-101-ui-profesional-partes-maestro.md` — fila O3 enlaces
- `README-GEN-101-ui-profesional-oleadas.md` — D1/D en curso → al cierre F

### DevOps

Sin migrate/seed/SP. Deploy = solo frontend (Vercel/Forge). Sin pasos regla **17** BD.

## Orden de trabajo

1. **Pre-D — Jira:** Crear Task **PIAPARTES** ligada a épica / O3; grabar clave en TR `Jira:`.
2. **T1 (test-first):** Añadir `resolveMaestroGridColumnProps.ts` + `maestroGridColumns.test.ts` (rojo → verde).
3. **T4 — Hook:** `usePartesAuthPlatformHeaders.ts` + test; export desde `features/auth` (barrel opcional).
4. **T2 — MaestroCrudPage:** Integrar helper + hook + `key` locale; extender props `columns` con `dataType?`.
5. **T4/T5 — Inventario resto:** Por archivo T0: sustituir `buildAuthPlatformHeaders()` inline / `useMemo` roto; añadir `const { i18n } = useTranslation()` + `key={\`${gridId}-${i18n.language}\`}`.
6. **T3 — ClienteTiposTareaPage:** Solo platform + key.
7. **T7 — partesUsuariosAdminPage:** `gridId` + `key` locale; verificar bool (ya OK).
8. **T6 — CSS:** `rg "dx-datagrid-rowsview" frontend/src --glob "*.css"` — anotar resultado en PR.
9. **T8 — Docs:** adopción O3 + verificación #6.
10. **T9 / E:** Vitest paths TR; opcional E2E.
11. **F1:** `agent-verification-guide` CA-01…07.

## Riesgos

| Riesgo | Mitigación |
|--------|------------|
| API maestros devuelve `0/1` en lugar de bool | Fixture test + humo Asistentes; normalización solo si F1 falla (C1-M1) |
| `key` remount pierde estado grilla (filtros/página) | Aceptado TR CA-03; humo cambio idioma con grilla abierta |
| `partesUsuariosAdmin` sin `gridId` rompe layouts | Añadir `gridId` estable en T7 |
| Hook no reacciona a cambio `?cliente=` sin re-login | Mismo límite que `ShellPage` hoy; no ampliar alcance O3 |
| Login humo bloqueado (residual O1) | Documentar evidencia tests + captura cuando auth lab disponible |

## Tests a ejecutar (cierre D)

```powershell
cd c:\Programacion\PaqSuite-IA-Partes-Atencion\frontend
npm run test:run -- maestroGrid usePartesAuthPlatform

# Anti-fork CSS (TR-D-06)
rg "dx-datagrid-rowsview" src --glob "*.css"
```

## Dudas / bloqueos

| Ítem | Estado |
|------|--------|
| Rama de implementación | **Seguir** `feature/gen-101-o1-ui-prof-runtime` (O3 apilada con O1/O2) salvo que el usuario pida rama nueva (regla **19**) |
| `partesUsuariosAdmin` `platform` por props | Wrapper host pasa `platform`; en T7 solo `key`/`gridId` dentro del fork — no duplicar hook si `platform` es prop obligatoria del padre |
| Normalización 0/1 en CustomStore maestro | **Diferido** a F1 |

Ningún bloqueo SPEC/HU/TR.

## Confirmación de alcance

- **Sin cambio funcional fuera de SPEC/HU/TR: Sí** — presentación grilla (bool, platform memo, remount i18n, doc punto 6); sin API/SP, sin pivots, sin §4.4, sin O7 admin SDK.

## Decisiones D1 cerradas (heredan C1 + TR)

| ID | Decisión |
|----|----------|
| **D1-01** | Helper bool = **`resolveMaestroGridColumnProps`** en `maestros/`; T1 importa solo ese módulo (C1-01 **MUST**). |
| **D1-02** | Hook = **`usePartesAuthPlatformHeaders`** en `features/auth/`; deps = `[session?.activeCompanyId, session?.empresas[0]?.id, session?.tenancy]` leyendo `getAuthSession()` como `ProcesoMasivoPage` (C1-02 **MUST**). |
| **D1-03** | Remount locale: **`i18n.language`**, no `locale` estado shell local (C1 / TR-D-05). |
| **D1-04** | Patrón `key`: `` `${gridId}-${i18n.language}` ``; maestros `gridId === testIdPrefix`. |
| **D1-05** | **`PartesConsultasPages`**: corregir **ambos** componentes con grillas (líneas ~71 y ~487) — obligatorio en mismo PR que T4. |
| **D1-06** | **`ProcesoMasivoPage`**: migrar al hook compartido (eliminar `useMemo` duplicado). |
| **D1-07** | **Humo F1:** Asistentes + consulta detallada; anotar bool visual + pie grilla FR (TR-D-01). |
| **D1-08** | Sin cambios en `registerGridI18nResources` / `partesGridSummary` salvo regresión detectada en E. |

## Mapa archivo → tareas (T0)

| Archivo | T2 | T3 | T4 | T5 | T7 |
|---------|----|----|----|----|-----|
| `MaestroCrudPage.tsx` | ● | | ● | ● | |
| `ClienteTiposTareaPage.tsx` | | ● | ● | ● | |
| `PartesConsultasPages.tsx` | | | ● | ● | |
| `PaqueteHorasPage.tsx` | | | ● | ● | |
| `PartesDashboardPage.tsx` | | auditar | ● | ● | |
| `CargaDiariaPage.tsx` | | | ● | ● | |
| `CargaPaquetesPage.tsx` | | auditar | ● | ● | |
| `ProcesoMasivoPage.tsx` | | | ● | ● | |
| `partesUsuariosAdminPage.tsx` | | | prop* | ● | ● |

\* `platform` vía props del wrapper; validar que el padre use hook en O7 u otra oleada — en O3 al menos `key` + `gridId`.