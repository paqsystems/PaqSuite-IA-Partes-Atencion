# SPEC-007-flutter-update — Mejoras de usabilidad mobile Flutter

Jira: [PIAPARTES-87](https://paqsystems.atlassian.net/browse/PIAPARTES-87)

## Metadatos

| Campo | Valor |
|-------|-------|
| ID | SPEC-007-flutter-native-v1-update-cc-pq-19 |
| Título | Mobile Flutter — búsqueda en carga y contexto del detalle de tarea |
| Épica / carpeta | `100-SistemaPartes` |
| Estado | **Finalizado** (F1/F/I 28/11/2026) |
| Origen | Control de Calidad #19 de `00-ControlCalidad-PQ`, fecha 28/11/2026 |
| SPEC base | [SPEC-007-flutter-native-v1](./SPEC-007-flutter-native-v1.md) |
| HU relacionada | [HU-007-flutter-native-v1-update-cc-pq-19](../../../03-historias-usuario/updates/100-SistemaPartes/HU-007-flutter-native-v1-update-cc-pq-19.md) |
| TR relacionada | [TR-007-flutter-native-v1-update-cc-pq-19](../../../04-tareas/updates/100-SistemaPartes/TR-007-flutter-native-v1-update-cc-pq-19.md) |
| Superficie | `MOBILE_NATIVE` — Flutter (`mobile/`) |
| Backend | Reutilizar APIs existentes; cambio de contrato solo si se demuestra que faltan campos requeridos |

## 1. Contexto y objetivo

El cliente Flutter v1 ya contempla los procesos de **Carga de partes** y **Consulta detallada**. Este update agrega dos mejoras de usabilidad solicitadas en el CC #19:

1. Los selectores de **Cliente** y **Tipo de tarea** de la carga deben permitir escritura para filtrar opciones.
2. El popup de detalle de una tarea marcada en Consulta detallada debe mostrar **Asistente** y **Tipo de tarea**.

Mobile Flutter mantiene el mismo backend, envelope y reglas de dominio de Partes. La solución debe usar controles nativos Flutter y el patrón kardex; no debe portar un DataGrid web.

## 2. Alcance funcional

### 2.1 Carga de partes — selectores con búsqueda

- Cliente y Tipo de tarea se presentan como selectores con entrada de texto.
- La búsqueda es case-insensitive y admite coincidencias parciales sobre los textos visibles contratados por el selector.
- La selección conserva el identificador requerido por el API, separado del texto mostrado.
- El control informa estados de carga, sin resultados y error.
- Al seleccionar una opción, el formulario conserva el valor y no se cierra inesperadamente.

### 2.2 Consulta detallada — popup de detalle

- Al abrir el detalle de una tarea marcada, mostrar Asistente y Tipo de tarea junto con los datos existentes.
- Los valores deben corresponder a la tarea seleccionada.
- Mostrar código y descripción/nombre cuando estén disponibles; no exponer un ID técnico aislado como caption.
- Si el listado ya devuelve los campos necesarios, no agregar una consulta adicional por fila.

## 3. Reglas

| ID | Regla |
|----|-------|
| R-CC19-01 | El alcance aplica únicamente a `mobile/` Flutter; la UX web no cambia. |
| R-CC19-02 | Los selectores filtran localmente las opciones ya cargadas, salvo que el contrato vigente exija búsqueda remota por volumen. |
| R-CC19-03 | El valor persistido es el identificador de Cliente/Tipo de tarea; el texto filtrado no reemplaza el contrato de datos. |
| R-CC19-04 | El popup de detalle es de lectura y muestra datos de la misma tarea seleccionada. |
| R-CC19-05 | No crear una segunda vía de acceso a datos ni SQL ad hoc; cualquier cambio backend debe mantener la vía SP/gateway existente. |
| R-CC19-06 | i18n, accesibilidad y `data-testid` deben mantenerse en la superficie Flutter. |

## 4. Fuera de alcance

- Cambiar el comportamiento de los formularios web.
- Cambiar reglas de negocio de carga, permisos, duración, cierre o universo de datos.
- Incorporar DataGrid, PivotGrid, Excel, ABM de seguridad u otros procesos excluidos de mobile.
- Rediseñar todo el formulario o el popup fuera de los campos indicados.
- Modificar backend si los datos requeridos ya están disponibles en la respuesta actual.

## 5. Criterios de aceptación

- [x] **CA-CC19-01** Cliente permite escribir y filtra opciones sin perder la selección.
- [x] **CA-CC19-02** Tipo de tarea permite escribir y filtra opciones sin perder la selección.
- [x] **CA-CC19-03** Ambos selectores muestran estados de carga, sin resultados y error.
- [x] **CA-CC19-04** La selección envía el identificador correcto al guardar la tarea.
- [x] **CA-CC19-05** El popup de Consulta detallada muestra Asistente y Tipo de tarea de la tarea marcada.
- [x] **CA-CC19-06** La solución funciona para al menos una tarea con valores completos y una con valores opcionales ausentes, sin romper el detalle.
- [x] **CA-CC19-07** Tests Flutter cubren filtrado, persistencia del valor y mapeo del detalle.
- [x] **CA-CC19-08** No hay regresión en los tres procesos Flutter ni en la navegación web.

## 6. Dependencias

- [SPEC-007-flutter-native-v1](./SPEC-007-flutter-native-v1.md) — cliente Flutter y procesos incluidos.
- Reglas de dominio de carga y consulta detallada de Partes.
- API vigente de catálogos y consulta detallada.
- Runbook [`manual-qa-mobile-flutter-por-tema.md`](../../../06-operacion/manual-qa-mobile-flutter-por-tema.md).

## 7. Historial

| Fecha | Cambio |
|-------|--------|
| 28/11/2026 | Parte G — SPEC-update derivado del CC #19; queda Pendiente para HU/TR y posterior implementación. |
| 28/11/2026 | F1/F/I — criterios verificados; cierre Finalizado. Evidencia: [D-VERIFICACION-CC-PQ-19-2026-11-28](../../../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-19-2026-11-28.md). |
