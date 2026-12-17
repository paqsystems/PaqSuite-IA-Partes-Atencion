# URLs canónicas lab Partes (smoke agente / humano). SoT puerto FE: frontend/vite.config.ts → server.port
param(
    [int]$FrontendPort = 3102,
    [int]$BackendPort = 8010,
    [string]$TenantCliente = 'DEV'
)

$baseFe = "http://127.0.0.1:$FrontendPort"
$baseBe = "http://127.0.0.1:$BackendPort"

Write-Host "Partes lab (usar 127.0.0.1:$FrontendPort — no localhost:3000)"
Write-Host "  Frontend     $baseFe/?cliente=$TenantCliente"
Write-Host "  Login        $baseFe/login?cliente=$TenantCliente"
Write-Host "  Health (BE)  $baseBe/api/v1/health"
Write-Host "  OpenAPI      $baseBe/api/documentation"
Write-Host "  O3 Asistentes $baseFe/archivos/partes/asistentes"
Write-Host "  O3 Consulta   $baseFe/partes/informes/consulta-detallada"
Write-Host "  E2E Playwright usa puerto 3101 (npm run dev:e2e) — distinto del dev manual."