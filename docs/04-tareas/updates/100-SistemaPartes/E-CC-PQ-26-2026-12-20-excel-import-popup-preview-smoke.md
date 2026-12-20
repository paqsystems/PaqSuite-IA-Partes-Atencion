# Parte E — CC PQ #26 — smoke Playwright preview (Excel popup UI)

| Campo | Valor |
|-------|-------|
| Origen | [CC #26](../../../00-ControlCalidad/00-ControlCalidad-PQ.md#control-de-calidad-26) |
| TR | [TR-009-update-cc-pq-26](./TR-009-update-cc-pq-26-2026-12-19-excel-import-popup-ui-profesional.md) |
| SDK | `@paqsuite/react-core` **2.4.30-beta.54** (Cloudsmith) |
| Fecha | 20/12/2026 (ART) |
| Ambiente | **Preview** Vercel `develop` → `https://partesatencion-dev.paqsystems.com` |
| Backend preview | `https://partesatencion-paqsystems-dev.on-forge.com/api/v1/health` |
| Veredicto E (automatizado) | **OK** — 1/1 Playwright |

## Spec E2E

| Archivo | Propósito |
|---------|-----------|
| `frontend/tests/e2e/partes-cc-pq-26-excel-import-popup-preview.smoke.spec.ts` | CA-26 preview: modal import, cabecera acento, botones visibles (P-08) |

El spec **no** corre en local por defecto: exige `PW_BASE_URL` de preview (o `PW_E2E_PREVIEW=1`).

## Variables de entorno

| Variable | Valor típico | Notas |
|----------|--------------|-------|
| `PW_BASE_URL` | `https://partesatencion-dev.paqsystems.com` | Usar este host; `dev.partesatencion…` redirige a Vercel SSO. |
| `PW_TENANT` | `DEV` | Tenant MONO preview. |
| `PW_LOGIN_USER` / `PW_LOGIN_PASSWORD` | `PQ` / lab (`e2eLabAuth`) | Override si el entorno difiere. |
| `PW_VERCEL_SHARE` | token `_vercel_share` | **Obligatorio** si el deployment tiene protección Vercel (SSO). Mismo patrón que `partes-emisiones.spec.ts` / `uiScreenshotCapture.withTenantQuery`. No commitear el token. |

## Comando (repetir humo)

```powershell
cd frontend
$env:PW_BASE_URL = "https://partesatencion-dev.paqsystems.com"
$env:PW_TENANT = "DEV"
$env:PW_VERCEL_SHARE = "<token vigente _vercel_share>"
npx playwright test tests/e2e/partes-cc-pq-26-excel-import-popup-preview.smoke.spec.ts --project=chromium
```

## Criterios cubiertos (automático)

| CA (TR) | Resultado | Notas |
|---------|-----------|-------|
| CA-26-01 (cabecera acento) | **OK** | `.pqProcessMessagePopup--accentTitle` visible en modal. |
| CA-26-02 (pies ventana 1) | **OK** | `excelImport.close`, `validate`, `process` visibles. |
| CA-26-03 / P-08 contraste | **OK** | Borde > 0 en Cerrar; mismo chequeo en «Seleccionar archivo» si visible. |
| CA-26-03b (segunda apariencia) | **Pendiente** | Humo manual o ampliar spec. |
| CA-26-04 (ventana 3 formato) | **Pendiente** | No abre archivo inválido en este smoke. |

## Ejecución 20/12/2026

- Playwright **chromium**: **1 passed** (~10 s).
- Flujo: login `DEV` → `/partes/carga-diaria` → **Importar Excel** → modal GEN-14.

## Pendiente F1

- Humo manual ventana **Errores de validación** (ventana 2) y popup formato (ventana 3).
- Segunda apariencia empresa en preview o prod.
- Vitest SDK ya en Framework (`ExcelImportModal.ui.test.tsx`); Partes `excelImportI18n.test.ts` sin regresión en release.