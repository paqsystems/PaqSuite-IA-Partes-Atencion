# HU-002-update — CC PQ #21 — Shell UI profesional Partes

## Metadatos

| Campo | Valor |
|-------|-------|
| Estado | **Finalizado** (F1/F 23/12/2026) |
| Origen | CC #21 · 12/12/2026 |
| SPEC | [SPEC-002-update-cc-pq-21](../../../05-open-spec/updates/100-SistemaPartes/SPEC-002-update-cc-pq-21-2026-12-12-shell-ui-profesional-sdk.md) |
| TR | [TR-002-update-cc-pq-21](../../../04-tareas/updates/100-SistemaPartes/TR-002-update-cc-pq-21-2026-12-12-shell-ui-profesional-sdk.md) |

## Historia

Como usuario autenticado en Partes, quiero que el panel superior, el menú lateral y el pie de página sigan la **UI profesional PaqSuite** del SDK, con empresa y tenant distinguibles y menú que resalta la ruta actual, para orientarme y confiar en la misma experiencia que el resto de productos del ecosistema.

## Criterios de aceptación

- [x] **CA-PQ-21-03** — Footer: código tenant en `shellFooterEmpresa`; nombre en `shellFooterCliente`.
- [x] **CA-PQ-21-04** — Colapso sidebar desktop vía toggle SDK.
- [x] **CA-PQ-21-07** — Raíz `shellLayout` con clase `ps-app`.
- [x] **CA-PQ-21-08** — Tests unitarios wiring host.
- [ ] **CA-PQ-21-01** — Dos apariencias `paqsuite.*` (humo manual PQ).
- [ ] **CA-PQ-21-02** — Menú hover/selección + cambio idioma (humo manual PQ).
- [ ] **CA-PQ-21-05** — Preview tema en ABM empresas sin reload (humo manual PQ).
- [ ] **CA-PQ-21-06** — E2E sin overlay residual (automático; revalidar en lab).