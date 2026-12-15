# Revisión de ambigüedad — TR-UI-PROF-partes-oleada-01 (runtime MONO)

**TR:** [TR-UI-PROF-partes-oleada-01-runtime-update.md](./TR-UI-PROF-partes-oleada-01-runtime-update.md)  
**HU:** [HU-UI-PROF-partes-oleada-01](../../../03-historias-usuario/updates/100-SistemaPartes/HU-UI-PROF-partes-oleada-01-runtime-update.md)  
**SPEC:** [SPEC-UI-PROF-partes-oleada-01](../../../05-open-spec/updates/100-SistemaPartes/SPEC-UI-PROF-partes-oleada-01-runtime-update.md)  
**Fecha:** 2026-12-15 · Parte **C1**

## Resultado general

**Apto con observaciones** — Puede pasar a **D1/D** si en D se cierran las decisiones **C1-01** y **C1-02** (persistencia tema y footer). El resto son acotaciones menores ya reflejadas en D1.

**Veredicto:** **Puede pasar a D1/D: Sí** (con observaciones obligatorias en plan).

## Hallazgo técnico (repo actual)

| Hallazgo | Evidencia |
|----------|-----------|
| Runtime legacy | `devExtremeThemeSwitcher.ts` llama `applyShellTokens` |
| Sin bridge shell | No hay `syncPsShellBridgeTokens` en `ShellPage.tsx` |
| Sesión sin `theme` en empresas | `SpUserEmpresasResolver` solo devuelve `id`, `nombreEmpresa` |
| Footer invertido vs regla 46 | `footer.empresa` = nombre empresa; `footer.cliente` = `resolvePlatformCliente()` (tenant) |
| Pin | `2.4.30-beta.21` vs objetivo `beta.51` (O0) |

## Ambigüedades críticas

| ID | Tema | Riesgo |
|----|------|--------|
| **C1-01** | **Persistencia `pq_empresa.theme` stock vs `paqsuite.*`** | TR menciona IAT-79; hoy `EmpresaThemeCatalog::normalizeForPersistence` guarda stock DX. Un dev solo cambia FE; otro migra BD + PHP. Humo ABM puede pasar con GET `paqsuite.*` pero login leer stock mal mapeado. |
| **C1-02** | **Contrato footer `ShellLayout`** | HU CA-06 exige tenant ≠ nombre instalación. Hoy wiring intercambia semántica. Falta fuente BE `installationName` en Partes (login/me) — TR T6 no nombra endpoint/field existente. |

## Ambigüedades menores

| ID | Tema | Nota |
|----|------|------|
| C1-M1 | Campo top-level `theme` en login | MONO puede inferir solo `empresas[0].theme`; TR marca «opcional». D1: preferir top-level + empresas para paridad PW/ThemeProvider. |
| C1-M2 | Grilla F1 | TR default consulta detallada; maestros válidos. Cerrar una ruta en D1 smoke. |
| C1-M3 | Qué queda de `devExtremeThemeSwitcher.ts` | TR: deprecar camino productivo; bootstrap `<link dx-theme>` puede requerir shim hasta eliminar `EMPRESA_THEME_CSS_URLS`. D1 lista archivos. |
| C1-M4 | `index.css` hex fallback | Muchos hex son fallback de `var(--pq-*)`; CA grep debe excluir fallbacks en `var()` o listar en TR excepciones. |
| C1-M5 | `registerEmpresasAdminI18nResources` | TR asume bootstrap; verificar `i18n.ts` en D — no bloqueante C1 si ya registrado. |

## Contradicciones TR ↔ HU ↔ SPEC

Ninguna bloqueante. `mono-abm-empresas-gen06.md` aún describe `reloadOnGroupChange: true` — **obsoleto** respecto a esta oleada; D debe actualizar ese doc o añadir nota «supersedido por O1».

## Supuestos detectados

- `UserEmpresasQueryRepository` ya devuelve `theme` en fila SQL y solo se strippea en mapper PHP.
- `applyPsAppearance` del pin beta.51 cubre 8 paletas × densidades sin fork host.
- Lab `PAQ_REPO_LAB=1` aceptable si O0 no publicado al iniciar D.

## Preguntas para decisión humana

1. **C1-01:** En O1, ¿migración persistencia a solo `paqsuite.*` en BD (IAT-79 completo) o fase 1 lectura `toUiTheme` + PUT canónico sin migración masiva datos? — **Recomendación D1:** PUT/GET admin + sesión en `paqsuite.*`; script SQL idempotente stock→`paqsuite.*` solo si hay filas legacy en lab.
2. **C1-02:** ¿Nombre instalación para footer desde `InstalacionRecord` middleware / health / nuevo campo login? — **Recomendación D1:** reutilizar payload GEN tenancy Partes si existe; si no, campo `installationName` en login/me alineado PW.

## Checklist 10 ejes (resumen)

| Eje | Resultado |
|-----|-----------|
| 1 Alcance | OK — acotado O1 maestro |
| 2 API | **Obs** — contrato `theme` login/me a precisar |
| 3 Seguridad | OK — sin cambio permisos |
| 4 Datos | **Obs** — C1-01 persistencia |
| 5 UI / flujo | OK — preview sin reload explícito |
| 6 Tests | OK — estrategia §8 TR |
| 7 Coherencia | **Obs** — doc mono ABM empresas |
| 8 Dependencias | OK — O0 documentado |
| 9 Mobile | OK — fuera O1 |
| 10 Docs | OK — adopción Partes entregable |

## Recomendaciones

1. En D1, tabla «Decisiones cerradas» para C1-01 y C1-02.
2. Añadir tarea explícita FE footer + BE `installationName` en T6.
3. Feature test login assert `empresas[0].theme` matches `paqsuite.*`.