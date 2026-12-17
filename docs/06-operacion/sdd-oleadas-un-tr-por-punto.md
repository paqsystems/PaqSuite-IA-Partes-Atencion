# SDD — oleadas: un punto, una TR

Norma operativa (humano + agente). Contrato en Cursor: `.cursor/rules/base/00-arquitectura/20-sdd-oleadas-un-punto-un-tr.mdc`. Dispatcher: `01-prompts-programados-dispatcher.md` (subsección *Oleadas y granularidad de TR*).

## 1. Oleada (implementación)

- Solo **una TR** en Parte **D** a la vez hasta **F/F1**.
- Al terminar cada TR: el agente pregunta **«¿Sigo con la siguiente TR?»** e indica ruta y título.
- Para encadenar sin pausas: en el mismo mensaje autorizá la cola, por ejemplo:

```text
Implementá en este orden (Parte D autorizada TR por TR):
1. docs/04-tareas/.../TR-...-oleada-02-menu-iconos.md
2. docs/04-tareas/.../TR-...-oleada-02-menu-descripciones.md
Entre cada una: E + F1. No empieces la 2 si la 1 no pasa regresión.
```

## 2. SPEC con varios puntos → varias TR (Parte C)

| Hacer | No hacer |
|-------|----------|
| TR por oleada O1, O2, … o por CA independiente | Una TR «oleada 02 completa» |
| Metadatos TR → un solo punto del SPEC | Un TR que liste menú + shell + SQL + i18n |

**C1:** TR multi-punto → **No apto** hasta dividir (salvo punto único monolítico en el SPEC).

## 3. Control de Calidad CC#

- **Un TR-update por ítem** del bloque (bullet/fila con entregable propio).
- La HU-update puede agrupar varios ítems (**Caso B** del dispatcher) si es la misma historia; igual hace falta **una TR por entregable técnico**.

## 4. Prompt corto para anclar en cualquier chat

```text
Regla 20: oleada = una TR activa; confirmación antes de la siguiente.
SPEC/CC: una TR por punto; no mezclar alcance.
TR activa (única): [ruta]
Prohibido tocar capas fuera de esa TR.
```

## 5. Ejemplo GEN-101 (lección)

En lugar de `TR-UI-PROF-partes-oleada-02-menu-i18n` única, dividir por ejemplo en:

- TR iconos / `icon_name` / mapas SDK  
- TR descripciones / SP menú / subtítulo cabecera  
- TR migas o i18n shell (si es punto aparte del SPEC)

Cada una con su regresión mínima antes de la siguiente.