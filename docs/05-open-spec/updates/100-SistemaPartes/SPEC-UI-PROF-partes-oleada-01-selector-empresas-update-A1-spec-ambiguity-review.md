# Revisión de ambigüedad — SPEC-UI-PROF-partes-oleada-01-selector-empresas (O1′)

**SPEC:** [SPEC-UI-PROF-partes-oleada-01-selector-empresas-update.md](./SPEC-UI-PROF-partes-oleada-01-selector-empresas-update.md)  
**Jira:** [PIAPARTES-102](https://paqsystems.atlassian.net/browse/PIAPARTES-102)  
**Fecha:** 2026-12-21 · Parte **A1**

## Resultado general

- **Estado: Apto con observaciones**

## Ambigüedades críticas

- Ninguna que impida derivar HU/TR: alcance host vs Framework SDK-3, CA y fuera de alcance están acotados.

## Ambigüedades menores

| # | Tema | Resolución / nota |
|---|------|-------------------|
| M1 | Wrapper §3.2 B («AuthCardLayout` / `AuthLoginLayout` si el export lo exige») | **Cerrado en SPEC (PO-A1-01):** con `embedded=false` (default), `EmpresaSelectorPage` ya incluye `AuthCardLayout`; el host **no** añade segundo layout auth ni `authPage`. |
| M2 | Pin semver mínimo | No fijado en SPEC; **TR** debe citar versión publicada de la oleada SDK-3 (o `VERSION` Framework) al cerrar D1; R-O1p-05 cubre lab. |
| M3 | Humo lab N>1 en MONO | **Ops §F** debe nombrar usuario/seed o instalación de prueba; no bloquea B/C. |
| M4 | Prop `locale` en selector | **Cerrado (PO-A1-02):** pasar `locale` activo del shell a `EmpresaSelectorPage` (orden alfabético tiles, coherente con login). |
| M5 | Título default ES en SDK (`Seleccione la empresa`) | **HU/TR:** sobrescribir `title`/`hint` con `t('company.*')` si el pin SDK-3 no registra i18n GEN-05; sin literal nuevo en host. |
| M6 | CA-O1p-01 «prototipo» | Aceptable: humo = GEN-101 **4.5** + checklist Framework; juicio visual en F1, no medición pixel en SPEC. |

## Supuestos detectados

- O1 mantiene `auth.css` / `paq.css` en bootstrap y cadena `applyPartesAppearance` post-select.
- Framework entregará estilos UI profesional en `EmpresaSelectorPage` / `AuthCardLayout` vía SDK-3 (fuera de alcance Partes).
- `changeActiveEmpresa` y destino de navegación post-select no cambian (SPEC-001-05).

## Preguntas para decisión humana

- Ninguna bloqueante para **Parte B**. Opcional: confirmar en ops si el lab multi-empresa reutiliza tenant/usuario ya usado en smoke TANGO/PW o requiere seed Partes dedicado.

## Recomendaciones de ajuste del SPEC

- **Aplicadas en SPEC** (PO-A1-01, PO-A1-02 en §3.2 y §4).
- Opcional en **Parte F ops:** tabla usuario lab para humo 4.5.

## Veredicto

- **Puede pasar a HU: Sí** (con observaciones M2–M3 y M5 para TR/HU).