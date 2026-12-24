# TR-004 – Operación / carga diaria de tareas

Jira: PIAPARTES-32


| Campo | Valor |
|-------|--------|
| **HU relacionada** | [HU-004-operacion-carga-diaria](../../03-historias-usuario/100-SistemaPartes/HU-004-operacion-carga-diaria.md) |
| **SPEC relacionada** | [SPEC-004-operacion-carga-diaria](../../05-open-spec/100-SistemaPartes/SPEC-004-operacion-carga-diaria.md) |
| **Épica** | 100 — Sistema Partes |
| **Prioridad** | MUST-HAVE |
| **Roles** | Asistente / Supervisor (`resultado.partes`); **no** cliente |
| **Dependencias** | [TR-001](./TR-001-modelo-datos-modulo.md) (`row_version`), [TR-002](./TR-002-identidad-funcional-y-acceso.md), [TR-003](./TR-003-maestros-y-catalogos.md) (catálogos / universo tipos) |
| **Clasificación** | HU COMPLEJA |
| **Estado** | Finalizado |
| **Última actualización** | 2026-12-23 |

**Origen:** [HU-004](../../03-historias-usuario/100-SistemaPartes/HU-004-operacion-carga-diaria.md)  
**Referencia SPEC:** [SPEC-004](../../05-open-spec/100-SistemaPartes/SPEC-004-operacion-carga-diaria.md)

---

## 1) HU refinada (resumen)

