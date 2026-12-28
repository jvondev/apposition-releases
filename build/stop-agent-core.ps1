$ErrorActionPreference = "SilentlyContinue"
$names = @("Apposition", "AppositionDev", "AppositionCanary", "AppositionShowcase", "AppositionDevTools")
foreach ($name in $names) {
  $dir = Join-Path $env:APPDATA $name
  $file = Join-Path $dir "agent-core.json"
  if (-not (Test-Path -LiteralPath $file)) { continue }
  $core = $null
  try { $core = Get-Content -LiteralPath $file -Raw | ConvertFrom-Json } catch { continue }
  if (-not $core -or -not $core.controlUrl -or -not $core.controlToken) { continue }
  $headers = @{ Authorization = "Bearer $($core.controlToken)" }
  if ($core.epoch) { $headers["x-apposition-epoch"] = [string]$core.epoch }
  try {
    Invoke-RestMethod -Method Post -Uri ($core.controlUrl + "/shutdown") -Headers $headers -ContentType "application/json" -Body "{}" -TimeoutSec 2 | Out-Null
  } catch { }
  $corePid = 0
  if ($core.pid) { $corePid = [int]$core.pid }
  if ($corePid -gt 0) {
    for ($i = 0; $i -lt 25; $i++) {
      if (-not (Get-Process -Id $corePid -ErrorAction SilentlyContinue)) { break }
      Start-Sleep -Milliseconds 100
    }
  }
}
exit 0
