# HU-UI-PROF — Oleada O3: grillas y maestros (Partes)

| Campo | Valor |
|-------|--------|
| **ID** | HU-UI-PROF-partes-oleada-03-grillas-maestros |
| **SPEC origen** | [SPEC-UI-PROF-partes-oleada-03-grillas-maestros-update](../../../05-open-spec/updates/100-SistemaPartes/SPEC-UI-PROF-partes-oleada-03-grillas-maestros-update.md) |
| **A1** | [Revisión ambigüedad SPEC](../../../05-open-spec/updates/100-SistemaPartes/SPEC-UI-PROF-partes-oleada-03-grillas-maestros-update-A1-spec-ambiguity-review.md) — apto con observaciones |
| **SPEC transversal** | Framework `SPEC-001-ui-profesional-paqsuite` · `SPEC-001-11` |
| **Maestro** | [GEN-101-ui-profesional-partes-maestro.md](../../../02-producto/GEN-101-ui-profesional-partes-maestro.md) · **O3** |
| **Épica Framework** | [PIAFRAME-166](https://paqsystems.atlassian.net/browse/PIAFRAME-166) |
| **Oleada** | O3 — Grillas y maestros |
| **Superficie** | Web: maestros Archivos, informes/consultas, grillas operación Partes. Mobile: sin cambio de patrón kardex. |
| **Prioridad** | Must (desbloquea O4 filtros/cabecera y coherencia O7 en grillas admin fork) |
| **Estado** | **Especificado** — B 2026-12-16 |
| **Dependencias** | O1 en rama/pin; O2 cerrada documentalmente |
| **TR** | [TR-UI-PROF-partes-oleada-03-grillas-maestros-update](../../../04-tareas/updates/100-SistemaPartes/TR-UI-PROF-partes-oleada-03-grillas-maestros-update.md) |
| **GEN** | **GEN-11** · **GEN-02** (regla **43**) · regla **44** |

**Plantilla regla 19:**  
Grillas Partes: adoptar **GEN-11** (`ProcessDataGrid`, booleanos SDK). Host: inventario pantallas, `dataType boolean` en maestros, cableado locale/platform, sin CSS fork grilla. SoT: Framework SPEC-001-11 + GEN-101 §booleanos.

---

## Trazabilidad SPEC

| SPEC | Cobertura HU |
|------|----------------|
| §3.1 inventario | Alcance, CA-01…05 |
| CA-O3-01…07 | Criterios de aceptación |
| R-O3-01…05 | Reglas de negocio |

---

## Narrativa

Como **usuario que consulta maestros e informes en Partes**, quiero ver las **grillas con el mismo aspecto profesional** que el prototipo PaqSuite (booleanos claros, superficie coherente con el tema, textos de grilla en mi idioma), para leer datos sin ruido visual ni columnas lógicas mal representadas.

---

## Contexto funcional

La oleada **O3** cierra el **punto 6** del checklist GEN-101 del host. El SDK ya renderiza booleanos cuando las columnas declaran `dataType="boolean"`. Los maestros comparten `MaestroCrudPage`; un fix central beneficia a asistentes, clientes y catálogos.

Esta HU **no** cubre pivots, filtros §4.4 ni maquetado completo de cabecera de proceso (**O4**), ni la adopción visual de ABM roles/permisos SDK (**O7**).

---

## Decisiones producto (A1)

| ID | Decisión |
|----|----------|
| **A1-01** | **Humo representativo:** maestro **Asistentes** + consulta **detallada**; el resto del inventario se audita en TR y se corrige en el mismo D sin humo individual obligatorio. |
| **A1-02** | **`MaestroCrudPage`:** prioridad a inferir `dataType boolean` desde `fields[].type === 'check'`; columnas explícitas en páginas que no usen el helper pueden pasar `dataType` en la definición de `columns`. |
| **A1-M1** | No migrar `partesUsuariosAdminPage` a `UsuariosAdminPage` SDK en O3; solo alinear columnas booleanas y cableado GEN-11 ya existente. |

---

## Alcance incluido

- Inventario y ajuste de todas las instancias `ProcessDataGrid` listadas en SPEC §3.1.
- Booleanos en maestros y revisión de consultas/carga ya marcadas.
- `key` por locale en grillas del inventario.
- Helper o patrón `platform` memoizado documentado.
- Auditoría anti-CSS grilla en `frontend/src` (excl. tests).
- Doc O3 en adopción Partes + fila verificación **6**.
- Tests unitarios (columnas maestro / wiring mínimo).

---

## Fuera de alcance

- Pivot, import Excel, mobile kardex nuevo.
- Cambios de API/SP salvo bug documentado que impida mostrar bool.
- Reescritura de `partesUsuariosAdminPage` → SDK ABM completo.

---

## Reglas de negocio

1. Toda columna que representa un flag de negocio en grilla debe usar presentación booleana GEN-11 en modo lectura.
2. No se agregan catálogos `grid.summary.*` al JSON del host.
3. La grilla no debe depender de CSS local para «arreglar» fondo blanco/negro (subir pin SDK si falla superficie).

---

## Criterios de aceptación

### CA-01 — Maestro booleanos (CA-O3-01)

**Dado** un usuario autenticado en **Archivos → Asistentes**  
**Cuando** carga la grilla con filas que tienen `activo` y `supervisor`  
**Entonces** las celdas usan el render booleano del SDK (no strings `true`/`false`/`1`/`0` como texto plano principal).

### CA-02 — Consulta detallada (CA-O3-02)

**Dado** la ruta **Informes → Consulta detallada** con datos  
**Cuando** se muestran columnas booleanas del informe  
**Entonces** la presentación coincide con el patrón del SDK bajo `data-ps-theme` activo.

### CA-03 — i18n grilla (CA-O3-03)

**Dado** sesión con idioma **fr** o **en**  
**Cuando** el usuario abre el menú del pie o la acción **Actualizar** en una grilla del inventario  
**Entonces** las etiquetas GEN visibles no permanecen solo en español (SDK + regla 43).

### CA-04 — Sin CSS fork grilla (CA-O3-04)

**Dado** el código fuente del host en `frontend/src`  
**Cuando** se audita según TR  
**Entonces** no hay reglas CSS nuevas que fuercen fondo en `.dx-datagrid-rowsview`.

### CA-05 — Cableado GEN-11 (CA-O3-05)

**Dado** cualquier pantalla del inventario SPEC §3.1  
**Cuando** se revisa su `ProcessDataGrid`  
**Entonces** incluye `gridId`, `proceso`, `accessToken`, `platform`, `onRefresh` y `data-testid` de contenedor estables documentados en TR.

### CA-06 — Automatizado (CA-O3-06)

**Cuando** corre el subset de tests TR O3  
**Entonces** todos pasan en CI/local documentado.

### CA-07 — Verificación (CA-O3-07)

**Cuando** cierra F1 O3  
**Entonces** la fila **6** del checklist host referencia oleada O3 con estado **Visto** o superior.

---

## Supuestos

- El pin actual de `@paqsuite/react-core` incluye `applyPsBoolColumnDefaults`.
- Los endpoints de maestros devuelven booleanos JSON o valores coerceables sin cambio de contrato.

---

Índice oleadas: [README-GEN-101-ui-profesional-oleadas.md](../../../04-tareas/updates/100-SistemaPartes/README-GEN-101-ui-profesional-oleadas.md).