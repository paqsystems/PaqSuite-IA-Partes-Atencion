# SPEC-002-update — CC PQ #21 — Cableado shell UI profesional (SDK)

## Metadatos

| Campo | Valor |
|-------|-------|
| ID | SPEC-002-update-cc-pq-21-2026-12-12-shell-ui-profesional-sdk |
| Título | Host Partes — topbar, menú, footer y chip empresa vía `ShellLayout` + GEN-07 |
| Estado | **Especificado** (12/12/2026) |
| Origen | [CC #21](../../../00-ControlCalidad/00-ControlCalidad-PQ.md#control-de-calidad-21) · 12/12/2026 |
| GEN | GEN-01 · GEN-07 · GEN-08 · GEN-19 · reglas **42**, **46**, **47** |
| Pin | `@paqsuite/react-core` **2.4.30-beta.37** (oleada CC #20) |
| HU relacionada | [HU-002-update-cc-pq-21](../../../03-historias-usuario/updates/100-SistemaPartes/HU-002-update-cc-pq-21-2026-12-12-shell-ui-profesional-sdk.md) |
| TR relacionada | [TR-002-update-cc-pq-21](../../../04-tareas/updates/100-SistemaPartes/TR-002-update-cc-pq-21-2026-12-12-shell-ui-profesional-sdk.md) |

## 1. Objetivo

Tras CC #20 (grilla), el **chrome autenticado** de Partes debe usar exclusivamente el SDK: `ShellLayout`, `MenuSidebar`, `ShellEmpresaChip`, footer contrato **46**, sin CSS «fix» de menú en el host.

## 2. Alcance host

- `ShellPage`: `empresaSlot` con chip **tenant · nombre visible**; footer `empresa` = código tenant, `cliente` = nombre empresa activa.
- `PartesMenuSidebar`: `storageAppId="partes"`, `activeRouteName`, `userId`, labels vía `menuSidebarLabelsFromT`.
- Bootstrap: `paq.css` → `auth.css` → `shell.css`; `applyPartesAppearance` post-login.
- Tests: `gen21ShellHostWiring.test.ts`, E2E `partes-cc-pq-21-shell-ui-profesional.spec.ts`.

## 3. Criterios de aceptación

| ID | Criterio |
|----|----------|
| CA-PQ-21-01 | Paleta coherente header/sidebar/footer en ≥2 apariencias `paqsuite.*` (humo manual). |
| CA-PQ-21-02 | Menú: hover/selección + i18n ES→EN/FR (humo manual). |
| CA-PQ-21-03 | Footer y chip: tenant ≠ nombre visible. |
| CA-PQ-21-04 | Toggle hamburger colapsa sidebar desktop (E2E). |
| CA-PQ-21-05 | Preview tema ABM empresas sin reload (humo manual). |
| CA-PQ-21-06 | Sin LoadPanel residual en shell tras carga (E2E + CC #20). |
| CA-PQ-21-07 | DOM `ps-app` / `shellLayout`; sin `*ShellMenuFix*` en host (E2E + revisión). |
| CA-PQ-21-08 | Tests wiring FE. |

## 4. Fuera de alcance

- Cambios en Framework salvo bug demostrado en `shell.css` / `MenuSidebar`.
- Mobile Flutter; superficie grilla (CC #20).