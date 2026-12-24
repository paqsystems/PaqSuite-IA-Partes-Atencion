# TR-002-update — CC PQ #21 — Implementación cableado shell Partes

## Metadatos

| Campo | Valor |
|-------|-------|
| Estado | **Finalizado** (F1/F 23/12/2026 — [D-VERIFICACION](./D-VERIFICACION-CC-PQ-21-2026-12-12-shell-ui-profesional-sdk.md)) |
| HU | [HU-002-update-cc-pq-21](../../../03-historias-usuario/updates/100-SistemaPartes/HU-002-update-cc-pq-21-2026-12-12-shell-ui-profesional-sdk.md) |
| SPEC | [SPEC-002-update-cc-pq-21](../../../05-open-spec/updates/100-SistemaPartes/SPEC-002-update-cc-pq-21-2026-12-12-shell-ui-profesional-sdk.md) |

Adoptar **GEN-01** + **GEN-07** + **GEN-19**. UI = `ShellLayout`, `MenuSidebar`, `ShellEmpresaChip`. No reimplementar shell en host.

## Corrección SDD 13/12/2026 (humo preview PQ — shell sin paleta / menú stock)

| Causa | Fix |
|-------|-----|
| Tras login, `ThemeProvider` ya había montado con tema guest; shell no reaplicaba apariencia PAQ | `LoginPage`: `applyPartesAppearance` inmediatamente post `saveLoginSession` |
| Preview/restaurar tema ABM empresas sin puente GEN-19 completo (PA-08) | `useEmpresaAppearanceBridge` en `ShellPage` y `EmpresasAdminPage` (`applyCommitted` / preview / restore) |

## Implementación (host)

| Paso | Archivo / acción |
|------|------------------|
| 1 | `ShellPage.tsx` — `ShellEmpresaChip` (`empresaChipLabel` = `{tenant} · {nombre}`), footer regla **46**, slots sin `style` inline |
| 2 | `PartesMenuSidebar.tsx` — `activeRouteName`, `storageAppId="partes"`, `userId` |
| 3 | `shellI18n.ts` + `locales/*/common.json` — claves `menu.sidebarBrandTitle`, `shell.empresaChipHint`, `shell.footer.*` (5 idiomas) |
| 4 | `main.tsx` — orden CSS SDK; `applyPartesAppearance` vía tema sesión |
| 5 | Tests — `gen21ShellHostWiring.test.ts`, `shellI18n.test.ts` |
| 6 | E2E — `tests/e2e/partes-cc-pq-21-shell-ui-profesional.spec.ts` |

## Prohibido

- `pedidosWebShellMenuFix.css` u overrides `.paqMenuSidebar` / `.dx-treeview-item` en `index.css`.
- Footer fork; duplicar `empresa` y `cliente` con el mismo valor.

## Verificación

```powershell
cd frontend
npm run test -- gen21ShellHostWiring shellI18n
npx playwright test partes-cc-pq-21-shell-ui-profesional.spec.ts --workers=1
```

Humo manual pendiente: CA-PQ-21-01, 02, 05 (dos temas + idioma + ABM empresas).