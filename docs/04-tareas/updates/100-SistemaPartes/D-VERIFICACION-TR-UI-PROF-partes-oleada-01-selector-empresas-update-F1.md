# Verificación F1 — TR-UI-PROF-partes-oleada-01-selector-empresas (O1′)

**TR:** [TR-UI-PROF-partes-oleada-01-selector-empresas-update.md](./TR-UI-PROF-partes-oleada-01-selector-empresas-update.md)  
**HU:** [HU-UI-PROF-partes-oleada-01-selector-empresas-update.md](../../../03-historias-usuario/updates/100-SistemaPartes/HU-UI-PROF-partes-oleada-01-selector-empresas-update.md)  
**D1:** [TR-…-D1-plan](./TR-UI-PROF-partes-oleada-01-selector-empresas-update-D1-plan.md)  
**Fecha humo:** 2026-12-21 (ART) · reportería usuario  
**Jira:** [PIAPARTES-104](https://paqsystems.atlassian.net/browse/PIAPARTES-104)

---

## Resultado

**Aprobado con observaciones**

---

## Humo manual (checklist O1′ / GEN-101 **4.5**)

| # | Prueba | Resultado | Nota |
|---|--------|-----------|------|
| 1 | Login → `/select-empresa` | **OK** | |
| 2 | Aspecto UI profesional + `data-ps-theme` | **OK** | |
| 3 | Título selector / idioma | **Parcial** | Evidencia adjunta es **shell Tango** (menú ES con idioma EN), **no** pantalla selector. **Fuera de alcance O1′:** i18n del **árbol de menú** = oleada **O2** (Partes) / épica menú Tango (`labelKey` + `t`). O1′ solo cubre copy del **selector** (`company.selector.*`). |
| 4 | Selección empresa A → shell | **OK** | |
| 5 | Cambio tema empresa B | **OK** | |
| 6 | 0 empresas | **N/A** | No simulable en lab |
| 7 | MONO N=1 omite selector | **Pendiente** | Sin usuario mono aún |
| 8 | Regresión login / shell | **OK** | |
| 9 | Evidencia checklist **4.5** | **Parcial** | Captura aportada **no** documenta `/select-empresa`; guardar captura del **selector** para cierre documental completo. |

---

## Tests automatizados (E)

| Comando | Resultado |
|---------|-----------|
| `cd frontend && npm test` | **87** archivos / **284** tests OK (2026-12-21) |

---

## HU / TR-CA (resumen)

| Criterio | Estado |
|----------|--------|
| CA-01 / TR-CA-01 visual selector | **Visto** humo 1–2 (usuario) |
| CA-02 / TR-CA-02 tema post-select | **Visto** humo 4–5 |
| CA-03 / TR-CA-03 sin fork CSS | **Visto** código + E |
| CA-06 i18n selector | **Visto** código 5 locales; humo FR en selector no reportado |
| CA-04 fila **4.5** doc | **Parcial** — fila actualizada «Visto O1′ (parcial)» |
| CA-05 tests | **Visto** E |

---

## Observaciones fuera de O1′ (no bloquean cierre host selector)

1. **Menú lateral en español con idioma EN** (imagen usuario): producto **PaqSuite Tango**, no Partes; tratar en menú/i18n del host correspondiente, no en TR O1′ Partes.  
2. **Solapa Seguridad ausente:** en Tango el bloque suele colgar de **Administración** (`menu.tango.modulo.seguridad` en seeds); verificar permisos del usuario, despliegue menú (`pq_menus`) y si los procesos `seguridad_*` están habilitados — **no** es alcance O1′ (admin presentación = **O7** Partes / seguridad Tango).

---

## Veredicto agente

**Aprobado con observaciones:** oleada O1′ cumple humo funcional reportado (1–2, 4–5, 8) + E. Residuales: captura **4.5** del selector, prueba 7, CA-06 FR explícito en selector; menú i18n y Seguridad = **otras trazas**.