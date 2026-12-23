# GEN-101 Partes — oleada O1′ selector empresas post-login

Documento de **origen producto** para el circuito Open-Spec (A0→A→…). No sustituye SPEC/HU/TR.

| Campo | Valor |
|-------|--------|
| **Jira** | [PIAPARTES-102](https://paqsystems.atlassian.net/browse/PIAPARTES-102) |
| **Maestro oleadas** | [GEN-101-ui-profesional-partes-maestro.md](./GEN-101-ui-profesional-partes-maestro.md) · fila **O1′** |
| **Humo** | [GEN-101-ui-profesional-partes-verificacion.md](./GEN-101-ui-profesional-partes-verificacion.md) · punto **4.5** |
| **SPEC (Parte A)** | [SPEC-UI-PROF-partes-oleada-01-selector-empresas-update](../05-open-spec/updates/100-SistemaPartes/SPEC-UI-PROF-partes-oleada-01-selector-empresas-update.md) |
| **Ítem SPEC O1 (referencia)** | [SPEC UI-PROF O1](../05-open-spec/100-SistemaPartes/SPEC-UI-PROF-partes-oleada-01-runtime.md) · fila **J** → O1′ |
| **Épica Framework** | [PIAFRAME-166](https://paqsystems.atlassian.net/browse/PIAFRAME-166) · SDK-3 + GEN-05 |

## Problema

La oleada **O1** (runtime apariencia MONO) quedó **Finalizado** sin incluir la presentación UI profesional del **selector de empresas** tras el login (`/select-empresa`, GEN-05). En instalaciones con más de una empresa, la pantalla sigue el estilo auth legacy del SDK (`pqAuthEmpresaSelector*`) y no cierra paridad con el prototipo ni con login/forgot ya alineados (GEN-101 **1–4**).

## Objetivo

Adoptar en Partes el export **`EmpresaSelectorPage`** del pin Framework de la oleada **SDK-3** (tokens `--ps-*`, tipografía, tiles DX), cablear tema tras `onSelect` con el patrón existente (`applyPartesAppearance`), y cerrar humo **4.5** sin fork de markup/CSS en el host.

## Alcance host (orientativo para SPEC)

- Ruta `/select-empresa`; montaje SDK; headers plataforma; i18n existente.
- Aplicar tema de la empresa elegida al confirmar selección (mismo contrato que post-login actual).
- Humo manual: usuario con N>1 empresas o lab MULTI documentado.
- **Fuera:** lógica API empresas, cambio de empresa desde avatar (HU GEN-05 hermana), rediseño en el host si el SDK ya lo provee.

## Dependencias

1. Framework publica UI profesional en `EmpresaSelectorPage` (**TR-UI-PROF-sdk-3**, GEN-05).
2. Bump pin `@paqsuite/react-core` en Partes (ritual bump, regla **43** / **45**).

## GEN

| GEN | Export / acción |
|-----|-----------------|
| **GEN-05** | `EmpresaSelectorPage` — adoptar, no reinventar |
| **GEN-19** | `applyPartesAppearance` tras selección |
| **GEN-04** | Flujo auth gate (sin cambiar contrato) |

SoT visual: Framework [`PaqSuite · Prototipo navegable.html`](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/02-producto/ui-professional/PaqSuite%20%C2%B7%20Prototipo%20navegable.html).