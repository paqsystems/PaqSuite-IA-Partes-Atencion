# TR-004-update — CC PQ #23 — Paginación remota carga diaria

Jira: [PIAPARTES-92](https://paqsystems.atlassian.net/browse/PIAPARTES-92)

## Metadatos

| Campo | Valor |
|-------|-------|
| Estado | **Finalizado** (F1/F/I 23/12/2026 — cierre con `pageSize=0` + pie Sumar; ver [D-VERIFICACION](./D-VERIFICACION-CC-PQ-23-2026-12-23-carga-diaria-periodo-completo.md); deuda paginación remota) |
| TR base | [TR-004-operacion-carga-diaria](../../100-SistemaPartes/TR-004-operacion-carga-diaria.md) |
| HU | [HU-004-update-cc-pq-23](../../../03-historias-usuario/updates/100-SistemaPartes/HU-004-update-cc-pq-23-2026-12-15-carga-diaria-paginacion-remota.md) |
| SPEC | [SPEC-004-update-cc-pq-23](../../../05-open-spec/updates/100-SistemaPartes/SPEC-004-update-cc-pq-23-2026-12-15-carga-diaria-paginacion-remota.md) |
| Origen | `00-ControlCalidad-PQ` · **15/12/2026** · CC #23 |
| Adoptar | GEN-11 `ProcessDataGrid` / `PartesProcessDataGrid`. No reimplementar pager propio. |

## Resumen técnico

Migrar `CargaDiariaPage.tsx` de **array en memoria** + `pageSize=0` (hotfix) a **`DataSource` + `CustomStore`** con **paging remoto**, reutilizando el contrato ya usado en `ProcesoMasivoPage.tsx` y el helper `masivoGridLoadOptionsToQuery` en `masivoTareasPaging.ts` (extraer a módulo compartido `partesTareasRemotePaging.ts` si evita duplicación).

## Reglas de implementación

| ID | Regla |
|----|--------|
| RN-CC23-01 | `CustomStore.load` invoca `listTareas` con filtros del panel (fechas, cliente, usuario, estado) + `page`/`pageSize` del `loadOptions`. |
| RN-CC23-02 | Mapeo página: `page = floor(skip / take) + 1` (mismo que RN-CC11-02). |
| RN-CC23-03 | `ProcessDataGrid`: `remoteOperations` con **`paging`** remoto; **`summary={false}`** en remoto si el pie de duración usa totalizadores locales (patrón PR #117 masivo). |
| RN-CC23-04 | `pageSizes`: 20, 40, 80 (`partesDefaultPageSizes`). |
| RN-CC23-05 | `setTotal` desde `envelope.resultado.total` en cada `load` del store (no desde `rows.length`). |
| RN-CC23-06 | Tras mutación (save/delete/cerrar/import): `refresh` del grid / store sin resetear filtros; posición de página según UX masivo (documentar si se vuelve a página 1). |
| RN-CC23-07 | Eliminar uso de `PARTES_TAREA_LIST_FETCH_ALL` en `load()` global de carga diaria al cerrar D. |
| RN-CC23-08 | Layouts GEN-11: verificar que `commitDxLayoutState` / remote no regrese columnas (regresión CC #22). |

## Backend

**Sin cambio esperado.** Reuso `PartesTareaOperations::list` + `pq_sp_partes_tarea_list` con `@p_page`, `@p_page_size`. Si el humo detecta `total` incorrecto, corregir en SP/adaptador (fuera de alcance salvo bug).

## Frontend (archivos)

| Archivo | Cambio |
|---------|--------|
| `frontend/src/features/partes/carga/CargaDiariaPage.tsx` | CustomStore, quitar carga única `rows` + hotfix 0 |
| `frontend/src/features/partes/masivo/masivoTareasPaging.ts` | Reexport o mover helper compartido |
| `frontend/src/shared/grid/PartesProcessDataGrid.tsx` | Props `remoteOperations` / `DataSource` si aplica |
| `frontend/src/features/partes/carga/cargaDiariaGridExport.test.ts` | Actualizar expectativas (ya no exigir `pageSize: 0`) |

## Plan de implementación (D1 — 15/12/2026)

### Tipo de trabajo

Update (CC #23 sobre TR-004 base **Finalizado**).

### Alcance entendido

Sustituir en **carga diaria** el modelo **una sola petición** (`pageSize=0` hotfix) + `rows[]` en memoria por **`DataSource` + `CustomStore`** con **solo paging remoto**, igual que el núcleo CC #11 en masivo. Filtros siguen en el panel superior (fechas, cliente, asistente, estado); **sin** FilterRow/sort remoto en esta entrega. Backend y SP sin cambio.

### Artefacto gobernante

[SPEC-004-update-cc-pq-23](../../../05-open-spec/updates/100-SistemaPartes/SPEC-004-update-cc-pq-23-2026-12-15-carga-diaria-paginacion-remota.md) · CA-23-01…05.

### Fuentes leídas

| Pieza | Uso |
|-------|-----|
| `CargaDiariaPage.tsx` | `load()` + `PARTES_TAREA_LIST_FETCH_ALL`, `dataSource={rows}`, `useRemoteGridLoading` |
| `ProcesoMasivoPage.tsx` | `CustomStore`, `listFiltersRef`, `refreshGrid`, `RemoteOperations` (`paging` + `summary={false}`) |
| `masivoTareasPaging.ts` | `masivoGridLoadOptionsToQuery` (skip/take → page/pageSize) |
| `PartesProcessDataGrid.tsx` | Sin cambio estructural; acepta `remoteOperations` + `DataSource` |
| `partes-masivo-paging.spec.ts` | Plantilla E2E |
| `cargaDiariaGridExport.test.ts` | Ajustar aserción post-migración |

### Impacto esperado

| Área | Impacto |
|------|---------|
| **FE carga** | Refactor medio en un archivo; estado `rows` eliminado |
| **FE shared** | Nuevo helper paging compartido (evita import carga → masivo) |
| **FE masivo** | Refactor menor: `masivoGridLoadOptionsToQuery` delega page base al helper |
| **BE** | Ninguno |
| **GEN-11 layouts** | Smoke: plantilla guardada con grid remoto (CC #22) |
| **Export Excel** | Comportamiento acordado: **página visible** (igual que masivo con paging remoto; no ampliar a export full-filter en este CC) |

### Orden de trabajo

1. **T-CC23-1a — Helper compartido**  
   Crear `frontend/src/features/partes/shared/partesTareasGridPaging.ts` con `partesGridLoadOptionsToPageQuery({ skip, take })` → `{ page, pageSize }` (default take **20**).  
   Vitest `partesTareasGridPaging.test.ts` (casos skip 0/20/40).  
   Refactor `masivoTareasPaging.ts`: usar helper para `page`/`pageSize` y conservar rama filter/sort/header (sin cambio de comportamiento masivo).

2. **T-CC23-1b — CustomStore en carga diaria**  
   - `listFiltersRef` con `fechaDesde`, `fechaHasta`, `clienteId`, `usuarioId`, `estadoCerrado`, `esSupervisor`.  
   - `gridRef` + `refreshGrid()` → `instance().refresh()`.  
   - `loadCargaStore` en `useRef`: lee filtros del ref; si faltan fechas → error i18n y `{ data: [], totalCount: 0 }`; else `listTareas({ …filtros, ...partesGridLoadOptionsToPageQuery(loadOptions) })`; mapear filas con `duracionHoras` / `duracionHhMm`; `setTotal(envelope.total)`.  
   - `masivoDataSource` pattern: `useMemo(() => new DataSource({ paginate: true, requireTotalCount: true, store: new CustomStore({ key: 'id', load }) }), [])`.  
   - Quitar `useEffect(() => void load())` inicial; el store carga al montar.  
   - `useEffect` dependiente de filtros → `refreshGrid()` (como masivo, sin `clearSelection`).

3. **T-CC23-2 — Grid props**  
   - `dataSource={cargaDataSource}`, `remoteOperations`, `ref={gridRef}`.  
   - Hijo `<RemoteOperations paging filtering={false} sorting={false} grouping={false} summary={false} />` (solo paging remoto).  
   - `pageSizes={partesDefaultPageSizes}` (ya cableado).  
   - `loading` desde `useRemoteGridLoading(true)` en el `load` del store (no `loading` por `load()` global).  
   - Botón **Buscar** y `onRefresh` → `refreshGrid()` (no `load()`).  
   - Eliminar import/uso de `PARTES_TAREA_LIST_FETCH_ALL` en la página.

4. **T-CC23-3 — Mutaciones**  
   Tras save/delete/cerrar/import OK: `refreshGrid()` en lugar de `load()`. Mantener página actual del pager (comportamiento DX por defecto al `refresh()`); no forzar página 1 salvo que el humo muestre inconsistencia.

5. **T-CC23-4 — Total bajo grilla**  
   Conservar `partes.common.total` con `count: total` desde API. Opcional menor: alinear clave a `partes.common.totalFiltro` como masivo (solo si PQ lo pide en humo).

6. **T-CC23-5 — Tests**  
   - Actualizar `cargaDiariaGridExport.test.ts`: exigir `CustomStore` o `remoteOperations` + **no** `PARTES_TAREA_LIST_FETCH_ALL` en `CargaDiariaPage.tsx`.  
   - E2E nuevo `tests/e2e/partes-carga-diaria-paging.spec.ts`: mock `GET /partes/tareas` por `page`/`pageSize`; login supervisor; abrir `/partes/carga-diaria`; buscar; pager página 2 con `obs-21` visible. Reutilizar patrón de `partesMasivoE2e` o helper `partesCargaE2e.ts` mínimo.

7. **Smoke manual (post-D)**  
   Escenario PQ MB 16/11–15/12: página 1 con fechas antiguas del rango; `total` estable; layouts GEN-11 guardar/reaplicar; editar fila en página 2.

### Riesgos

| Riesgo | Mitigación |
|--------|------------|
| Pie de sumatoria + paging remoto bloquea pager (CC #11 prod) | `summary={false}` en `RemoteOperations`; totalizadores locales en página |
| Layout GEN-11 no reaplica con remoto (CC #22) | Humo guardar plantilla + F5; pin SDK ya corrige `refresh` en remoto |
| Export Excel solo exporta página visible | Aceptado (paridad masivo); documentado en SPEC-update |
| `useRemoteGridLoading` + primer paint | Mismo patrón masivo (`beginLoad`/`endLoad` en store) |
| Tests E2E flake por timing DX | `waitForRequest` página 2 como masivo |

### Tests a ejecutar (E)

```powershell
cd frontend
npm run test -- partesTareasGridPaging masivoTareasPaging cargaDiaria
npx playwright test partes-carga-diaria-paging.spec.ts --workers=1
```

Regresión ligera: `partes-smart-capture.spec.ts` (abre carga diaria), `partes-cc-pq-22-grid-layouts-excel.spec.ts` si aplica a `cargaDiaria`.

### Dudas / bloqueos

| # | Estado |
|---|--------|
| Jira Epic → Implementando | **Bloqueado** MCP Atlassian; no frena D |
| ¿Export todo el filtro vs página? | **Cerrado:** página visible (masivo) |
| FilterRow remoto en carga | **Fuera** de alcance SPEC-update |

### Confirmación de alcance

**D1 aprobado** para ejecutar **D** según orden T-CC23-1a…5 sin ampliar a sort/filter remotos ni cambios BE.

---

## Plan de tareas (checklist D)

| ID | Tipo | Descripción | AC |
|----|------|-------------|-----|
| T-CC23-1 | FE | Helper paging compartido + CustomStore en carga diaria | CA-23-01, 03 |
| T-CC23-2 | FE | RemoteOperations + pageSizes + total filtro | CA-23-02, 03 |
| T-CC23-3 | FE | Refresco post-mutación e import (`refreshGrid`) | CA-23-04 |
| T-CC23-4 | FE | Quitar `PARTES_TAREA_LIST_FETCH_ALL` del load principal | CA-23-01 |
| T-CC23-5 | Test | Vitest paging; E2E `partes-carga-diaria-paging` | CA-23-05 |

## Verificación sugerida

```powershell
cd frontend
npm run test -- masivoTareasPaging cargaDiaria
npx playwright test partes-carga-diaria --workers=1
```

Humo manual: mismo escenario PQ (MB, 16/11–15/12), DevTools → cambio de página dispara `GET` con `page` incrementado; página 1 incluye fechas **anteriores** a ~30/11.

## Deploy

Solo frontend; sin migrate/seed/SP nuevos salvo bug de `total`.

## Implementación (D — 15/12/2026)

| Archivo | Cambio |
|---------|--------|
| `frontend/src/features/partes/shared/partesTareasGridPaging.ts` | Nuevo helper skip/take → page/pageSize |
| `frontend/src/features/partes/masivo/masivoTareasPaging.ts` | Delega page base al helper compartido |
| `frontend/src/features/partes/carga/CargaDiariaPage.tsx` | `DataSource` + `CustomStore`, `RemoteOperations` solo paging, sin `pageSize=0` |
| `frontend/src/features/partes/carga/cargaDiariaGridExport.test.ts` | Aserciones remoto |
| `frontend/tests/e2e/partes-carga-diaria-paging.spec.ts` | E2E CA-23-01…04 + filtro estado |
| `frontend/tests/e2e/helpers/partesCargaPagingE2e.ts` | Helper E2E carga + mock paginado |

**Evidencia automática (D):** Vitest paging + `cargaDiariaGridExport` OK.

## Parte E (15/12/2026)

Inventario y resultados: [E-CC-PQ-23-2026-12-15](./E-CC-PQ-23-2026-12-15.md).

| Comando | Resultado |
|---------|-----------|
| `npm run test` | 81 archivos / 256 tests OK |
| `npx playwright test partes-carga-diaria-paging.spec.ts partes-masivo-paging.spec.ts --workers=1` | **5 passed** |

Ajustes E2E respecto al primer intento: confirmación delete vía **«Sí»** (`dx-dialog`); CA-23-03 por navegación a página 3 y assert de query (selector de page size no expuesto de forma estable en pager); `test.describe.configure({ mode: 'serial' })` en la suite CC #23.