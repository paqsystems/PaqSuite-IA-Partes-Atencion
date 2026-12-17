# Host PaqSuite — desarrollo local (Windows)
# Uso en la raíz del repo:
#   .\scripts\dev\start-dev.ps1              → solo worker de cola
#   .\scripts\dev\start-dev.ps1 -All         → GEN-34 sync + worker + backend + frontend
#   .\scripts\dev\start-dev.ps1 -All -SkipSqlSync  → solo levantar (PARTE O «sin tocar BD»)

param(
    [switch]$All,
    [switch]$SkipSqlSync,
    [int]$BackendPort = 8010,
    # Debe coincidir con frontend/vite.config.ts → server.port (3102). No usar 3000: Vite no escucha ahí.
    [int]$FrontendPort = 3102,
    [string]$TenantCliente = 'DEV'
)

$ErrorActionPreference = 'Stop'
. (Join-Path $PSScriptRoot 'Start-LaravelDevQueueWorker.ps1')

$repoRoot = (Resolve-Path (Join-Path $PSScriptRoot '..\..')).Path
$backend = Join-Path $repoRoot 'backend'
$frontend = Join-Path $repoRoot 'frontend'
$projectLabel = Split-Path $repoRoot -Leaf
$php = Get-PhpExecutable

function Test-ProcessCommandLineMatch {
    param([string]$Pattern)
    Get-CimInstance Win32_Process -Filter "name='php.exe'" -ErrorAction SilentlyContinue |
        Where-Object { $_.CommandLine -match $Pattern } |
        Select-Object -First 1
}

Start-LaravelDevQueueWorker -BackendPath $backend -ProjectLabel $projectLabel

if (-not $All) {
    Write-Host ''
    Write-Host "Solo cola para $projectLabel. Todos los hosts: .\scripts\dev\start-all-hosts-workers.ps1"
    Write-Host "Stack completo: .\scripts\dev\start-dev.ps1 -All"
    return
}

if (-not $SkipSqlSync) {
    $syncScript = Join-Path $PSScriptRoot 'sync-installation-sql.ps1'
    Write-Host "[$projectLabel] GEN-34 sync antes de levantar stack (-SkipSqlSync para omitir)..."
    & $syncScript
    if ($LASTEXITCODE -eq 2) {
        Write-Host "[$projectLabel] Instalación gateway: se omitió SQL local; levantando stack igual (API vía agente en runtime)."
    }
    elseif ($LASTEXITCODE -ne 0) {
        Write-Host "[$projectLabel] GEN-34 sync falló (exit=$LASTEXITCODE). Corregí el error o usá -SkipSqlSync solo para depurar."
        exit $LASTEXITCODE
    }
}

if (-not (Test-Path $frontend)) {
    Write-Host "[$projectLabel] Sin carpeta frontend; omitiendo Vite."
}
else {
    $viteListening = Get-NetTCPConnection -LocalPort $FrontendPort -State Listen -ErrorAction SilentlyContinue
    if ($null -ne $viteListening) {
        Write-Host "[$projectLabel] Frontend ya en :$FrontendPort."
    }
    else {
        $viteEnv = "set PAQ_REPO_LAB=1&& set VITE_TENANT_DEFAULT_CLIENT=$TenantCliente&& npm run dev"
        Start-Process -FilePath 'cmd.exe' -ArgumentList @('/c', $viteEnv) -WorkingDirectory $frontend -WindowStyle Minimized
        Write-Host "[$projectLabel] Frontend http://127.0.0.1:$FrontendPort (tenant $TenantCliente; vite host 127.0.0.1)"
    }
}

$servePattern = "artisan serve.*$BackendPort"
if ($null -ne (Test-ProcessCommandLineMatch -Pattern $servePattern)) {
    Write-Host "[$projectLabel] Backend ya en :$BackendPort."
}
else {
    Start-Process -FilePath $php -ArgumentList @(
        (Join-Path $backend 'artisan'), 'serve', '--host=0.0.0.0', "--port=$BackendPort"
    ) -WorkingDirectory $backend -WindowStyle Minimized
    Write-Host "[$projectLabel] Backend http://127.0.0.1:$BackendPort (0.0.0.0 - emulador: http://10.0.2.2:$BackendPort)"
}

Write-Host ''
Write-Host "Entorno ${projectLabel}:"
Write-Host "  Frontend  http://127.0.0.1:$FrontendPort/?cliente=$TenantCliente"
Write-Host "  Backend   http://127.0.0.1:$BackendPort"
Write-Host "  OpenAPI   http://127.0.0.1:$BackendPort/api/documentation"
if ($All) {
    Write-Host "  Tenant    $TenantCliente (VITE_TENANT_DEFAULT_CLIENT; lab SQL _dev)"
    Write-Host "  Login     http://127.0.0.1:$FrontendPort/login?cliente=$TenantCliente (PQ / Paqsystems26*)"
    Write-Host "  Humo O3   http://127.0.0.1:$FrontendPort/archivos/partes/asistentes"
    $verify = Join-Path $backend 'scripts\dev\verify-dev-ready.php'
    if (Test-Path $verify) {
        Write-Host ''
        Write-Host "[$projectLabel] Verificando SQL + login + menu + dashboard..."
        & $php $verify "--base=http://127.0.0.1:$BackendPort"
        if ($LASTEXITCODE -ne 0) {
            Write-Host ''
            Write-Host "[$projectLabel] NO LISTO para probar: corregi BD/VPN o ejecuta sync-installation-sql.ps1" -ForegroundColor Red
            exit $LASTEXITCODE
        }
        Write-Host "[$projectLabel] Listo para probar manual (Ctrl+F5 en login)." -ForegroundColor Green
    }
}
