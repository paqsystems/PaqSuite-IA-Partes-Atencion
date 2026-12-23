# SPEC-UI-PROF — Oleada O1 (Partes): runtime apariencia MONO

## Metadatos

| Campo | Valor |
|-------|--------|
| **ID** | SPEC-UI-PROF-partes-oleada-01-runtime |
| **Título** | Runtime apariencia UI profesional (MONO) — pin SDK, sesión, shell, ABM empresas preview |
| **Épica / carpeta** | `100-SistemaPartes` / GEN-101 |
| **Estado** | **Finalizado** (Parte I — unificación 2026-12-16) |
| **SPEC base** | Framework [SPEC-001-ui-profesional-paqsuite](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/05-open-spec/updates/001-Generalidades/SPEC-001-ui-profesional-paqsuite.md) |
| **Maestro host** | [GEN-101-ui-profesional-partes-maestro.md](../../../02-producto/GEN-101-ui-profesional-partes-maestro.md) · oleada **O1** |
| **HU** | [HU-UI-PROF-partes-oleada-01](../../../03-historias-usuario/100-SistemaPartes/HU-UI-PROF-partes-oleada-01-runtime.md) |
| **TR** | [TR-UI-PROF-partes-oleada-01](../../../04-tareas/100-SistemaPartes/TR-UI-PROF-partes-oleada-01-runtime.md) |
| **Épica Framework Jira** | [PIAFRAME-166](https://paqsystems.atlassian.net/browse/PIAFRAME-166) |
| **Referencia piloto** | PedidosWeb TR-SPEC-101-071 + wiring `applyPedidosWebAppearance` / `SessionContextBuilder` / `syncPsShellBridgeTokens` |

**Plantilla regla 19:**  
Oleada O1 Partes: adoptar **GEN-19** (`applyPsAppearance`), **GEN-06** (preview tema ABM empresas), **GEN-04** (auth CSS/SDK), **GEN-02** (ritual bump / `registerGridI18nResources` sin regresión). No reimplementar motor de temas en el host. SoT: Framework SPEC-001 + adopción UI. Host: pin, wrapper `applyPartesAppearance`, sesión tema `pq_empresa`, shell bridge, limpieza CSS, doc operativa.

---

## 1. Problema

Partes importa `paq.css` / `shell.css` / `auth.css` pero el **runtime** sigue en `devExtremeThemeSwitcher` (`applyShellTokens`, reload por grupo DX, `data-theme` legacy). La sesión auth **no** entrega tema canónico `paqsuite.*` desde `pq_empresa` de forma fiable; el shell **no** sincroniza puente `--ps-*` post-tema. Eso produce desalineación shell vs grilla (síntoma documentado en piloto PW) y bloquea el resto de oleadas GEN-101.

---

## 2. Objetivo oleada O1

Alinear Partes MONO al **mismo camino feliz** que PedidosWeb oleada 071: una función host `applyPartesAppearance` → SDK `applyPsAppearance`; tema de sesión desde empresa; `ThemeProvider` conserva claves `paqsuite.*`; shell con `syncPsShellBridgeTokens`; preview ABM empresas sin reload de página; pin SDK oleada; documentación operativa host.

---

## 3. Alcance

### 3.1 Incluido

| # | Tema |
|---|------|
| A | Pin `@paqsuite/react-core` / `paqsuite/laravel-core` ≥ **2.4.30-beta.51** (o lab equivalente documentado); locks Cloudsmith con `CLOUDSMITH_READ_TOKEN` |
| B | Reemplazar uso productivo de `applyDevExtremeTheme` / `applyShellTokens` por `applyPsAppearance` vía `applyPartesAppearance` + `resolveSessionThemeKey` (patrón PW) |
| C | Backend MONO: tema visible en login y `me` desde **empresa** (`pq_empresa` vía SP/resolver); `theme` en ítems `empresas[]` como `paqsuite.*` para FE |
| D | `ThemeProvider` + bootstrap `main.tsx` aplican tema sesión sin normalizar `paqsuite.*` a stock DX antes de `applyPsAppearance` |
| E | Shell autenticado: `syncPsShellBridgeTokens` cuando cambia tema de sesión |
| F | `EmpresasAdminPage` host: callbacks `onPreviewTheme` / `onRestoreCommittedTheme` / `onEmpresaSaved` con `applyPartesAppearance`; **`reloadOnGroupChange: false`** |
| G | Limpieza CSS host: inventario grep (`hex`, `.dx-datagrid-rowsview`, `shellAppearanceBridge`, `applyShellTokens` en host); retirar conflictivos |
| H | Doc `docs/06-operacion/adopcion-ui-profesional-partes.md` |
| I | Smoke F1 subset: 3 apariencias, login, ABM preview, 1 grilla, footer regla **46** |
| J | Selector empresas post-login (presentación) | **GEN-05** — diferido a oleada **O1′** | [SPEC-update O1′](../updates/100-SistemaPartes/SPEC-UI-PROF-partes-oleada-01-selector-empresas-update.md) · humo **4.5** |

### 3.2 Fuera de alcance (oleadas posteriores)

| Tema | Oleada |
|------|--------|
| Iconos menú `icon_name`, §5.A6 | **O2** |
| Encabezado §4.3 carga diaria / proceso masivo | **O4** |
| Filtros §4.4 | **O4** |
| Captura IA `PsCaptureDrawerShell` | **O5** |
| Admin usuarios/roles/permisos presentación completa | **O7** |
| Paridad 8 paletas × 3 densidades E2E (opcional PW) | **O10** |
| Mobile `build:mobile` dedicado | **O9** |
| Copiar `pedidosWebShellMenuFix.css` | **Prohibido** (regla 47) |

---

## 4. Reglas

| ID | Regla |
|----|--------|
| R-O1-01 | El host **no** setea `themes.current` ni `data-ps-*` fuera de SDK/`applyPsAppearance` y callbacks documentados |
| R-O1-02 | Persistencia API/BD tema empresa: alineación a whitelist **24× `paqsuite.*`** (IAT-79 / GEN-06); lectura sesión expone `paqsuite.*` al FE |
| R-O1-03 | Sin `reloadOnGroupChange: true` en preview ABM empresas |
| R-O1-04 | Footer shell: `empresa` = código tenant; `cliente` = nombre instalación (regla **46**) |
| R-O1-05 | Bump SDK: diff `create-app` misma oleada; `registerGridI18nResources` + `syncDevExtremeLocale` sin regresión (regla **43**) |

---

## 5. Criterios verificables (SPEC)

- [ ] **CA-O1-01:** Tras login, `document.documentElement` tiene `data-ps-theme` coherente con tema `pq_empresa` (≥3 paletas: 2 claras + 1 oscura).
- [ ] **CA-O1-02:** ABM empresas: Aplicar preview **no** recarga la SPA; Cancelar restaura tema comprometido.
- [ ] **CA-O1-03:** Al menos un proceso con grilla (`ProcessDataGrid`) sin reglas host en `.dx-datagrid-rowsview` que fijen `background`.
- [ ] **CA-O1-04:** Footer muestra tenant e instalación **distintos** cuando el backend provee `installationName` / nombre empresa.
- [ ] **CA-O1-05:** Grep acotado `frontend/src`: sin nuevos hex en CSS de proceso (SPEC CA-05); lista excepciones en TR si aplica.
- [ ] **CA-O1-06:** Doc adopción Partes publicada y enlazada desde maestro.

---

## 6. Dependencias

| Dependencia | Notas |
|-------------|--------|
| **O0** | Pin **beta.51** en Cloudsmith para CI; lab local con `PAQ_REPO_LAB` si O0 incompleto en locks |
| **CLOUDSMITH_READ_TOKEN** | Regenerar locks (regla 45) |
| **GEN-35** | Sin `file:` en git en PR a `develop` |

---

## 7. SDD

| Parte | Artefacto |
|-------|-----------|
| L | SPEC base (unificado Parte I 2026-12-16) |
| B | HU base |
| C | TR base |
| C1 | [TR-...-C1-tr-ambiguity-review.md](../../../04-tareas/updates/100-SistemaPartes/TR-UI-PROF-partes-oleada-01-runtime-update-C1-tr-ambiguity-review.md) |
| D1 | [D1-TR-...](../../../04-tareas/updates/100-SistemaPartes/d1/D1-TR-UI-PROF-partes-oleada-01-runtime-update.md) |
| D–F1 | Solo tras autorización implementación post-D1 |