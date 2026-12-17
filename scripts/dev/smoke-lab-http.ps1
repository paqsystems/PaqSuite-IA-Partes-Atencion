# Humo HTTP mínimo lab Partes (sin browser). URLs: partes-lab-urls.ps1
param(
    [int]$FrontendPort = 3102,
    [int]$BackendPort = 8010,
    [string]$TenantCliente = 'DEV',
    [string]$Usuario = 'PQ',
    [string]$Password = 'PaqSystems26*'
)

$ErrorActionPreference = 'Stop'
$fe = "http://127.0.0.1:$FrontendPort"
$be = "http://127.0.0.1:$BackendPort"

Write-Host "Smoke lab Partes (FE $fe, tenant $TenantCliente)"

$health = Invoke-WebRequest -Uri "$be/api/v1/health" -UseBasicParsing -TimeoutSec 30
if ($health.StatusCode -ne 200) { throw "Health BE $($health.StatusCode)" }
Write-Host "OK health BE"

$loginPage = Invoke-WebRequest -Uri "$fe/login?cliente=$TenantCliente" -UseBasicParsing -TimeoutSec 30
if ($loginPage.StatusCode -ne 200) { throw "Login page $($loginPage.StatusCode)" }
Write-Host "OK login SPA"

$body = @{ usuario = $Usuario; password = $Password } | ConvertTo-Json
$login = Invoke-RestMethod -Uri "$fe/api/v1/auth/login" -Method Post -Body $body -ContentType 'application/json' `
    -Headers @{ 'X-Paq-Cliente' = $TenantCliente } -TimeoutSec 120
if ($login.error -ne 0) { throw "Login error $($login.error) $($login.respuesta)" }
$token = $login.resultado.token
Write-Host "OK login API (token)"

$h = @{ Authorization = "Bearer $token"; 'X-Paq-Cliente' = $TenantCliente }
$list = Invoke-RestMethod -Uri "$fe/api/v1/partes/asistentes?page=1&pageSize=5" -Headers $h -TimeoutSec 120
$item = $list.resultado.items | Select-Object -First 1
if (-not $item) { throw 'Sin filas asistentes' }
$activoType = $item.activo.GetType().Name
Write-Host "OK asistentes (activo=$activoType, supervisor=$($item.supervisor.GetType().Name))"
if ($activoType -notin @('Boolean')) { Write-Warning "activo no es Boolean en JSON; revisar SP/serialización" }

Write-Host "Humo HTTP OK. Browser: $fe/archivos/partes/asistentes?cliente=$TenantCliente"