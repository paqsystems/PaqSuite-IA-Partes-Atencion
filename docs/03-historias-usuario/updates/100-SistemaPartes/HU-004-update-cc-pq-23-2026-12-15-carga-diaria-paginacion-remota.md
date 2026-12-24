# HU-004-update — CC PQ #23 — Paginación remota carga diaria

Jira: [PIAPARTES-91](https://paqsystems.atlassian.net/browse/PIAPARTES-91)

## Metadatos

| Campo | Valor |
|-------|-------|
| Estado | **Finalizado** (F1/F/I 23/12/2026 — ver D-VERIFICACION CC #23) |
| HU base | [HU-004-operacion-carga-diaria](../../100-SistemaPartes/HU-004-operacion-carga-diaria.md) |
| SPEC | [SPEC-004-update-cc-pq-23](../../../05-open-spec/updates/100-SistemaPartes/SPEC-004-update-cc-pq-23-2026-12-15-carga-diaria-paginacion-remota.md) |
| TR | [TR-004-update-cc-pq-23](../../../04-tareas/updates/100-SistemaPartes/TR-004-update-cc-pq-23-2026-12-15-carga-diaria-paginacion-remota.md) |
| Origen | `00-ControlCalidad-PQ` · **15/12/2026** · CC #23 |

## Estado de alcance

| Campo | Valor |
|-------|-------|
| Estado | Pendiente de Revisión |

## Narrativa

Como **asistente o supervisor** en carga diaria  
quiero que la grilla **pagine contra el servidor** cuando mi búsqueda devuelve muchas tareas  
para ver y operar registros de **todo** el rango de fechas filtrado, no solo el tramo más reciente de una única página API.

## Contexto

Prueba manual PQ: supervisor, asistente MB, rango **16/11–15/12/2026** — la grilla y la sumatoria mostraban solo tareas desde ~30/11 (~36,5 h) porque el frontend pedía `pageSize` 50 y el API ordena `fecha` DESC. El subrango 16/11–29/11 sí devolvía ~31 h. **Proceso masivo** ya corrigió este patrón en CC #11; **carga diaria** quedó con fetch parcial + pager local. Hotfix temporal `pageSize=0` no reemplaza paginación remota.

## Alcance incluido

- Paginación **remota** en la grilla de carga diaria (paridad paging con masivo CC #11).
- Total de filas del filtro visible y estable (envelope `total`).
- Tamaños de página 20 / 40 / 80.
- Refresco tras alta, edición, borrado, cerrar/reabrir e importación Excel coherente con la página actual.
- Retirar dependencia estable de `pageSize=0` tras implementación.

## Fuera de alcance

- FilterRow / ordenamiento remoto por columna en carga diaria (esta entrega).
- Proceso masivo, consultas detalladas, mobile.

## Criterios de aceptación

- [ ] **CA-23-01** — Rango **16/11–15/12** y asistente con **> 50** tareas: al navegar páginas aparecen tareas del **inicio** y del **fin** del período.
- [ ] **CA-23-02** — El texto de total bajo la grilla coincide con `resultado.total` del API para el mismo filtro (criterio análogo a masivo CC #11).
- [ ] **CA-23-03** — Cambiar tamaño de página a 20, 40 u 80 genera `GET` con `pageSize` distinto y recalcula el paginador.
- [ ] **CA-23-04** — Editar, eliminar y cerrar/reabrir filas en página **> 1** funciona sin obligar a volver a página 1.
- [ ] **CA-23-05** — Vitest del mapeo skip/take → `page`/`pageSize`; E2E o integración con escenario **> pageSize** filas (MB o seed documentado).

## Trazabilidad SPEC-update

| Entregable SPEC-004-update | Esta HU |
|----------------------------|---------|
| §4.5 paginación server-side | CA-23-01…03 |
| R-OP-05b remoto | Alcance |
| Revertir `pageSize=0` | CA-23-01 (estado final) |