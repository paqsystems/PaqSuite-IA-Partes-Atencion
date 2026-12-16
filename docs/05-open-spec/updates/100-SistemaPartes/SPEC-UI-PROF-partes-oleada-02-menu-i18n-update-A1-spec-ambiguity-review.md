# Revisión de ambigüedad — SPEC-UI-PROF-partes-oleada-02 (menú e i18n)

**SPEC:** [SPEC-UI-PROF-partes-oleada-02-menu-i18n.md](../../100-SistemaPartes/SPEC-UI-PROF-partes-oleada-02-menu-i18n.md)  
**Fecha:** 2026-12-16 · Parte **A1**  
**Jira:** [PIAPARTES-93](https://paqsystems.atlassian.net/browse/PIAPARTES-93)

## Resultado general

**Apto con observaciones** — Puede pasar a **Parte B (HU)** si en la HU/TR se cierran **A1-01** (alcance `description_key` / §4.3) y **A1-02** (criterio de cierre §5C host vs SDK). El resto son acotaciones para la TR.

**Veredicto:** **Puede pasar a HU: Sí**

## Hallazgos técnicos (repo / SDK)

| Hallazgo | Evidencia |
|----------|-----------|
| Migas 5.C1 no cableadas en Partes | `ShellPage` monta `ShellLayout` sin `navigationCrumb` (PW sí: `resolveShellHeaderCrumb` + `ShellHeaderCrumb` en `frontend/src/app/layout/ShellLayout.tsx`) |
| Comando validate menú | laravel-core: **`php artisan paqsuite:menu-i18n:validate`** (`ValidateMenuI18nCommand`) — no `paqsuite:menu:validate-i18n` |
| Helper SDK migas | `useShellHeaderCrumb` / `resolveShellHeaderCrumb` + `MenuAuthProvider` (Partes ya envuelve shell) |
| i18n grilla O1 | `registerGridI18nResources(i18n, 'common')` ya en `frontend/src/i18n/i18n.ts` — O2 = no regresión + validar menú |
| Seed parcial O1 (rama feature) | `PqMenuSeeder` `PROCESS_META`, `description_key` `menu.desc.{codigo}`, migración `descripcion` — TR debe fijar línea base `develop` post-merge O1 |
| API menú iconos | `StoredProcedureMenuQueryRepository` ya mapea `iconName`, `processType`, `labelKey` (pin actual) |

## Ambigüedades críticas

| ID | Tema | Riesgo |
|----|------|--------|
| **A1-01** | **`descripcion` / `description_key` en O2 vs O4** | §3.1 B y §8 dicen persistir metadatos y opcional i18n descripción cabecera; §3.2 excluye §4.3 «completo». Un dev implementa claves `menu.desc.*` en 5 locales y `useProcessPageHeadFromMenu` con subtítulo; otro solo deja `descripcion` ES en BD para O4. |
| **A1-02** | **Cierre humo §5C (5.C0–5.C6)** | CA-O2-07 apunta al punto **5** entero; en Framework muchos subítems §5C ya están «Realizado» en SDK. Falta definir qué valida **Partes** (mínimo: 5.C1 migas + 5.C3 footer ya O1 + no regresión) vs paridad visual total con PW. |

## Ambigüedades menores

| ID | Tema | Nota |
|----|------|------|
| A1-M1 | Catálogo `menu.*` dual | SPEC cita `productI18n.ts` **y** `common.json`; hoy brand/search/foot están en `common.json` y procesos en `productI18n`. TR debe fijar convención (sin duplicar la misma clave en dos fuentes). |
| A1-M2 | `paqsuite:menu-i18n:validate` | Requiere locales host registrados en el comando (ruta JSON/`productI18n`); TR documenta invocación en `backend/` y salida esperada en CI. |
| A1-M3 | Iconos agrupadores raíz | ¿`icon_name` en raíces `10000`/`20000` o solo inferencia `folder`? Catálogo HTML + prototipo Partes — cerrar lista en TR seed. |
| A1-M4 | Dependencia O1 merge | CA no distinguen lab en rama `feature/gen-101-o1-*` vs `develop`; HU puede exigir smoke post-merge. |
| A1-M5 | §5.A1 brand | `menu.brandTitle` vs `product.title` — alinear una fuente para título sidebar (regla 42: dominio producto en host). |

## Contradicciones SPEC ↔ maestro ↔ O1

Ninguna bloqueante. O1 delegó iconos a O2 (coherente). Maestro O2 = regla 42 + 5.A6 (alineado).

## Supuestos detectados

- Pin ≥ `2.4.30-beta.50` ya cubre `resolveMenuRailIcon` / §5A SDK sin bump Framework.
- SP menú Partes devuelve columnas `icon_name` / `process_type` (tabla `pq_menus` ya las tiene desde migración seguridad).
- Cambio idioma en avatar sigue pasando por `applyGuestLocale` + `syncDevExtremeLocale` (O1).

## Preguntas para decisión humana

1. **A1-01:** En O2, ¿solo **`descripcion` ES en BD** + `description_key` null hasta O4, o también **claves `menu.desc.*` en 5 locales** y subtítulo visible en `ProcessPageLayout` donde ya existe `usePartesProcessPageChrome`? — **Recomendación HU:** datos BD + claves i18n en O2; párrafo §4.3 largo opcional hasta O4.
2. **A1-02:** ¿F1 O2 exige marcar **Visto** solo subítems **host** (A6, A3 labels, B1, C1, C6) o todo el bloque §5A–5C del Framework? — **Recomendación:** subset host en [verificación Partes](../../../02-producto/GEN-101-ui-profesional-partes-verificacion.md) fila 5 + nota «SDK Realizado» donde aplique.

## Recomendaciones de ajuste del SPEC

1. Corregir nombre comando → **`paqsuite:menu-i18n:validate`** (aplicado en SPEC §3.1 H y CA-O2-05).
2. Añadir en §3.2 una fila explícita: «Render subtítulo §4.3 en todas las pantallas» → O4.
3. En §5, CA-O2-04 referenciar patrón PW: `ShellHeaderCrumb` + `resolveShellHeaderCrumb(menuItems, pathname, t)`.
4. Tras cerrar A1-01/A1-02 en HU, actualizar §8 riesgos quitando «si la TR acota…».

## Checklist 10 ejes (resumen)

| Eje | Resultado |
|-----|-----------|
| 1 Alcance | **Obs** — A1-01 frontera O2/O4 descripción |
| 2 Actores | OK — supervisor/cliente/mobile filtros ya existen |
| 3 Flujo | OK — navegar menú → miga + título localizado |
| 4 Reglas | OK — R-O2-01…06 verificables |
| 5 Datos | **Obs** — seeds + validate-i18n; comando corregido |
| 6 UI | **Obs** — A1-02 alcance humo §5C |
| 7 APIs | OK — menú vía SP/core; sin endpoint nuevo obligatorio |
| 8 Casos especiales | OK — native, filtros cliente/supervisor mencionados |
| 9 Criterios CA | OK — testeables salvo «coherente con catálogo» (mitigado por HTML SoT) |
| 10 Trazabilidad | OK — maestro, GEN-07/02, PIAPARTES-93 |

## Veredicto

- **Puede pasar a HU: Sí**, con observaciones **A1-01** y **A1-02** resueltas o explicitadas en la HU (no bloquean redacción B si se documentan como decisiones de producto).