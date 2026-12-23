# GEN-101 UI profesional — índice oleadas Partes (SDD)

Cola operativa de adopción UI profesional en **PaqSuite-IA-Partes-Atencion**. SoT oleadas: [GEN-101-ui-profesional-partes-maestro.md](../../../02-producto/GEN-101-ui-profesional-partes-maestro.md). Humo: [GEN-101-ui-profesional-partes-verificacion.md](../../../02-producto/GEN-101-ui-profesional-partes-verificacion.md).

**Orden:** O0 (ops SDK) → O1 → O2 → **O3 (activa)** → … → O10. Oleadas **O1** y **O2** unificadas en ruta base (Parte I — 2026-12-16). Cola actual: SPEC-update → HU → TR → **C1** → **D1** → D → E → F1 → F → I.

| Oleada | Nombre | Triplete SDD (base) | Artefactos en `updates/` | Cierre |
|--------|--------|---------------------|--------------------------|--------|
| O0 | Publicación SDK ≥ beta.51 | — (Framework ops) | — | Pin Cloudsmith + locks |
| **O1** | Runtime apariencia MONO | [SPEC](../../05-open-spec/100-SistemaPartes/SPEC-UI-PROF-partes-oleada-01-runtime.md) · [HU](../../../03-historias-usuario/100-SistemaPartes/HU-UI-PROF-partes-oleada-01-runtime.md) · [TR](../100-SistemaPartes/TR-UI-PROF-partes-oleada-01-runtime.md) | [C1](./TR-UI-PROF-partes-oleada-01-runtime-update-C1-tr-ambiguity-review.md) · [D1](./d1/D1-TR-UI-PROF-partes-oleada-01-runtime-update.md) | [F1](../100-SistemaPartes/D-VERIFICACION-TR-UI-PROF-partes-oleada-01-runtime-F1.md) · **Finalizado** |
| **O1′** | Selector post-login (GEN-101 **4.5**) | [SPEC-update](../../../05-open-spec/updates/100-SistemaPartes/SPEC-UI-PROF-partes-oleada-01-selector-empresas-update.md) · [HU](../../../03-historias-usuario/updates/100-SistemaPartes/HU-UI-PROF-partes-oleada-01-selector-empresas-update.md) · [TR](./TR-UI-PROF-partes-oleada-01-selector-empresas-update.md) · [D1](./TR-UI-PROF-partes-oleada-01-selector-empresas-update-D1-plan.md) · Jira [PIAPARTES-104](https://paqsystems.atlassian.net/browse/PIAPARTES-104) | *E/F1* | **Pendiente de Revisión** (D 2026-12-21) |
| **O2** | Menú e i18n | [SPEC](../../05-open-spec/100-SistemaPartes/SPEC-UI-PROF-partes-oleada-02-menu-i18n.md) · [HU](../../../03-historias-usuario/100-SistemaPartes/HU-UI-PROF-partes-oleada-02-menu-i18n.md) · [TR](../100-SistemaPartes/TR-UI-PROF-partes-oleada-02-menu-i18n.md) | [A1 SPEC](../../05-open-spec/updates/100-SistemaPartes/SPEC-UI-PROF-partes-oleada-02-menu-i18n-update-A1-spec-ambiguity-review.md) · [C1](./TR-UI-PROF-partes-oleada-02-menu-i18n-update-C1-tr-ambiguity-review.md) · [D1](./TR-UI-PROF-partes-oleada-02-menu-i18n-update-D1-plan.md) | [F1](../100-SistemaPartes/D-VERIFICACION-TR-UI-PROF-partes-oleada-02-menu-i18n-F1.md) · [F](../100-SistemaPartes/F-TR-UI-PROF-partes-oleada-02-menu-i18n.md) · **Finalizado** |
| **O3** | Grillas y maestros | [SPEC](../../05-open-spec/updates/100-SistemaPartes/SPEC-UI-PROF-partes-oleada-03-grillas-maestros-update.md) · [HU](../../../03-historias-usuario/updates/100-SistemaPartes/HU-UI-PROF-partes-oleada-03-grillas-maestros-update.md) · [TR](./TR-UI-PROF-partes-oleada-03-grillas-maestros-update.md) | [A1 SPEC](../../05-open-spec/updates/100-SistemaPartes/SPEC-UI-PROF-partes-oleada-03-grillas-maestros-update-A1-spec-ambiguity-review.md) · [C1](./TR-UI-PROF-partes-oleada-03-grillas-maestros-update-C1-tr-ambiguity-review.md) · [D1](./TR-UI-PROF-partes-oleada-03-grillas-maestros-update-D1-plan.md) | [F1](./D-VERIFICACION-TR-UI-PROF-partes-oleada-03-grillas-maestros-update-F1.md) | D+E+F1 · **Pendiente de Revisión** |
| O4 | Carga diaria cabecera/filtros | *Pendiente* | — | — |
| O5 | Captura inteligente | *Pendiente* | — | — |
| O6 | Modales dominio | *Pendiente* | — | — |
| O7 | Admin seguridad restante | *Pendiente* | — | — |
| O8 | Emisiones / diseñador | *Pendiente* | — | — |
| O9 | Mobile | *Pendiente* | — | — |
| O10 | Cierre verificación | *Pendiente* | — | — |

**Épica Framework:** [PIAFRAME-166](https://paqsystems.atlassian.net/browse/PIAFRAME-166). **Jira producto O2:** [PIAPARTES-93](https://paqsystems.atlassian.net/browse/PIAPARTES-93) · [PIAPARTES-94](https://paqsystems.atlassian.net/browse/PIAPARTES-94) · [PIAPARTES-95](https://paqsystems.atlassian.net/browse/PIAPARTES-95).