$body = '{"usuario":"PQ","password":"PaqSystems26*"}'
$h = @{ 'X-Paq-Cliente' = 'DEV'; 'Content-Type' = 'application/json' }
$login = Invoke-RestMethod -Uri 'http://127.0.0.1:8010/api/v1/auth/login' -Method Post -Headers $h -Body $body
$token = $login.resultado.token
$h2 = @{ 'X-Paq-Cliente' = 'DEV'; 'Authorization' = "Bearer $token" }
$menu = Invoke-RestMethod -Uri 'http://127.0.0.1:8010/api/v1/user/menu' -Headers $h2

function Find-MenuNode([object[]]$nodes, [string]$labelKey) {
    foreach ($n in $nodes) {
        if ($n.labelKey -eq $labelKey) { return $n }
        if ($n.children) {
            $found = Find-MenuNode -nodes $n.children -labelKey $labelKey
            if ($found) { return $found }
        }
    }
    return $null
}

$node = Find-MenuNode -nodes $menu.resultado.items -labelKey 'menu.partes_asistentes'
$node | ConvertTo-Json -Depth 5