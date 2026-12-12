# Verificación F1 — CC PQ #20 — UI profesional (loading + booleanos)

| Campo | Valor |
|-------|-------|
| Origen | [CC #20](../../../00-ControlCalidad/00-ControlCalidad-PQ.md#control-de-calidad-20) |
| Parte E | [E-CC-PQ-20-2026-12-12](./E-CC-PQ-20-2026-12-12.md) |
| SDK | `@paqsuite/react-core` **2.4.30-beta.37** (Cloudsmith) |
| Veredicto F1/F | **Aprobado** — 12/12/2026 |

## Criterios de aceptación

| CA | Resultado | Evidencia |
|----|-----------|-----------|
| **CA-PQ-20-01** | **OK** | E2E: cero `.dx-loadpanel-wrapper` visible tras `waitForDxReady` en Asistentes |
| **CA-PQ-20-02** | **OK** | E2E: dos `.ps-bool-tag` en fila con `supervisor`+`activo`; sin checkbox DX en fila |
| **CA-PQ-20-03** | **OK** | E2E Clientes: un `.ps-bool-tag` para `activo: true` |
| **CA-PQ-20-04** | **OK** | Pin en `package.json` + `ritual-bump-sdk.md`; sin `cellTemplate` host |

## Cambios host

- Bump `@paqsuite/react-core` 2.4.30-beta.21 → **2.4.30-beta.37**
- E2E `partes-cc-pq-20-ui-profesional-maestros.spec.ts` (+ caso navegación Asistentes → Clientes)
- SDD: SPEC/HU/TR-update CC #20
- **Segunda pasada (12/12/2026, humo real aún con overlays):** mitigaciones en host sin fork de grilla SDK:
  - `PartesProcessDataGrid` + `PartesLoadingOverlay` (desmonta LoadPanel al ocultar; `loading={false}` al SDK)
  - `useRemoteGridLoading` en grillas remotas (contador in-flight + no bloquear tras primera carga OK)
  - `pruneOrphanDxLoadPanels` al cambiar ruta (`ShellPage`) y al ocultar overlay
  - Patch local en lab: `node_modules/@paqsuite/react-core` `LoadingOverlay` (misma regla desmontaje) hasta publicar Framework **≥ beta.40**

## Causa raíz (resumen)

Combinación de: (1) `LoadingOverlay` del SDK que mantenía `LoadPanel` montado con `visible=false` (wrappers DX huérfanos en `document`); (2) `LoadPanel` nativo del DataGrid remoto en paralelo; (3) `loading` del host que apagaba el overlay antes de terminar otra petición del CustomStore. El pin **beta.37** cubre booleanos en `ProcessDataGrid`; el overlay requiere SDK posterior **o** el wrapper host anterior.

## Pendientes

- Publicar en Cloudsmith `@paqsuite/react-core` con fix `LoadingOverlay` (Framework lab **beta.40+**) y quitar patch `node_modules` / depender solo del SDK en CI.
- Smoke manual en lab `PAQ_REPO_LAB=1` (CTRL+F5 Asistentes + otra grilla + navegación menú).
- Deploy: sin migrate/seed; Vercel requiere lock + `CLOUDSMITH_READ_TOKEN`.