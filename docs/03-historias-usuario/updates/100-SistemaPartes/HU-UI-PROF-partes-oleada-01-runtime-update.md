# HU-UI-PROF — Oleada O1: runtime apariencia UI profesional (Partes MONO)

| Campo | Valor |
|-------|--------|
| **ID** | HU-UI-PROF-partes-oleada-01-runtime |
| **SPEC origen** | [SPEC-UI-PROF-partes-oleada-01-runtime-update](../../../05-open-spec/updates/100-SistemaPartes/SPEC-UI-PROF-partes-oleada-01-runtime-update.md) |
| **SPEC transversal** | Framework `SPEC-001-ui-profesional-paqsuite` |
| **Maestro** | [GEN-101-ui-profesional-partes-maestro.md](../../../02-producto/GEN-101-ui-profesional-partes-maestro.md) · **O1** |
| **Épica Framework** | [PIAFRAME-166](https://paqsystems.atlassian.net/browse/PIAFRAME-166) |
| **Oleada** | O1 — Runtime apariencia MONO |
| **Superficie** | Web (shell, login, ABM empresas, 1+ grilla). Sin UI nueva mobile. |
| **Prioridad** | Must (bloquea O2–O10) |
| **Estado** | **Pendiente** — B enriquecida 2026-12-15 |
| **Dependencias** | O0 pin SDK; CLOUDSMITH_READ_TOKEN para locks |
| **TR** | [TR-UI-PROF-partes-oleada-01](../../../04-tareas/updates/100-SistemaPartes/TR-UI-PROF-partes-oleada-01-runtime-update.md) |
| **GEN** | **GEN-19** · **GEN-06** (preview) · **GEN-04** · **GEN-02** · footer **46** |

## Trazabilidad SPEC

| SPEC | Cobertura HU |
|------|----------------|
| §Fase host adoption / piloto PW | Narrativa + CA |
| CA-01 épica (3 apariencias) | CA-03 |
| CA-05 hex host | CA-01 |
| CA-07 checklist | CA-04 |
| Normas §10 checklist host | CA-01…05 |

## Narrativa

Como **usuario de Partes de Atención**, quiero que la aplicación use el **runtime de apariencia UI profesional del SDK** (shell, login y grillas alineados a la paleta de mi empresa MONO), para tener la misma coherencia visual que el piloto PedidosWeb **sin** recargas al previsualizar temas ni desajustes entre menú y grilla.

## Contexto funcional

Partes es host **MONO**: una empresa activa en `pq_empresa`. El tema debe venir de esa empresa en login/sesión, no de atajos legacy en FE. Esta HU **no** rediseña carga diaria ni menú con iconos (oleadas O4/O2).

## Alcance incluido

- Pin SDK oleada GEN-101; ritual bump reglas **43** / **45**.
- Wrapper `applyPartesAppearance` → `applyPsAppearance`.
- Sesión: `theme` / `empresas[].theme` en formato `paqsuite.*`.
- Shell: puente tokens tras cambio de tema.
- ABM empresas GEN-06: preview/restore/guardar sin reload.
- Limpieza overrides CSS prohibidos (reglas **44**, **47**).
- Doc operativa host.
- Humo subset GEN-101 (ver [verificación](../../../02-producto/GEN-101-ui-profesional-partes-verificacion.md)).

## Fuera de alcance

- ProcessPageHead §4.3 en carga diaria (O4).
- Smart Capture drawer profesional (O5).
- Iconos menú y seeds `icon_name` (O2).
- Cambios de negocio en partes/tareas/SP.

## Reglas de negocio

1. Apariencia editable solo vía ABM empresas o dato `pq_empresa`, no menú avatar «Apariencia…».
2. Flujo E2E carga diaria **funcional** idéntico pre/post cambio visual (smoke manual TR).
3. No introducir `pedidosWebShellMenuFix.css` ni fork `paqsuite-framework.css`.

## Criterios de aceptación

- [ ] **CA-01:** Inventario grep en `frontend/src` sin hex nuevo no listado en TR (SPEC CA-O1-05).
- [ ] **CA-02:** `registerGridI18nResources` + menú `t`/`locale` sin regresión i18n (smoke FR en un proceso).
- [ ] **CA-03:** Smoke **≥3 apariencias** `paqsuite.*` (2 claras + 1 oscura) tras login o cambio en ABM.
- [ ] **CA-04:** Login + grilla representativa OK; `data-ps-theme` presente.
- [ ] **CA-05:** ABM empresas: preview mantiene modal abierto; shell coherente con selección.
- [ ] **CA-06:** Footer cumple regla **46** (`empresa` ≠ `cliente` cuando hay nombre instalación).

## Escenarios Gherkin

```gherkin
Feature: Partes — runtime apariencia UI profesional (O1)

  Scenario: Shell coherente tras login
    Given la empresa MONO con tema paqsuite.violet.generic
    When el usuario inicia sesión
    Then el documento expone data-ps-theme paqsuite.violet.generic
    And el shell y una grilla comparten tokens --ps-* sin fondo blanco forzado en CSS host

  Scenario: Preview ABM empresas sin reload
    Given un administrador en /admin/empresas con modal de edición abierto
    When cambia la apariencia y pulsa Aplicar en el SDK
    Then el modal permanece abierto
    And el shell refleja el preview

  Scenario: Footer con datos canónicos
    Given sesión con tenant DEV e instalación "Partes Develop"
    When el usuario ve el pie del shell
    Then empresa muestra el código tenant
    And cliente muestra el nombre de instalación
```

## Supuestos

- Forge/Vercel/PC dev disponen `CLOUDSMITH_READ_TOKEN` para pin publicado (o lab documentado).
- `pq_empresa.theme` poblado con valores válidos para humo.

## Preguntas abiertas

| ID | Pregunta | Resolución |
|----|----------|------------|
| PO-O1-01 | ¿Migrar persistencia BD solo `paqsuite.*` (IAT-79) en O1 o fase BD aparte? | TR: alinear PUT/GET admin a catálogo SDK; ver C1 |
| PO-O1-02 | ¿Ruta grilla representativa F1: consulta detallada vs maestro asistentes? | TR: default consulta detallada |

## Riesgos

- O0 sin publicar → CI bloqueado hasta bump lock.
- Omitir BE tema empresa → shell/grilla siguen desincronizados.

## B1 — lista para TR

**Lista para TR: Sí**

## Trazabilidad

Índice oleadas: [README-GEN-101-ui-profesional-oleadas.md](../../../04-tareas/updates/100-SistemaPartes/README-GEN-101-ui-profesional-oleadas.md).