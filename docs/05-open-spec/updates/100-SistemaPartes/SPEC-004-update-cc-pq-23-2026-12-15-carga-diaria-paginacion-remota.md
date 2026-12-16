# SPEC-004-update — CC PQ #23 — Paginación remota en carga diaria

Jira: [PIAPARTES-90](https://paqsystems.atlassian.net/browse/PIAPARTES-90)

## Metadatos

| Campo | Valor |
|-------|-------|
| ID | SPEC-004-update-cc-pq-23-2026-12-15-carga-diaria-paginacion-remota |
| Estado | **Pendiente** |
| SPEC base | [SPEC-004-operacion-carga-diaria](../../100-SistemaPartes/SPEC-004-operacion-carga-diaria.md) |
| Origen | `00-ControlCalidad-PQ` · fecha **15/12/2026** · [CC #23](../../../00-ControlCalidad/00-ControlCalidad-PQ.md#control-de-calidad-23) |
| GEN | GEN-11 (`ProcessDataGrid`) · GEN-20 (envelope `total`) |
| Referencia técnica | [CC #11 / TR-005](../../../04-tareas/100-SistemaPartes/TR-005-supervision-proceso-masivo.md) · `ProcesoMasivoPage.tsx` · `masivoTareasPaging.ts` |
| HU | [HU-004-update-cc-pq-23](../../../03-historias-usuario/updates/100-SistemaPartes/HU-004-update-cc-pq-23-2026-12-15-carga-diaria-paginacion-remota.md) |
| TR | [TR-004-update-cc-pq-23](../../../04-tareas/updates/100-SistemaPartes/TR-004-update-cc-pq-23-2026-12-15-carga-diaria-paginacion-remota.md) |

## Objetivo

Corregir el listado de **carga diaria** cuando el filtro devuelve **más filas que un único `pageSize`**: la UI debe paginar contra el **servidor** (paridad funcional con **Proceso masivo** tras CC #11), no depender de una sola petición API ni de `pageSize=0` como solución estable.

## Alcance

### En alcance

- Pantalla `CargaDiariaPage` (`/partes/carga-diaria`): `CustomStore` + `remoteOperations` de **paging** alineado a CC #11.
- Reutilizar `GET /api/v1/partes/tareas` existente (`page`, `pageSize`, `total` en envelope); **sin** cambio de contrato salvo bug detectado en verificación.
- Tamaños de página **20 / 40 / 80** (`partesDefaultPageSizes` o equivalente host).
- Indicador de **total del filtro** coherente con `resultado.total` del API (criterio CA-11-02 / CA-23-02).
- Pie de **sumatoria de duración** en grilla: operación **local** sobre la página visible (`summary={false}` en remoto de paging si aplica el mismo patrón que masivo post-#117).
- Plantillas GEN-11 (`partes.carga.diaria` / `gridId` `cargaDiaria`), Smart Capture, popup ABM, import Excel y acciones por fila sin regresión.
- **Revertir** el hotfix `PARTES_TAREA_LIST_FETCH_ALL` (`pageSize=0`) una vez operativa la grilla remota.

### Fuera de alcance (esta entrega)

- **FilterRow / HeaderFilter / sort de columna remotos** en carga diaria (masivo los tiene desde extensión 09/11; carga diaria filtra por panel superior — no se exige paridad filter/sort remoto salvo decisión explícita en TR-update).
- Cambios al proceso masivo (SPEC-005).
- Mobile (SPEC-007).

## Cambios al SPEC base (§4.5 y reglas)

### §4.5 Listado — paginación server-side (MUST)

Sustituir la lectura ambigua de «paginación estándar DevExtreme» por:

1. Tras aplicar filtros de §4.2, cada cambio de **página** o **tamaño de página** en la grilla dispara `GET /partes/tareas` con `page` y `pageSize` acordes.
2. El **`total`** mostrado al usuario (bajo la grilla) es el **total del filtro** devuelto por el API, estable mientras no cambien los filtros.
3. Navegar páginas permite ver **todo** el universo filtrado (no solo el subconjunto de la primera página ordenada `fecha` DESC).
4. **Prohibido** como estado final: cargar una sola página con `pageSize` por defecto (50) y paginar en cliente; **prohibido** depender de `pageSize=0` salvo excepción documentada en otro proceso (consultas / mobile).

### R-OP-05b (actualizado)

| ID | Regla |
|----|--------|
| R-OP-05b | Listado carga diaria: **paginación remota** DevExtreme (`CustomStore`) sobre `GET /partes/tareas`; tamaños 20/40/80; total del filtro desde envelope. |

## Criterios de aceptación (producto)

| ID | Criterio |
|----|----------|
| CA-23-01 | Rango ancho + asistente con **> 50** tareas: al paginar aparecen tareas de **todo** el período (no solo las más recientes de la primera página API). |
| CA-23-02 | Paginador y `total` del API coherentes (mismo criterio que CA-11-02 en masivo). |
| CA-23-03 | `pageSize` 20/40/80 recalcula páginas y dispara requests al API. |
| CA-23-04 | Editar, eliminar, cerrar/reabrir supervisor en páginas distintas de la primera. |
| CA-23-05 | Tests automáticos (Vitest paging + E2E o integración) cubren rango ancho. |

## Deuda explícita

| Ítem | Estado hasta D |
|------|----------------|
| Hotfix `pageSize=0` en `CargaDiariaPage` | Puente CC #23; **eliminar** al cerrar implementación remota |