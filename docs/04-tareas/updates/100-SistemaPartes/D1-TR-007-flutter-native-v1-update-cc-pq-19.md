# Plan de implementación — TR-007-flutter-update CC #19

## Tipo de trabajo

Update `TR-MOB` sobre el cliente nativo Flutter (`mobile/`).

## Alcance entendido

Implementar únicamente:

1. Búsqueda escrita y filtrado en los selectores Cliente y Tipo de tarea de la carga de partes.
2. Visualización de Asistente y Tipo de tarea en el popup de detalle de Consulta detallada.

La app debe conservar los identificadores seleccionados para el request, la consulta en formato kardex, la navegación Flutter y el comportamiento web sin cambios.

## Fuentes leídas

- SPEC: [SPEC-007-flutter-native-v1-update-cc-pq-19](../../../05-open-spec/updates/100-SistemaPartes/SPEC-007-flutter-native-v1-update-cc-pq-19.md)
- HU: [HU-007-flutter-native-v1-update-cc-pq-19](../../../03-historias-usuario/updates/100-SistemaPartes/HU-007-flutter-native-v1-update-cc-pq-19.md)
- TR: [TR-007-flutter-native-v1-update-cc-pq-19](./TR-007-flutter-native-v1-update-cc-pq-19.md)
- Baseline Flutter: [SPEC-007-flutter-native-v1](../../../05-open-spec/updates/100-SistemaPartes/SPEC-007-flutter-native-v1.md), [HU-007-flutter-native-v1](../../../03-historias-usuario/updates/100-SistemaPartes/HU-007-flutter-native-v1.md), [TR-007-flutter-native-v1](./TR-007-flutter-native-v1.md)
- Reglas: `52-flutter-testing-rules.mdc`, `80-mobile/native/01-flutter-arquitectura.mdc`, `mono/16-mobile-native-mono.mdc`
- QA: [`manual-qa-mobile-flutter-por-tema.md`](../../../06-operacion/manual-qa-mobile-flutter-por-tema.md)

## Estado actual relevante

- `mobile/lib/features/carga/carga_page.dart` arma Cliente y Tipo de tarea con `DropdownButtonFormField<int>`; no permite escribir para filtrar.
- `mobile/lib/features/partes/widgets/partes_catalog_dropdown.dart` contiene una abstracción de catálogo, pero actualmente la carga usa directamente helpers de `catalog_dropdown.dart`; se evaluará reutilizarla o extenderla sin duplicar controles.
- `mobile/lib/features/consulta_detallada/consulta_detallada_page.dart` abre el popup con `consultaDetalladaDetailLines(raw)`.
- `mobile/lib/features/partes/mappers/kardex_mappers.dart` concentra `consultaDetalladaDetailLines`; actualmente no agrega Asistente ni Tipo de tarea a las líneas de detalle.
- `PartesTarea` ya modela `usuarioCode`, `usuarioNombre`, `tipoTareaCode` y `tipoTareaDescripcion`; la consulta detallada usa mapas crudos y debe verificar esos nombres de wire.

## Impacto esperado

### Base de datos

Ninguno previsto.

### Backend / API

Ninguno previsto. Primero se verificará que `listCatalogo('clientes')`, `listCatalogo('tipos-tarea')` y `fetchInformeTareas` entreguen los identificadores y captions requeridos. Si faltara un campo, se detiene ese subtrabajo y se documenta el contrato/SP antes de tocar backend.

### Mobile Flutter

| Área | Archivos previstos | Acción |
|------|-------------------|--------|
| Selector | `mobile/lib/features/carga/carga_page.dart` | Montar el selector type-ahead para Cliente y Tipo de tarea, manteniendo `clienteId`/`tipoTareaId`. |
| Widget catálogo | `mobile/lib/features/partes/widgets/partes_catalog_dropdown.dart` y/o `catalog_dropdown.dart` | Centralizar filtrado case-insensitive, coincidencia parcial, deduplicación, estados vacío/carga/error y labels. |
| Detalle | `mobile/lib/features/partes/mappers/kardex_mappers.dart` | Agregar Asistente y Tipo de tarea al mapeo de líneas del popup con fallback legible. |
| Popup | `mobile/lib/features/consulta_detallada/consulta_detallada_page.dart` | Mantener el popup de solo lectura y consumir el mapeo ampliado de la fila marcada. |
| Mensajes | `mobile/lib/features/partes/partes_messages.dart` o catálogo equivalente existente | Reutilizar/agregar claves de presentación sin introducir literales nuevos si el mecanismo de i18n ya está disponible. |

