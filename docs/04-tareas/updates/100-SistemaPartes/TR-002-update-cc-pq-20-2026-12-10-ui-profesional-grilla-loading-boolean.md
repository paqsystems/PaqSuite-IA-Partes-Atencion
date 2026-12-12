# TR-002-update — CC PQ #20 — Bump SDK y E2E UI profesional maestros

## Metadatos

| Campo | Valor |
|-------|-------|
| Estado | **Finalizado** (F1/F 12/12/2026) |
| HU | [HU-002-update-cc-pq-20](../../../03-historias-usuario/updates/100-SistemaPartes/HU-002-update-cc-pq-20-2026-12-10-ui-profesional-grilla-loading-boolean.md) |
| SPEC | [SPEC-002-update-cc-pq-20](../../../05-open-spec/updates/100-SistemaPartes/SPEC-002-update-cc-pq-20-2026-12-10-ui-profesional-grilla-loading-boolean.md) |

## Implementación (host)

| Paso | Acción |
|------|--------|
| 1 | `frontend/package.json` — pin `@paqsuite/react-core` **2.4.30-beta.37** + `npm ci` / lock |
| 2 | `docs/01-arquitectura/ritual-bump-sdk.md` — tabla de pins |
| 3 | E2E `frontend/tests/e2e/partes-cc-pq-20-ui-profesional-maestros.spec.ts` |
| 4 | Cierre CC en `00-ControlCalidad-PQ.md` + [D-VERIFICACION](./D-VERIFICACION-CC-PQ-20-2026-12-12-ui-profesional-grilla-loading-boolean.md) |

## Sin cambios

- `MaestroCrudPage` ya declara `dataType` booleano y `allowEditing={false}` en columnas check.
- No agregar `cellRender` local ni CSS de `.ps-bool-tag` en Partes (GEN-11 / regla 47).

## Verificación

```powershell
cd frontend
npm ci
npx playwright test partes-cc-pq-20-ui-profesional-maestros.spec.ts --workers=1
```

## Referencia Framework

`LoadingOverlay` anclado al host + `enhancePsBoolColumnChildren` / `applyPsBoolColumnDefaults` en `ProcessDataGrid` — publicado en react-core **2.4.30-beta.37**.