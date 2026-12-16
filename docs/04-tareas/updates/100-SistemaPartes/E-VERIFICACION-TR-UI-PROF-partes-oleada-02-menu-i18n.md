# Parte E — Verificación de pruebas (TR O2 menú e i18n)

| Campo | Valor |
|-------|--------|
| **TR** | [TR-UI-PROF-partes-oleada-02-menu-i18n-update.md](./TR-UI-PROF-partes-oleada-02-menu-i18n-update.md) |
| **Fecha** | 2026-12-16 |
| **Jira** | [PIAPARTES-95](https://paqsystems.atlassian.net/browse/PIAPARTES-95) |
| **Rama** | `feature/gen-101-o1-ui-prof-runtime` |

## Resumen

| Ámbito | Resultado |
|--------|-----------|
| **Artisan** `paqsuite:menu-i18n:validate` | **OK** |
| **Vitest** menú/shell/O2 | **18 passed** (6 archivos) |
| **PHPUnit** smoke identidad (regresión login/menú seed) | **6 passed** |
| **E2E** menú traducido | No ejecutado (opcional TR §8) |
| **Humo manual F1** | **F1** 2026-12-16 · **F** [cierre](./F-TR-UI-PROF-partes-oleada-02-menu-i18n.md) |

## Comandos ejecutados

```powershell
cd backend
php artisan paqsuite:menu-i18n:validate
php artisan test --filter=PartesIdentidad

cd ..\frontend
npm run test -- shellHeaderCrumbPartes productI18nMenuDesc shellI18n partesMenuI18n gen19HostWiring partesMobilePolicy
```

## Cobertura TR ↔ tests

| TR-CA / tema | Evidencia E |
|--------------|-------------|
| TR-CA-02 i18n menú FR | `partesMenuI18n.test.ts`, `productI18nMenuDesc.test.ts` |
| TR-CA-03 migas `·` | `shellHeaderCrumbPartes.test.ts` (ES + FR, ruta asistentes) |
| TR-CA-04 validate | Artisan exit 0 |
| TR-CA-05 anti-fork | `rg` sin matches (Parte D); wiring `gen19HostWiring.test.ts` |
| TR-CA-07 Vitest shell/menú | 6 archivos arriba |
| Mobile policy | `partesMobilePolicy.test.ts` en misma corrida |
| Subtítulo `menu.desc.*` | `partesMenuI18n.test.ts` + catálogo 19×5 locales |

## Archivos de test añadidos o extendidos (D + E)

| Archivo | Rol |
|---------|-----|
| `frontend/src/features/auth/shellHeaderCrumbPartes.test.ts` | Migas Partes CA-05 |
| `frontend/src/features/auth/productI18nMenuDesc.test.ts` | Paridad `menu.desc.*` |
| `frontend/src/features/auth/shellI18n.test.ts` | `product.title` en brand sidebar |
| `frontend/src/features/auth/gen19HostWiring.test.ts` | `navigationCrumb` en `ShellPage` |
| `frontend/src/features/partes/partesMenuI18n.test.ts` | localización + subtítulo FR |

## Gaps residuales (F1)

- Iconos DX y riel colapsado en navegador (requiere DML + SP desplegados en BD lab).
- Assert E2E `data-testid="shellHeaderCrumb"` en Playwright (no bloqueante).
- Footer regla **46** — smoke breve en sesión autenticada.

## Veredicto E

**Pruebas automatizadas del alcance O2: OK.** **F1** y **F** cerrados 2026-12-16 (humo browser residual documentado en F).