### In scope
- Pantalla web grilla + filtros (fechas default hoy; estado default **todas**).
- CRUD tareas con validaciones §4.4; bits default 0; limpiar tipo al cambiar cliente.
- Delimitación API por rol; cerrar/reabrir **individual** solo supervisor.
- Optimistic lock `rowVersion` → 409.
- Duración: tramos + editable; param **`PartesDuracionTramoMin`** default **15**.
- Paginación DevExtreme; menú Partes; SP MUST.
- Atajo texto mínimo a proceso masivo (SPEC-005) **sin** pasar filtros (solo UI link; sin lógica masiva aquí).
- **(CC-PQ #1, 31/07)** `pq_sp_partes_tarea_list` filtra `es_tarea = 1`; `pq_sp_partes_tarea_upsert` fuerza `es_tarea = 1` siempre.
- **(CC-PQ #3, 09/08)** Columna visible `duracionHoras`/`duracionDecimal` (number `minutos/60`) además de `hh:mm`; `canExport` GEN en carga diaria; listado `GET /api/v1/grid-layouts` compartido + `isOwner`; tipo default en alta (`isDefault`).
- **(CC-PQ #23, 15/12, cierre 23/12)** Listado con `pageSize=0` (sentinel `PARTES_TAREA_LIST_FETCH_ALL`) para **todo** el universo del filtro; paginación DevExtreme **local** (20/40/80); pie **un solo** totalizador **Sumar** con horas del período (`defaultTotalItems` / `usePartesDuracionHorasSummaryItemsForRemoteGrid`); export Excel sobre dataset cargado. **Deuda:** paginación remota paridad masivo (TR-update cc-pq-23 original) diferida.

### Out of scope
- Masivo (TR-005); consultas/dashboard; mobile kardex; IA (TR-010); import Excel (SPEC-009); ABM maestros.

---

## 2) Criterios de aceptación (AC)

| AC | Verificación |
|----|--------------|
| AC-01 | Asistente: solo propias; Asistente no editable; otro `usuarioId` → 403 |
| AC-02 | Supervisor: Asistente editable; cualquier asistente usable |
| AC-03 | Cliente: 403 APIs carga; sin menú |
| AC-04 | Duración: múltiplo de `PartesDuracionTramoMin` (def 15), >0, ≤1440; UI tramos+editable; paginación DX |
| AC-05 | Observación blank / catálogo no usable / tipo fuera universo → 422 |
| AC-06 | Fecha futura → warn confirmable; luego persiste |
| AC-07 | `cerrado=1` no edit/delete ordinario; supervisor cierra/reabre fila |
| AC-08 | Abrir: `fechaDesde`=`fechaHasta`=hoy |
| AC-08b | Filtro estado default **todas**; cerradas solo lectura |
| AC-09 | Sin fechas → no listado amplio + i18n |
| AC-10 | Cambio cliente limpia tipo fuera universo; grabar vacío → 422 |
| AC-10b | Alta: `sinCargo`/`presencial` false; obligatorios incompletos → 422 |
| AC-11 | i18n `partes.tarea.*` + testids |
| AC-12 | Update/delete con `rowVersion` stale → **409** + i18n refrescar |
| AC-13 | Listado de carga (`pq_sp_partes_tarea_list`) no incluye filas con `es_tarea = 0`; upsert desde esta pantalla deja `esTarea = true` siempre |
| AC-CC3-01 | Columna `hh:mm` + columna number `minutos/60` (precision 2). Vitest helper. |
| AC-CC3-02 | `canExport={true}` (o eq. ProcessDataGrid); Excel con campo decimal numérico |
| AC-CC3-03 | Feature: usuario B crea layout; usuario A `GET /grid-layouts` lo ve (`isOwner: false`); PUT/DELETE B → 403/3003 |
| AC-CC3-04 | Vitest/E2E: `openCreate` deja `tipoTareaId` = default; SelectBox `value` coincidente; API catálogo expone `isDefault` |
| AC-CC23-01 | Filtro con **> 50** filas (escenario MB 16/11–15/12): todas las tareas del rango accesibles al paginar en cliente; red `pageSize=0` |
| AC-CC23-02 | Pie **Sumar** muestra total de horas del **período** filtrado (no doble total página/período GEN-11) |
| AC-CC23-03 | Vitest contrato `PARTES_TAREA_LIST_FETCH_ALL` + `resolveTareaListPageSize(0)` |

### Gherkin
HU-004 + escenario 409 y tramo param ≠15 si se cambia seed en test.

---

## 3) Reglas

R-OP-01…12.

| ID | Implementación |
|----|----------------|
| RN-TR-01 | Param GRAL clave fija **`PartesDuracionTramoMin`**, programa **`Partes`** (o el `Programa` canónico del módulo en seed GEN); valor entero minutos; default **15**. |
| RN-TR-02 | API list exige `fechaDesde` + `fechaHasta` (ISO date); si faltan → 422 `partes.tarea.fechasRequeridas`. |
| RN-TR-03 | Query `estadoCerrado`: `todas` \| `abiertas` \| `cerradas` (default `todas`). |
| RN-TR-04 | `rowVersion` en JSON = string hex del `rowversion` SQL Server (opaco). |
| RN-TR-05 | Fecha futura: API **acepta** si body `confirmarFechaFutura=true`; si fecha > hoy y flag ausente/false → 422 `partes.tarea.fechaFuturaConfirmacion` (UI muestra warn y reenvía con flag). |
| RN-TR-06 | Deny `tipoFuncional=cliente`; asistente no supervisor no puede `esSupervisor` actions setCerrado. |
| RN-TR-CC23-01 | Carga diaria: `listTareas` con `pageSize=0` trae el universo del filtro; `resolveTareaListPageSize` no sustituye `0` por default 50. |
| RN-TR-CC23-02 | Paginador DX opera sobre `rows` en memoria; tamaños 20/40/80. |
| RN-TR-CC23-03 | Totalizador pie duración: suma período vía ref actualizado en `load()`; sin `fullPeriodTotals` en carga diaria. |

---

## 4) Datos — SP y param

### 4.1 SP (nombres cerrados)

| SP | Rol |
|----|-----|
| `pq_sp_partes_tarea_list` | Filtros + paginación + delimitación por `@p_actor_*` |
| `pq_sp_partes_tarea_get` | `@p_id` + delimitación |
| `pq_sp_partes_tarea_upsert` | Insert/update; valida obligatorios, tramo, universo, cerrado=0 en update de negocio; `@p_row_version` en update |
| `pq_sp_partes_tarea_delete` | Solo `cerrado=0` + derecho + row_version |
| `pq_sp_partes_tarea_set_cerrado` | `@p_id`, `@p_cerrado`, `@p_row_version`; solo si actor es supervisor dominio |

List params conceptuales: `@p_fecha_desde`, `@p_fecha_hasta`, `@p_cliente_id` NULL, `@p_usuario_id` NULL (filtro propietario), `@p_estado_cerrado`, `@p_page`, `@p_page_size`, ids del actor sesión.

### 4.2 Seed param

| Clave | Default | Notas |
|-------|---------|-------|
| `PartesDuracionTramoMin` | `15` | Tipo numérico GRAL; editable en pantalla parámetros GEN |

---

## 5) Contratos API

Base `/api/v1/partes/tareas` — Bearer + tenant + perfil Partes + middleware perfil.

| Método | Path | Notas |
|--------|------|-------|
| GET | `/partes/tareas` | Query: `fechaDesde`, `fechaHasta`, `clienteId?`, `usuarioId?`, `estadoCerrado?`, `page`, `pageSize`. Extensión masivo/grilla: `clienteCode?`, `clienteNombre?`, `tipoTareaCode?`, `tipoTareaDescripcion?` (contains); `sortField?`, `sortOrder?` (`asc`/`desc`); `distinctField?` (valores únicos HeaderFilter); `eq?` (JSON `{ campo: [valores] }` igualdad, OR acotado) |
| GET | `/partes/tareas/{id}` | |
| POST | `/partes/tareas` | Body camelCase + `confirmarFechaFutura?` |
| PUT | `/partes/tareas/{id}` | + `rowVersion` + `confirmarFechaFutura?` |
| DELETE | `/partes/tareas/{id}` | Body o query `rowVersion` |
| POST | `/partes/tareas/{id}/cerrar` | Supervisor; `rowVersion` |
| POST | `/partes/tareas/{id}/reabrir` | Supervisor; `rowVersion` |
| GET | `/partes/parametros/duracion-tramo` | Devuelve `{ tramoMinutos: N }` leyendo GRAL (o incluir en bootstrap); evita hardcode FE |

**409** conflicto: `{ "error": <cat>, "respuesta": "partes.tarea.conflictoVersion", "resultado": {} }`.

Catálogos: reutilizar TR-003 (`/partes/catalogos/...`).

### OpenAPI
Documentar paths + 403/409/422 + `resultado.partes` no aplica aquí.

---

## 6) Frontend

| Pieza | Detalle |
|-------|---------|
| Ruta | `/partes/carga-diaria` |
| Menú | Partes → Carga diaria (asistente + supervisor; no cliente) |
| Filtros | Fechas (default hoy), cliente opcional, asistente (solo supervisor), estado cerrado (default todas) |
| Grid | DX ProcessDataGrid: fetch listado `pageSize=0` + paginación local; Cliente/Tipo = descripción; Sin cargo/Presencial visibles; duración celda `hh:mm` + columna decimal number (`minutos/60`, precision 2) con sumatoria **período** en pie; `canExport` GEN (período cargado); códigos/minutos ocultos por defecto (chooser); filas `cerrado` read-only; layouts GEN-11 compartidos (`partes.carga.diaria` / `cargaDiaria`) |
| Layouts | `GridLayoutsController::index` lista todas las plantillas del par `proceso`+`gridId`; DTO `isOwner`; PUT/DELETE solo owner |
| Duración | SelectBox de tramos etiquetados `hh:mm` (`value` = minutos); valida múltiplo del tramo |
| Alta | Defaults bits false; preseleccionar tipo `is_default` (genéricos al abrir; revalidar al elegir cliente) |
| Cambio cliente | Limpia tipo si no ∈ universo; mensaje i18n |
| Fecha futura | Confirm dialog → re-POST con flag |
| Cerrar/reabrir | Botones fila solo si `esSupervisor` |
| Atajo masivo | Link texto a ruta TR-005 **sin** query de filtros |
| testids | `partesCargaFiltros`, `partesCargaGrid`, `partesCargaSave`, … |

IA: no UI.

---

## 7) Plan de tareas

| ID | Tipo | Descripción | DoD | Est. |
|----|------|-------------|-----|------|
| T1 | DB | SP list/get/upsert/delete/set_cerrado | AC API | L |
| T2 | Seed | `PartesDuracionTramoMin=15` + ítem menú carga | Param + menú | S |
| T3 | Backend | Controllers + delimitación + 409/422 | AC-01…07,12 | L |
| T4 | Frontend | Página filtros+grid+editores+warns | AC-04…11 | L |
| T5 | Frontend | Acciones cerrar/reabrir + link masivo | AC-07 | S |
| T6 | Tests | Feature roles/validación/409; Vitest duración; E2E humo alta | Suite | L |
| T7 | Docs | OpenAPI | | S |
| T8 | Backend | Filtro `es_tarea=1` en list + forzar en upsert (CC-PQ #1) | AC-13 | M |
| T9 | Tests | Feature: carga no lista compras; upsert deja `esTarea=true` | AC-13 | S |
| T10 | FE | Columnas duración hh:mm + decimal; i18n `partes.tarea.duracionDecimal` | AC-CC3-01 | S |
| T11 | FE | `canExport` carga diaria | AC-CC3-02 | S |
| T12 | BE | Listado layouts compartido + `isOwner` | AC-CC3-03 | M |
| T13 | FE/BE | Tipo default en alta (catálogo + SelectBox) | AC-CC3-04 | M |
| T14 | Tests | Feature layouts; Vitest decimal; E2E humo alta/export | T10–T13 | M |

**Orden:** T1 → T2 → T3 → T4/T5 → T6 → T7; T8/T9 en CC-PQ #1; T10–T14 en CC-PQ #3.

---

## 8) Tests

| Capa | Casos |
|------|--------|
| Feature | Asistente 403 otro owner; cliente 403; duración; universo; cerrado; 409; setCerrado no asistente |
| Vitest | Múltiplo tramo; formato `hh:mm`; horas decimales (`135 min → 2.25`); default tipo por `isDefault`; limpiar tipo |
| Feature | `GET grid-layouts` incluye layout de otro user; PUT ajeno 403 |
| E2E | Abrir carga (fechas hoy) + alta mínima OK; tipo no vacío; export visible |

---

## 9) Riesgos

| Riesgo | Mitigación |
|--------|------------|
| Encoding `rowversion` | Hex mayúsculas estable en BE+FE |
| Confirm fecha futura solo FE | RN-TR-05 exige flag en API |
| Tramo 0 o inválido en param | SP/API: si param ≤0 → usar 15 y log/warn |

---

## 10) Checklist

- [ ] AC-01…13  
- [ ] SP + param + menú  
- [ ] FE grilla + validaciones  
- [ ] Tests + OpenAPI  

---

## 11) Informe C1

# Revisión de ambigüedad - TR-004

Jira: PIAPARTES-32


## Resultado general
- **Apto con observaciones** (absorbidas)

## Críticas cerradas
- Clave param → **`PartesDuracionTramoMin`**
- SP nombres → familia `pq_sp_partes_tarea_*`
- Fecha futura API → flag **`confirmarFechaFutura`**
- `rowVersion` → string hex opaco
- `estadoCerrado` enum cerrado

## Menores
- Programa GRAL exacto (`Partes`): D1 confirma convención seed GEN del host
- Edición inline vs popup en grid: libre DX si cumple AC
- Endpoint param tramo vs leer param GEN genérico: TR ofrece GET dedicado Must mínimo

## Contradicciones
- Ninguna con SPEC/HU batch

## Veredicto
- **Puede pasar a D1/D: Sí**

---

## 12) Historial

| Fecha | Cambio |
|-------|--------|
| 2026-07-30 | Parte C + C1: TR carga diaria; param/SP/409/fecha futura cerrados. |
| 2026-07-30 | Parte D: Operations `tarea_*`, API `/partes/tareas`, param tramo, menú Carga diaria, FE grilla+modal, Feature+Vitest OK. SP T-SQL follow-up gateway. |
| 2026-07-31 | FE grilla: descripción Cliente/Tipo; Sin cargo/Presencial; duración `hh:mm` + sumatoria `duracionHoras`; Vitest helpers duración. |
| 2026-07-31 | CC-PQ #1 (31/07/2026): `pq_sp_partes_tarea_list` filtra `es_tarea=1`; upsert fuerza `es_tarea=1` (AC-13, T8/T9); [D-VERIFICACION-CC-PQ-01](../updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-01-2026-07-31.md). |
| 2026-08-01 | Parte I: fusionado TR-004-update (CC-PQ #1, 31/07) en esta TR; update eliminado. Estado → Finalizado. |
| 2026-09-15 | Parte D CC-PQ #3: columnas hh:mm + decimal, `exportEnabled`, layouts compartidos + `isOwner`, tipo default. |
| 2026-09-16 | Parte I: fusionado TR-004-update (CC-PQ #3, 09/08) en esta TR; update eliminado. Estado → Finalizado. |
| 09/11/2026 | `GET /partes/tareas`: query `sortField`/`sortOrder`, `distinctField`, `eq` (HeaderFilter) + contains CC #13. Consumidor: proceso masivo (TR-005). |
| 23/12/2026 | **Parte I CC-PQ #23:** período completo (`pageSize=0`), pie Sumar único, prod PR #212/#213; [D-VERIFICACION-CC-PQ-23](../updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-23-2026-12-23-carga-diaria-periodo-completo.md). Updates `*-cc-pq-23` → **Finalizado** (sin borrar; deuda paginación remota documentada). |
