# GEN-101 — Verificación UI profesional (Partes-Atención)

Checklist de humo visual del host MONO. Un punto por vez. No cambia negocio, APIs ni SP salvo TR de la oleada activa.

**SoT visual:** Framework `SPEC-001-ui-profesional-paqsuite`. **Definiciones técnicas:** Framework [GEN-101-definiciones-tecnicas.md](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/02-producto/ui-professional/GEN-101-definiciones-tecnicas.md). **Oleada runtime:** [TR-UI-PROF-partes-oleada-01](../04-tareas/100-SistemaPartes/TR-UI-PROF-partes-oleada-01-runtime.md).

**Entorno sugerido (Partes lab):** `http://127.0.0.1:3102/?cliente={tenant}` + backend `127.0.0.1:8010` (`start-dev.ps1 -All`); **no** `localhost:3000` (Vite escucha **3102** en `127.0.0.1`). Lab SDK: `PAQ_REPO_LAB=1` si pin Cloudsmith no alcanza O0.

**Criterio común:** la pantalla abre con controles DevExtreme del SDK; el documento tiene `data-ps-theme` y tokens `--ps-*` cargados. **Paridad:** alinear cabecera, acciones, grilla y modales al prototipo Framework [`PaqSuite · Prototipo navegable.html`](https://github.com/paqsystems/PaqSuite-IA-FRAMEWORK/blob/develop/docs/02-producto/ui-professional/PaqSuite%20%C2%B7%20Prototipo%20navegable.html).

**Estado inicial:** **Pendiente** en todas las filas hasta F1 por oleada.

| # | Minipunto | GEN | Dónde (Partes) | Estado |
|---|-----------|-----|----------------|--------|
| 1 | Login | GEN-04 | `/login` | **Visto O1** (parcial — UI/tokens; F1 [D-VERIFICACION](../04-tareas/100-SistemaPartes/D-VERIFICACION-TR-UI-PROF-partes-oleada-01-runtime-F1.md)) |
| 2 | Olvidé la contraseña | GEN-04 | `/forgot-password` | Pendiente |
| 3 | Nueva contraseña | GEN-04 | `/reset-password` | Pendiente |
| 4 | Cambiar la contraseña | GEN-04 | `/change-password` | Pendiente |
| 4.5 | Selección de empresas (post-login) | GEN-05 | `/select-empresa` (humo con usuario N>1 empresas o lab MULTI) | **Visto O1′ (parcial)** — humo manual 2026-12-21 (1–2, 4–5, 8 OK); pin **beta.54**; F1 [D-VERIFICACION](../04-tareas/updates/100-SistemaPartes/D-VERIFICACION-TR-UI-PROF-partes-oleada-01-selector-empresas-update-F1.md); captura selector pendiente; 6 N/A, 7 pendiente |
| 5 | UI principal (shell + menú avatar) | GEN-01, GEN-07, GEN-08, GEN-19 | `/partes` (dashboard Partes) | **Visto O2 (parcial)** — API menú + tests migas/i18n FR; F1 [D-VERIFICACION](../04-tareas/100-SistemaPartes/D-VERIFICACION-TR-UI-PROF-partes-oleada-02-menu-i18n-F1.md); humo browser shell pendiente breve |
| 6 | Grillas de proceso / consulta | GEN-11 | `/partes/informes/consulta-detallada` o maestro `/archivos/partes/asistentes` | **Visto O3 (parcial)** — código bool/platform/locale; F1 humo browser pendiente |
| 7 | Pivots | GEN-12 | Consulta con toggle Pivot si el proceso lo monta (p. ej. informes con pivot) | Pendiente |
| 8 | Parámetros generales | GEN-10 | `/parametros/{programa}` | Pendiente |
| 9.1 | Seguridad — empresas (grilla) | GEN-06 | `/admin/empresas` | **Pendiente humo auth** (O1) |
| 9.2 | Seguridad — empresas (edición) | GEN-06 | `/admin/empresas` → Editar (drawer) | **Pendiente humo auth** (O1) |
| 9.3 | Seguridad — usuarios (grilla) | GEN-06 | `/admin/usuarios` | Pendiente |
| 9.4 | Seguridad — usuarios (alta/edición) | GEN-06 | `/admin/usuarios` → Alta / Editar | Pendiente |
| 9.5 | Seguridad — roles (grilla) | GEN-06 | `/admin/roles` | Pendiente |
| 9.6 | Seguridad — roles (alta/edición) | GEN-06 | `/admin/roles` → Alta / Editar | Pendiente |
| 9.7 | Seguridad — roles (atributos) | GEN-06 | `/admin/roles/:id/atributos` | Pendiente |
| 9.8 | Seguridad — permisos (grilla) | GEN-06 | `/admin/permisos` | Pendiente |
| 9.9 | Seguridad — permisos (alta y masivo) | GEN-06 | `/admin/permisos` → alta / masivo | Pendiente |
| 10 | Importar Excel | GEN-14 | N/A en MVP mobile; web si ruta existe en menú | Pendiente / N/A |
| 11 | Control de plantillas grilla | GEN-11, GEN-15 | Proceso con layouts guardados (informes / consultas) | Pendiente |
| 12 | Tareas programadas | GEN-13 | `/tareas-programadas/*` | Pendiente |
| 13 | Smart Capture | GEN-03 | `/partes/carga-diaria` (panel asistente) | Pendiente |
| 14 | Preferencias LLM | GEN-08, GEN-16 | Modal preferencias desde avatar | Pendiente |
| 15 | Asistente IA | GEN-21 | `/chat-assistant` | Pendiente |
| 16 | Diseñador de informes | GEN-15 | `/emisiones/disenador` | Pendiente |
| 17 | Encabezado de proceso §4.3 | GEN-01, GEN-07 | Ver sublista 17.P | Pendiente |
| 17.P1 | Partes — carga diaria | §4.3 | `/partes/carga-diaria` | Pendiente |
| 17.P2 | Partes — proceso masivo | §4.3 | `/partes/proceso-masivo` | Pendiente |
| 17.P3 | Partes — carga paquetes | §4.3 | `/partes/carga-paquetes` | Pendiente |
| 17.P4 | Informes — consulta detallada | §4.3 | `/partes/informes/consulta-detallada` | Pendiente |
| 17.P5 | Informes — paquete horas | §4.3 | `/partes/informes/paquete-horas` | Pendiente |
| 17.P6 | Informes — consultas agrupadas | §4.3 | `/partes/informes/consultas-agrupadas` | Pendiente |
| 18 | Filtros de proceso (zona 2) §4.4 | GEN-01, GEN-11 | `/partes/carga-diaria`, `/partes/proceso-masivo`, consultas con filtros | Pendiente |

El punto **5** incluye menú avatar: leyenda apariencia empresa (solo lectura), preferencias, asistente IA, cambio contraseña, cerrar sesión. **Sin** acción «Apariencia…» editable (tema por empresa).

El punto **5** no exige paridad PW del riel/iconos hasta **oleada O2** (ítems 5.A6 / GEN-07).

## Footer (regla 46)

Humo en shell autenticado: `empresa` = código tenant (`X-Paq-Cliente` / instalación); `cliente` = nombre visible instalación; **no** duplicar el mismo texto en ambos campos.

## Cómo se cierra un punto

1. Abrir solo esa ruta (y acción de edición si aplica).
2. Anotar **Visto** / defecto / **N/A**.
3. Actualizar columna **Estado** y referencia oleada F1 (`O1`, `O2`, …).

## Oleada O1 — subset mínimo F1

Tras O1 se espera humo documentado (no necesariamente «Aprobado» final) en: **1**, **2–4** si accesibles, **5** parcial (tokens + footer 46), **9.1–9.2** (preview ABM sin reload), **6** en al menos una grilla. Resto permanece **Pendiente** hasta su oleada.