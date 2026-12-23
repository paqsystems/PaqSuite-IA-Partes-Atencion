# GEN-101 — UI profesional Partes-Atención (maestro de oleadas)

Índice operativo de adopción UI profesional en **PaqSuite-IA-Partes-Atencion** (MONO). No sustituye el SoT de producto Framework.

| Documento | Rol |
|-----------|-----|
| Framework [SPEC-001-ui-profesional-paqsuite](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/05-open-spec/updates/001-Generalidades/SPEC-001-ui-profesional-paqsuite.md) | Alcance transversal épica |
| Framework [adopcion-ui-profesional.md](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/06-operacion/adopcion-ui-profesional.md) | Orden CSS, runtime, paletas, menú |
| Framework [GEN-101-definiciones-tecnicas.md](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/02-producto/ui-professional/GEN-101-definiciones-tecnicas.md) | Contratos técnicos post-humo |
| [GEN-101-ui-profesional-partes-verificacion.md](./GEN-101-ui-profesional-partes-verificacion.md) | Humo visual por ruta host |
| [README-GEN-101-ui-profesional-oleadas.md](../04-tareas/updates/100-SistemaPartes/README-GEN-101-ui-profesional-oleadas.md) | Índice tripletas SDD |
| Piloto PW [TR-SPEC-101-071](https://github.com/paqsystems/PaqSuite-IA-PedidosWeb/blob/develop/docs/04-tareas/updates/101-PedidosWeb/TR-SPEC-101-071-ui-profesional-adopcion-sdk.md) | Plantilla operativa O1 |
| Épica Framework Jira | [PIAFRAME-166](https://paqsystems.atlassian.net/browse/PIAFRAME-166) |

**Reglas BASE:** 47 (CSS sin fork), 44 (superficie grilla), 43 (i18n grilla / bump), 42 (menú), 46 (footer), GEN-19 ficha en `44-host-framework-gen-cableado-componentes`.

**Cola única:** ejecutar **una oleada activa** con ciclo SDD updates (SPEC-update → HU → TR → C1 → D1 → D → E → F1 → N). No saltar de On a On+1 sin F1 o «Pendiente de Revisión» documentado de la oleada anterior.

---

## Estado técnico conocido (línea base, dic-2026)

| Ítem | Estado verificado en repo |
|------|---------------------------|
| Pin `@paqsuite/react-core` | **`2.4.30-beta.54`** (`frontend/package.json`; O1′ selector SDK-3) |
| Pin `paqsuite/laravel-core` | **`1.3.18-beta.49`** (`backend/composer.json`) |
| Bootstrap CSS | `main.tsx` importa `paq.css`, `shell.css`, `auth.css` |
| Runtime tema | `applyPartesAppearance` → `applyPsAppearance`; shim `applyDevExtremeTheme` legacy |
| `syncPsShellBridgeTokens` | `ShellPage` tras cambio de tema |
| Tema login/me | `SessionAuthPayloadAugmenter` + `EmpresaShellThemeResolver`; `SpUserEmpresasResolver` expone `theme` |
| `EmpresasAdminPage` | `applyPartesAppearance`; preview/restore sin reload |
| Footer regla **46** | `empresa` = tenant; `cliente` = `installationName` |

---

## Oleada O0 (transversal — Framework / ops)

| Campo | Valor |
|-------|--------|
| **Nombre** | Publicación SDK oleada GEN-101 |
| **Alcance** | Publicar `@paqsuite/react-core` ≥ **2.4.30-beta.51** y `paqsuite/laravel-core` acorde en Cloudsmith; actualizar `VERSION` Framework; comunicar pin a hosts |
| **GEN / ítems** | GEN-35, prereq GEN-101 |
| **Dependencias** | Release Framework |
| **Estado** | **Partes bumped** — pin host **beta.52** / laravel **beta.49** (dic-2026 D O1); Framework `VERSION` objetivo beta.51 |
| **SDD host** | N/A (ops). En maestro: documentar bloqueo aquí |

**D1/D local en Partes:** permitido con `PAQ_REPO_LAB=1` y path al monorepo Framework **sin commitear** `file:` en lock (regla TANGO/Partes deploy mode).

---

## Oleadas O1–O10 (host Partes)

| Oleada | Nombre | Alcance resumido | GEN-xx / ítems GEN-101 | Dependencias | Estado | Enlaces SDD |
|--------|--------|------------------|------------------------|--------------|--------|-------------|
| **O1** | Runtime apariencia MONO | Pin; `applyPartesAppearance` → `applyPsAppearance`; `resolveSessionThemeKey`; BE tema desde `pq_empresa` en login/me/empresas; `syncPsShellBridgeTokens`; callbacks GEN-06 sin reload; grep CSS; `adopcion-ui-profesional-partes.md` | GEN-19, GEN-01, GEN-02, GEN-06 (preview), footer **46**; verif. **1–4**, **5** parcial, **9.1–9.2**, **1 grilla** (alcance D original; **no** incluía **4.5**) | O0 (pin publicado o lab) | **Finalizado** (Parte I 2026-12-16; F1 auth parcial) | [SPEC](../05-open-spec/100-SistemaPartes/SPEC-UI-PROF-partes-oleada-01-runtime.md) · [HU](../03-historias-usuario/100-SistemaPartes/HU-UI-PROF-partes-oleada-01-runtime.md) · [TR](../04-tareas/100-SistemaPartes/TR-UI-PROF-partes-oleada-01-runtime.md) · [F1](../04-tareas/100-SistemaPartes/D-VERIFICACION-TR-UI-PROF-partes-oleada-01-runtime-F1.md) |
| **O1′** | Selector empresas post-login (UI profesional) | Adoptar `EmpresaSelectorPage` del pin **SDK-3**; humo `/select-empresa` (GEN-101 **4.5**); sin fork host | **GEN-05**; verif. **4.5** | O1 cerrado + SDK-3 Framework publicado | **Pendiente de Revisión** (D 2026-12-21; F1 humo 4.5) | [SPEC-update](../05-open-spec/updates/100-SistemaPartes/SPEC-UI-PROF-partes-oleada-01-selector-empresas-update.md) · [HU](../03-historias-usuario/updates/100-SistemaPartes/HU-UI-PROF-partes-oleada-01-selector-empresas-update.md) · [TR](../04-tareas/updates/100-SistemaPartes/TR-UI-PROF-partes-oleada-01-selector-empresas-update.md) · Jira [PIAPARTES-104](https://paqsystems.atlassian.net/browse/PIAPARTES-104) |
| **O2** | Menú e i18n transversal | Regla 42 completa; `icon_name` seeds; 5.A6; ritual 43 `registerGridI18nResources` | GEN-07, GEN-02; verif. **5** §5A–5C | O1 | **Finalizado** (Parte I 2026-12-16; humo shell residual) | [SPEC](../05-open-spec/100-SistemaPartes/SPEC-UI-PROF-partes-oleada-02-menu-i18n.md) · [TR](../04-tareas/100-SistemaPartes/TR-UI-PROF-partes-oleada-02-menu-i18n.md) · [F](../04-tareas/100-SistemaPartes/F-TR-UI-PROF-partes-oleada-02-menu-i18n.md) |
| **O3** | Grillas y maestros | `ProcessDataGrid`; `dataType boolean`; consultas Partes; sin overrides `.dx-datagrid-rowsview` | GEN-11; verif. **6** | O1 | **D** (2026-12-16) — F1 pendiente | [SPEC](../05-open-spec/updates/100-SistemaPartes/SPEC-UI-PROF-partes-oleada-03-grillas-maestros-update.md) · [HU](../03-historias-usuario/updates/100-SistemaPartes/HU-UI-PROF-partes-oleada-03-grillas-maestros-update.md) · [TR](../04-tareas/updates/100-SistemaPartes/TR-UI-PROF-partes-oleada-03-grillas-maestros-update.md) · [D1](../04-tareas/updates/100-SistemaPartes/TR-UI-PROF-partes-oleada-03-grillas-maestros-update-D1-plan.md) |
| **O4** | Filtros zona 2 (§4.4) + cabecera §4.3 donde falte | SDK **`ProcessFiltersBar`** + **`useProcessGridFilters`** (`@paqsuite/react-core` ≥ **2.4.30-beta.52**); oleada única: carga diaria, proceso masivo (`ProcessBulkPanel`), informes con criterios; ref. visual Framework `Partes-Atencion-Filtros-Grillas.docx` · [SPEC-update filtros SDK](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/05-open-spec/updates/001-Generalidades/SPEC-001-ui-profesional-update-filtros-proceso-sdk.md) | verif. **17**, **18** | O2, O3 | Pendiente | TR host O4 (tras pin SDK) |
| **O5** | Captura inteligente | `PsCaptureDrawerShell` / SDK-4; CSS IA sin fork | verif. **13**; Framework TR host-partes absorbido por triplete | O4 | Pendiente | — |
| **O6** | Modales dominio | `pqProcessMessagePopup`; regla 36 ABM Partes | diálogos GEN-101 técnico | O3–O5 | Pendiente | — |
| **O7** | Admin seguridad restante | Usuarios, roles, permisos (presentación SDK + §4.3) | GEN-06; verif. **9.3–9.9** | O2 | Pendiente | — |
| **O8** | Emisiones / diseñador | Solo si menú monta GEN-15 alineado §16 | verif. **16** | O3 | Pendiente | — |
| **O9** | Mobile | `build:mobile`; tipografía kardex; policy 80 | GEN-22 | O1 | Pendiente | — |
| **O10** | Cierre verificación | Completar tabla verificación; humo 8 paletas opcional; checklist ops | Fase 6 SPEC parcial | O1–O9 | Pendiente | — |

---

## Jira (PIAPARTES)

- Abrir **Story/Task** al iniciar **D** de cada oleada; enlazar Epic **PIAFRAME-166**.
- O1: clave a grabar en TR tras alta manual (campo `Jira:`).

---

## Fuera del maestro (explícito)

- No copiar `pedidosWebShellMenuFix.css` ni `paqsuite-framework.css` (regla 47).
- Plan cableado SDK sin fork GEN: [plan-partes-adopcion-sdk-sin-fork-gen.md](../01-arquitectura/plan-partes-adopcion-sdk-sin-fork-gen.md) — complementa, no reemplaza TR UI profesional.

---

## Mantenimiento

Al cerrar F1 de una oleada: actualizar columna **Estado** y enlaces; marcar filas en [verificación](./GEN-101-ui-profesional-partes-verificacion.md).