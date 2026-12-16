# Revisión de ambigüedad — TR-UI-PROF-partes-oleada-02 (menú e i18n)

**TR:** [TR-UI-PROF-partes-oleada-02-menu-i18n-update.md](./TR-UI-PROF-partes-oleada-02-menu-i18n-update.md)  
**HU:** [HU-UI-PROF-partes-oleada-02-menu-i18n-update.md](../../../03-historias-usuario/updates/100-SistemaPartes/HU-UI-PROF-partes-oleada-02-menu-i18n-update.md)  
**SPEC:** [SPEC-UI-PROF-partes-oleada-02-menu-i18n-update.md](../../../05-open-spec/updates/100-SistemaPartes/SPEC-UI-PROF-partes-oleada-02-menu-i18n-update.md)  
**Fecha:** 2026-12-16 · Parte **C1**  
**Jira:** [PIAPARTES-95](https://paqsystems.atlassian.net/browse/PIAPARTES-95)

## Resultado general

**Apto con observaciones** — Puede pasar a **D1/D** si en D1 se eleva a **obligatorio** la actualización del SP menú Partes (no condicional) y se lista explícitamente los `codigo` de **agrupadores** en T1. El resto son acotaciones para el plan y humo F1.

**Veredicto:** **Puede pasar a D1/D: Sí** (con observaciones obligatorias en D1).

## Hallazgos técnicos (repo / SDK)

| Hallazgo | Evidencia |
|----------|-----------|
| Migas 5.C1 ausentes | `ShellPage.tsx` monta `ShellLayout` **sin** `navigationCrumb` (gap T3; PW en `ShellLayout.tsx` con `resolveShellHeaderCrumb` + `ShellHeaderCrumb`) |
| Exports SDK disponibles | Pin `2.4.30-beta.52`: `ShellHeaderCrumb`, `resolveShellHeaderCrumb`, `data-testid="shellHeaderCrumb"` en `@paqsuite/react-core` |
| Chrome proceso ya cableado | `usePartesProcessPageChrome` → `useProcessPageHeadFromMenu` + `resolveMenuDescription` (subtítulo si API trae `descriptionKey` / `descriptionText`) |
| **`pq_sp_user_menu` Partes incompleto** | `backend/database/sp/pq_sp_user_menu.sql` solo proyecta hasta `iconName`; **no** `descriptionKey` ni `descripcion` (contrato en laravel-core `pq_sp_user_menu.sql` con `COL_LENGTH`) |
| Seed / meta O1 en repo | `PqMenuSeeder::PROCESS_META` + `description_key` = `menu.desc.{codigo}`; migración `2026_12_09_120000_add_pq_menus_description_columns.php` |
| i18n menú procesos | `productI18n.ts` tiene `menu.{codigo}` en 5 locales; **sin** bloque `menu.desc.*` aún |
| Validate menú | `php artisan paqsuite:menu-i18n:validate` valida **`labelKey`** y paridad catálogo; **no** exige `menu.desc.*` |
| Config host | `config/paqsuite.php` → `menuI18n.driver` = `productI18nTs`, path `frontend/src/features/auth/productI18n.ts` |
| Ruta humo CA-05 | `/archivos/partes/asistentes` en `AppRouter.tsx` y E2E |
| Columna menú | BD usa `label_key` (SP); seeder tolera `labelKey` camel si existe — T1 no debe mezclar nombres en SQL |

## Ambigüedades críticas

| ID | Tema | Riesgo |
|----|------|--------|
| **C1-01** | **SP menú vs metadatos descripción** | TR T1 dice alterar SP «si no proyecta columnas». En Partes el SP local **ya está desalineado**: sin `descriptionKey`/`descriptionText`, iconos/descripcion en BD no llegan al FE → CA-01/CA-02/T4 subtítulo no se cumplen aunque el SQL O2 sea correcto. Un dev podría cerrar T1 solo con `UPDATE pq_menus` y omitir SP. |
| **C1-02** | **Alcance SQL O2 vs agrupadores** | `PROCESS_META` cubre **procesos**; TR-D-02 exige `process_type` = `F` en raíces (`inicio`, `archivos`, …) sin lista canónica de `codigo` ni `icon_name` en el script `pq_menus_gen101_o2_*.sql`. Riesgo: solo procesos con icono y carpetas sin `process_type` correcto (riel 5.B1). |

## Ambigüedades menores

| ID | Tema | Nota |
|----|------|------|
| C1-M1 | **`menu.desc.*` fuera de validate** | HU A1-01 + TR T2 exigen claves en 5 locales; el artisan **no** las valida. D debe incluir test FE o checklist F1 explícito para subtítulo traducido en al menos un proceso con chrome. |
| C1-M2 | **Firma `t` en migas** | PW usa `t(key, { defaultValue })`; Partes usa `appT` / `createAppTranslator`. TR-D-04 correcto en helper; D1: reutilizar el mismo `t` del sidebar (`menuTranslate`), incluir `locale` en deps del `useMemo` como PW. |
| C1-M3 | **`menu.brandTitle` vs `product.title`** | TR T2 pide una fuente canónica — hoy `ShellPage` usa `productTitle` para brand; alinear sin duplicar clave (A1-M1 cerrado en HU). |
| C1-M4 | **Línea base O1** | Checklist D1 exige O1 en `develop`; meta menú puede estar solo en rama `feature/gen-101-o1-*` hasta merge — humo post-merge documentado. |
| C1-M5 | **SQLite / tests BE** | `SpCaller` stub de `pq_sp_user_menu` en tests puede no reflejar columnas nuevas; si se añaden asserts Feature menú, actualizar stub en el mismo PR. |
| C1-M6 | **Instalación SP** | Tras ALTER `pq_sp_user_menu.sql`, incluir en manifest/install-update y regla **17** (deploy SQL), no solo archivo suelto. |

## Contradicciones TR ↔ HU ↔ SPEC

| Tema | Nota |
|------|------|
| Ninguna bloqueante | Decisiones A1-01/A1-02 y TR-D-01…05 coherentes con SPEC §3.1 y HU CA-01…08 |
| Metadatos HU | HU **Estado** sigue «Pendiente — Parte B»; desfase documental menor (triplete ya Especificado) |

## Supuestos detectados

- Pin `2.4.30-beta.52` / laravel ≥ `1.3.18-beta.49` cubren menú + migas sin bump Framework adicional.
- `MenuAuthProvider` en Partes ya expone `items` al shell para migas y `useProcessPageHeadFromMenu`.
- `installation:update` aplica migración `descripcion` / `description_key` cuando falten columnas.
- Humo supervisor `PQ` con menú Archivos + Informes (HU supuestos).

## Preguntas para decisión humana

Ninguna **bloqueante** tras HU (A1-01/A1-02 cerradas). Opcional en D1:

1. **C1-02:** ¿Tabla explícita de agrupadores Partes (codigo, `process_type` F, `icon_name` null|valor) en el SQL O2 o solo en `PqMenuSeeder`? — **Recomendación D1:** misma tabla en SQL idempotente + seeder espejo (TR-D-01).
2. **C1-M1:** ¿Test Vitest que falle si falta cualquier `menu.desc.*` referenciado en `PROCESS_META`? — **Recomendación:** sí, acotado a códigos con `description_key` en seed.

## Recomendaciones de ajuste (TR / D1)

1. En T1, sustituir redacción condicional del SP por: **MUST** alinear `backend/database/sp/pq_sp_user_menu.sql` al contrato laravel-core (proyección `descriptionKey`, `descriptionText` con `COL_LENGTH`).
2. Añadir en T1 anexo: lista `codigo` agrupadores raíz/intermedios con `process_type` = `F` (y `icon_name` si prototipo lo define).
3. En T2/T8: criterio explícito de subtítulo FR en un proceso con `usePartesProcessPageChrome` (validate no cubre `menu.desc.*`).
4. D1: tarea única «smoke route + idioma» = `/archivos/partes/asistentes`, FR, assert `shellHeaderCrumb` contiene `·`.

## Checklist 10 ejes (resumen)

| Eje | Resultado |
|-----|-----------|
| 1 Alcance | OK — TR ⊆ HU ⊆ SPEC; O3/O4 fuera |
| 2 API | **Obs** — contrato menú vía SP; gap C1-01 |
| 3 Seguridad | OK — sin cambio permisos |
| 4 Datos | **Obs** — SQL + seeder + SP obligatorio |
| 5 UI / flujo | OK — migas + i18n + iconos testeables |
| 6 Tests | **Obs** — `menu.desc.*` manual/extra test |
| 7 Coherencia | OK — TR-CA ↔ HU CA |
| 8 Dependencias | **Obs** — merge O1 |
| 9 Mobile | OK — T7 nota policy |
| 10 Docs | OK — PO-08 + verificación fila 5 |

## Veredicto

- **Puede pasar a D1/D: Sí**, con observaciones **C1-01** (SP menú **obligatorio**) y **C1-02** (lista agrupadores en T1).
- No requiere TR-update bloqueante si D1 incorpora las recomendaciones como decisiones cerradas.