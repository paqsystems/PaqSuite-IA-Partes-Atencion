# SPEC-002-update — CC PQ #20 — LoadingOverlay y booleanos de grilla (UI profesional)

## Metadatos

| Campo | Valor |
|-------|-------|
| ID | SPEC-002-update-cc-pq-20-2026-12-10-ui-profesional-grilla-loading-boolean |
| Título | Host Partes — smoke UI profesional tras fix SDK (LoadPanel + `.ps-bool-tag`) |
| Estado | **Finalizado** (F1/F 12/12/2026) |
| Origen | [CC #20](../../../00-ControlCalidad/00-ControlCalidad-PQ.md#control-de-calidad-20) · 10/12/2026 |
| SoT Framework | [TR-UI-PROF-sdk-3](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/04-tareas/updates/001-Generalidades/TR-UI-PROF-sdk-3-shell-login-grilla-boolean.md) · `@paqsuite/react-core` ≥ **2.4.30-beta.37** |
| HU relacionada | [HU-002-update-cc-pq-20](../../../03-historias-usuario/updates/100-SistemaPartes/HU-002-update-cc-pq-20-2026-12-10-ui-profesional-grilla-loading-boolean.md) |
| TR relacionada | [TR-002-update-cc-pq-20](../../../04-tareas/updates/100-SistemaPartes/TR-002-update-cc-pq-20-2026-12-10-ui-profesional-grilla-loading-boolean.md) |

## 1. Objetivo

Verificar en Partes (ABM maestros, p. ej. **Asistentes**) que el SDK UI profesional:

1. No deja paneles «Cargando…» apilados ni anclados a `window` tras completar la carga.
2. Muestra columnas booleanas de solo lectura con etiqueta `.ps-bool-tag` (no CheckBox DevExtreme).

## 2. Alcance host

- Bump pin `@paqsuite/react-core` a **2.4.30-beta.37** (o superior de la oleada sdk-3).
- Mantener `dataType="boolean"` + `allowEditing={false}` en columnas de maestros vía `MaestroCrudPage`; **sin** `cellTemplate` ni CSS fork local.
- E2E CC #20 en maestros Asistentes + Clientes.

## 3. Criterios de aceptación

| ID | Criterio |
|----|----------|
| CA-PQ-20-01 | Tras carga de Asistentes: cero LoadPanel visible; menú usable. |
| CA-PQ-20-02 | Asistentes: Supervisor/Activo `true` → `.ps-bool-tag`; `false` → celda vacía. |
| CA-PQ-20-03 | Otra grilla con booleano (Clientes `activo`) cumple el mismo patrón. |
| CA-PQ-20-04 | Pin documentado en ritual bump; sin overlay/boolean fork en host. |

## 4. Fuera de alcance

- Cambios de código en Framework (SoT del fix ya publicado en react-core).
- Mobile Flutter / Capacitor.