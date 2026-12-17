# Revisión de ambigüedad — SPEC-UI-PROF-partes-oleada-03 (grillas y maestros)

**SPEC:** [SPEC-UI-PROF-partes-oleada-03-grillas-maestros-update.md](./SPEC-UI-PROF-partes-oleada-03-grillas-maestros-update.md)  
**Fecha:** 2026-12-16 · Parte **A1**

## Resultado general

- **Estado: Apto con observaciones**

## Ambigüedades críticas

- Ninguna que impida derivar HU/TR: el inventario §3.1 y los CA son suficientemente acotados.

## Ambigüedades menores

| # | Tema | Nota |
|---|------|------|
| M1 | Valores no bool en API maestros | Si BE devuelve `0/1`, TR-D-02 asume bool/JSON; cerrar en D1 si hace falta `calculateCellValue`. |
| M2 | Alcance `partesUsuariosAdminPage` | SPEC dice SHOULD; HU A1-M1 limita a columnas/cableado — coherente. |
| M3 | E2E obligatorio vs opcional | TR marca E2E opcional; CA-06 solo exige subset unitario — aceptable MVP. |

## Supuestos detectados

- Pin `2.4.30-beta.52` ya incluye booleanos en `ProcessDataGrid`.
- Rutas `/archivos/partes/asistentes` y consulta detallada existen en router actual.
- O4 no requiere ProcessPageHead nuevo para considerar punto 6 «Visto» en O3.

## Preguntas para decisión humana

- Ninguna bloqueante para **B/C**; confirmar en **D1** si `Proyectos` u otros maestros futuros entran en inventario (hoy solo páginas listadas en `PartesMaestrosPages` + `ClienteTiposTareaPage`).

## Recomendaciones de ajuste del SPEC

- Ninguna obligatoria; opcional: enlazar ruta exacta router en TR-D-01 al fijar D1.

## Veredicto HU

**Listo para HU/TR** con observaciones M1–M3 documentadas en TR.