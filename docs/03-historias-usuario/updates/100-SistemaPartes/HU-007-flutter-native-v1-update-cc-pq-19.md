# HU-007-flutter-update — Mejoras de usabilidad mobile Flutter

Jira: [PIAPARTES-88](https://paqsystems.atlassian.net/browse/PIAPARTES-88)

## Metadatos

| Campo | Valor |
|-------|-------|
| ID | HU-007-flutter-native-v1-update-cc-pq-19 |
| Título | Búsqueda en selectores y contexto del detalle de tarea |
| Épica Jira | [PIAPARTES-87](https://paqsystems.atlassian.net/browse/PIAPARTES-87) |
| Estado | **Finalizado** (F1/F/I 28/11/2026) |
| Origen | Control de Calidad #19 de `00-ControlCalidad-PQ`, fecha 28/11/2026 |
| SPEC | [SPEC-007-flutter-native-v1-update-cc-pq-19](../../../05-open-spec/updates/100-SistemaPartes/SPEC-007-flutter-native-v1-update-cc-pq-19.md) |
| HU base | [HU-007-flutter-native-v1](./HU-007-flutter-native-v1.md) |
| Superficie | `MOBILE_NATIVE` — Flutter (`mobile/`) |

## Estado de alcance

| Campo | Valor |
|-------|-------|
| Estado | **Finalizado** |

## Historia

Como usuario de la app Flutter de Partes, quiero poder buscar Cliente y Tipo de tarea mientras cargo un parte y consultar el Asistente y el Tipo de tarea dentro del detalle de una tarea, para encontrar opciones rápidamente y disponer del contexto completo de la tarea seleccionada.

## Alcance funcional

### Carga de partes

- El selector Cliente permite escribir texto y filtrar opciones.
- El selector Tipo de tarea permite escribir texto y filtrar opciones.
- La selección conserva el valor correcto para el guardado.
- La interfaz comunica carga, ausencia de resultados y error.

### Consulta detallada

- El popup de una tarea marcada muestra Asistente.
- El popup muestra Tipo de tarea.
- Los valores corresponden a la tarea abierta y se presentan con caption legible.

## Criterios de aceptación

- [x] **CA-HU-CC19-01** Como usuario, escribo parte del código o descripción de un Cliente y veo solo opciones coincidentes.
- [x] **CA-HU-CC19-02** Como usuario, escribo parte del código o descripción de un Tipo de tarea y veo solo opciones coincidentes.
- [x] **CA-HU-CC19-03** Al seleccionar Cliente o Tipo de tarea, el formulario conserva el identificador seleccionado y puede guardarlo correctamente.
- [x] **CA-HU-CC19-04** Si un catálogo está cargando, no tiene coincidencias o falla, el selector muestra un estado comprensible y accionable.
- [x] **CA-HU-CC19-05** Al marcar una tarea en Consulta detallada y abrir su popup, veo Asistente y Tipo de tarea de esa misma tarea.
- [x] **CA-HU-CC19-06** La app mantiene navegación, i18n, accesibilidad y presentación kardex Flutter sin introducir grillas web.

## Escenarios

```gherkin
Feature: Mejoras de usabilidad en Partes Flutter

  Scenario: Filtrar clientes al cargar un parte
    Given el formulario Flutter de carga de partes está abierto
    And el catálogo de clientes está disponible
    When el usuario escribe un texto parcial en Cliente
    Then el selector muestra las opciones coincidentes
    And al elegir una opción conserva su identificador para el guardado

  Scenario: Filtrar tipos de tarea al cargar un parte
    Given el formulario Flutter de carga de partes está abierto
    And el catálogo de tipos de tarea está disponible
    When el usuario escribe un texto parcial en Tipo de tarea
    Then el selector muestra las opciones coincidentes
    And al elegir una opción conserva su identificador para el guardado

  Scenario: Ver contexto de una tarea marcada
    Given el usuario está en Consulta detallada Flutter
    And marca una tarea con valores de asistente y tipo de tarea
    When abre el popup de detalle
    Then ve el Asistente de la tarea
    And ve el Tipo de tarea de la tarea
```

## Fuera de alcance

- Cambios de UX en web.
- Nuevas reglas de negocio o endpoints paralelos.
- Procesos mobile excluidos del SPEC-007 Flutter.

## Trazabilidad

| Artefacto | Ruta / Jira |
|-----------|-------------|
| CC | `docs/00-ControlCalidad/00-ControlCalidad-PQ.md` · CC #19 |
| SPEC | [SPEC-007-flutter-native-v1-update-cc-pq-19](../../../05-open-spec/updates/100-SistemaPartes/SPEC-007-flutter-native-v1-update-cc-pq-19.md) |
| TR | [TR-007-flutter-native-v1-update-cc-pq-19](../../../04-tareas/updates/100-SistemaPartes/TR-007-flutter-native-v1-update-cc-pq-19.md) |
| Jira | [PIAPARTES-88](https://paqsystems.atlassian.net/browse/PIAPARTES-88) |

## Historial

| Fecha | Cambio |
|-------|--------|
| 28/11/2026 | Parte G — HU-update derivada del SPEC-update CC #19; queda Pendiente. |
| 28/11/2026 | F1/F/I — criterios verificados; cierre Finalizado. Evidencia: [D-VERIFICACION-CC-PQ-19-2026-11-28](../../../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-CC-PQ-19-2026-11-28.md). |
