# TR-007-flutter-update — Type-ahead y detalle de tarea

Jira: [PIAPARTES-89](https://paqsystems.atlassian.net/browse/PIAPARTES-89)

| Campo | Valor |
|-------|-------|
| HU relacionada | [HU-007-flutter-native-v1-update-cc-pq-19](../../../03-historias-usuario/updates/100-SistemaPartes/HU-007-flutter-native-v1-update-cc-pq-19.md) |
| SPEC relacionada | [SPEC-007-flutter-native-v1-update-cc-pq-19](../../../05-open-spec/updates/100-SistemaPartes/SPEC-007-flutter-native-v1-update-cc-pq-19.md) |
| Épica Jira | [PIAPARTES-87](https://paqsystems.atlassian.net/browse/PIAPARTES-87) |
| Estado | **Finalizado** (F1/F/I 28/11/2026) |
| Origen | Control de Calidad #19 de `00-ControlCalidad-PQ`, fecha 28/11/2026 |
| Tipo TR | `TR-MOB` |
| Superficie | `MOBILE_NATIVE` — Flutter (`mobile/`) |
| Prioridad | MUST-HAVE |

## 1. Objetivo técnico

Implementar en el cliente Flutter de Partes:

1. Selectores con búsqueda para Cliente y Tipo de tarea en la carga de partes.
2. Presentación de Asistente y Tipo de tarea en el popup de detalle de Consulta detallada.

La implementación debe reutilizar los repositorios de API, modelos y reglas de dominio existentes. No se autoriza una vía paralela de persistencia.

## 2. Tareas

| ID | Capa | Descripción | DoD |
|----|------|-------------|-----|
| T1 | Flutter / UI | Identificar los widgets y modelos actuales de Cliente y Tipo de tarea en la carga. | Se documentan archivos, modelos e identificadores usados por cada selector. |
| T2 | Flutter / UI | Reemplazar o extender ambos controles con selector type-ahead nativo Flutter. | El usuario escribe, filtra y selecciona sin perder el valor. |
| T3 | Flutter / UX | Resolver estados de carga, sin resultados, error y limpieza del texto de búsqueda. | Cada estado tiene presentación i18n y no bloquea indebidamente el formulario. |
| T4 | Flutter / datos | Verificar que el valor elegido conserva el ID/código requerido por el request de alta/edición. | Test del modelo/request confirma que se envía el identificador correcto. |
| T5 | Flutter / detalle | Completar el modelo/mapeador de Consulta detallada con Asistente y Tipo de tarea. | El popup recibe y muestra los valores de la fila seleccionada. |
| T6 | Flutter / presentación | Mostrar captions legibles y fallback para valores ausentes. | No se muestran IDs técnicos aislados ni se rompe el popup. |
| T7 | Tests | Agregar tests unitarios/widget para filtrado, selección y mapeo del detalle. | `flutter test` cubre los casos de éxito, sin resultados y valores ausentes. |
| T8 | QA / regresión | Ejecutar análisis, tests y smoke de los tres procesos Flutter. | `flutter analyze`, `flutter test` y checklist mobile por tema sin regresión. |

## 3. Contrato de datos

- Reutilizar catálogos de Cliente y Tipo de tarea ya consumidos por la carga.
- Reutilizar los campos de Asistente y Tipo de tarea del endpoint de Consulta detallada si ya están presentes.
- Si falta un campo, detener la implementación de ese punto y documentar el cambio de contrato, endpoint, SP/gateway, envelope y tests antes de modificar backend.
- No ejecutar consultas SQL desde Flutter.

## 4. Reglas de implementación

- Usar nombres `camelCase` en variables, propiedades, métodos y funciones.
- La búsqueda debe comparar de forma case-insensitive y soportar coincidencias parciales sobre la representación visible.
- El identificador seleccionado debe quedar separado del texto de búsqueda.
- El popup de Consulta detallada mantiene comportamiento de solo lectura.
- Mantener navegación in-app, accesibilidad, i18n y `data-testid` de la superficie mobile.
- No montar DataGrid/PivotGrid web ni modificar la rama web.

## 5. Criterios de aceptación verificables

- [x] **CA-TR-CC19-01** Cliente filtra por texto parcial y permite seleccionar una opción.
- [x] **CA-TR-CC19-02** Tipo de tarea filtra por texto parcial y permite seleccionar una opción.
- [x] **CA-TR-CC19-03** Guardar una tarea envía el identificador seleccionado, no el texto de búsqueda.
- [x] **CA-TR-CC19-04** Loading, empty y error tienen estados visibles y traducibles.
- [x] **CA-TR-CC19-05** Popup de detalle muestra Asistente y Tipo de tarea de la tarea abierta.
- [x] **CA-TR-CC19-06** Valores nulos o ausentes se presentan con fallback sin excepción.
- [x] **CA-TR-CC19-07** `flutter analyze` y `flutter test` finalizan correctamente.
- [x] **CA-TR-CC19-08** Smoke de carga, consulta detallada y paquete de horas no presenta regresiones.

## 6. Evidencia requerida para D/E/F

- Lista de archivos Flutter modificados.
- Tests de widget/unitarios y resultado de `flutter analyze`.
- Resultado de `flutter test`.
- Capturas o registro del smoke: búsqueda Cliente, búsqueda Tipo de tarea y popup con Asistente/Tipo de tarea.
- Confirmación de que no hubo cambios backend, o referencia completa al contrato/SP si fueron necesarios.

## 6.1 Implementación D — 28/11/2026

Archivos Flutter modificados:

- `mobile/lib/features/partes/widgets/partes_catalog_dropdown.dart`: selector
  basado en `DropdownMenu<int>` con escritura, búsqueda y filtrado nativo.
- `mobile/lib/features/carga/carga_page.dart`: integración de Cliente,
  Tipo de tarea y Asistente conservando los IDs usados por el request.
- `mobile/lib/features/partes/mappers/kardex_mappers.dart`: líneas del popup
  con Asistente y Tipo de tarea, incluyendo fallback a código.
- `mobile/test/partes_catalog_dropdown_test.dart`: verificación de búsqueda y
  filtrado habilitados.
- `mobile/test/consulta_detallada_mapper_test.dart`: verificación de captions
  y fallbacks del detalle.

Resultado D:

- No se modificaron API, backend, BD ni la superficie web.
- `flutter analyze`: OK, sin issues.
- `flutter test`: OK, 13 tests aprobados.
- Smoke manual e `integration_test` quedan para la verificación E/F.

## 6.2 Verificación E — 28/11/2026

Superficie ejecutada: `MOBILE_NATIVE` / Flutter. Directorio:
`mobile/`. Suites web excluidas: Vitest y Playwright.

| Comando | Resultado |
|---------|-----------|
| `flutter test` | **OK** — 13 tests aprobados |
| `flutter test integration_test -d emulator-5554` | **OK** — 1 test de integración aprobado |

La ejecución en el emulador Android Pixel 6 también generó e instaló
`mobile/build/app/outputs/flutter-apk/app-debug.apk`. La prueba manual de los
dos casos funcionales queda pendiente para la revisión del usuario.

## 7. Dependencias

- [TR-007-flutter-native-v1](./TR-007-flutter-native-v1.md)
- [SPEC-007-flutter-native-v1-update-cc-pq-19](../../../05-open-spec/updates/100-SistemaPartes/SPEC-007-flutter-native-v1-update-cc-pq-19.md)
- [HU-007-flutter-native-v1-update-cc-pq-19](../../../03-historias-usuario/updates/100-SistemaPartes/HU-007-flutter-native-v1-update-cc-pq-19.md)
- [`manual-qa-mobile-flutter-por-tema.md`](../../../06-operacion/manual-qa-mobile-flutter-por-tema.md)

## Historial

| Fecha | Cambio |
|-------|--------|
| 28/11/2026 | Parte G — TR-update derivada de SPEC/HU CC #19; queda Pendiente para D1. |
| 28/11/2026 | Parte D — implementación Flutter y tests automatizados; queda Pendiente de Revisión para E/F. |
| 28/11/2026 | Parte E — `flutter test` OK (13); `integration_test` bloqueado por falta de dispositivo compatible. |
| 28/11/2026 | Parte E — reejecutado en Pixel 6 (`emulator-5554`): `flutter test` OK (13) e `integration_test` OK (1). APK-debug generado e instalado. |
| 28/11/2026 | Parte F1/F/I — verificación aprobada y TR Finalizada. Evidencia: [D-VERIFICACION-CC-PQ-19-2026-11-28](D-VERIFICACION-CC-PQ-19-2026-11-28.md). |