### Tests

- `flutter_test` para filtrado case-insensitive y parcial.
- `flutter_test` para conservar el identificador seleccionado separado del texto de búsqueda.
- `flutter_test` para estados sin resultados y valores opcionales ausentes.
- `flutter_test` para `consultaDetalladaDetailLines` con Asistente y Tipo de tarea.
- Actualizar/agregar `integration_test` solo si el flujo crítico de carga o consulta requiere cobertura de app; no duplicar pruebas web.

### Documentación

- Actualizar TR con archivos reales, resultados y evidencia después de D/E/F.
- Actualizar checklist QA Flutter con los casos de búsqueda y detalle cuando la implementación esté verificada.

### DevOps

No se prevén variables nuevas ni cambios de build. Ejecutar desde `mobile/`:

```text
flutter analyze
flutter test
flutter test integration_test
```

## Orden de trabajo

1. Confirmar los nombres de campos recibidos por los dos catálogos y por `fetchInformeTareas`.
2. Implementar o ajustar un único widget Flutter de selector con búsqueda, filtrado case-insensitive y coincidencia parcial.
3. Integrar Cliente y Tipo de tarea en `CargaPage`, conservando valores, carga dependiente por cliente y validación de guardado.
4. Ampliar `consultaDetalladaDetailLines` con Asistente y Tipo de tarea, incluyendo fallback para valores nulos.
5. Agregar tests unitarios/widget de selector, selección y mapeo de detalle.
6. Ejecutar `flutter analyze`, `flutter test` y, si el entorno lo permite, `flutter test integration_test`.
7. Ejecutar smoke manual T4/T5 del runbook: búsqueda de ambos catálogos y popup de detalle.
8. Actualizar evidencia D/E/F en la TR.

## Riesgos

| Riesgo | Mitigación |
|--------|------------|
| Los catálogos usan distintas claves de descripción | Confirmar payload real y centralizar `catalogItemLabel` con fallback controlado. |
| El selector dependiente de Tipo de tarea se carga después de elegir Cliente | Mantener `_onClienteChanged`, limpiar el valor anterior y no conservar un ID que no pertenezca al nuevo catálogo. |
| La respuesta de consulta no incluye captions | Verificar primero el payload; si faltan, abrir cambio de contrato documentado, sin resolverlo con consultas por fila. |
| Cambios en el widget afectan otros catálogos | Cubrir el widget con tests y limitar la integración a Carga de partes. |
| Cadenas hardcodeadas existentes en Flutter | No ampliar esa deuda; reutilizar el mecanismo actual y documentar cualquier clave necesaria. |

## Dudas / bloqueos

No hay bloqueo para iniciar D. La única decisión técnica abierta es si se reutiliza `PartesCatalogDropdown` o se extrae el selector type-ahead desde `catalog_dropdown.dart`; se resolverá por el menor cambio compatible, sin duplicar componentes.

## Confirmación de alcance

- Sin cambio funcional fuera de SPEC/HU/TR: **Sí**.
- DB/backend: **sin cambios previstos**.
- Web: **sin cambios funcionales**.
- Superficie: **solo `mobile/` Flutter**.
- No se implementan pivots, Excel, ABM de seguridad, `openInNewTab` ni otras capacidades fuera de alcance.

---

| Campo | Valor |
|-------|-------|
| TR | [PIAPARTES-89](https://paqsystems.atlassian.net/browse/PIAPARTES-89) |
| Épica | [PIAPARTES-87](https://paqsystems.atlassian.net/browse/PIAPARTES-87) |
| Fecha D1 | 28/11/2026 |
| Parte SDD | D1 |
