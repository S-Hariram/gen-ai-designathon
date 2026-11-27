# stop.ps1: Cleanly terminates both Backend and Frontend processes
$rootDir = $PSScriptRoot
$pidFile = Join-Path $rootDir ".pids"

Write-Host "Stopping all GenAI Hackathon services..." -ForegroundColor Yellow

if (Test-Path $pidFile) {
    $pids = Get-Content $pidFile
    foreach ($p in $pids) {
        $p = $p.Trim()
        if ($p -match '^\d+$') {
            try {
                Stop-Process -Id ([int]$p) -Force -ErrorAction SilentlyContinue
                Write-Host "Stopped process ID $p" -ForegroundColor DarkGray
            } catch {}
        }
    }
    Remove-Item -Force $pidFile -ErrorAction SilentlyContinue
}

# Free ports 8000 and 5173 if lingering
$ports = @(8000, 5173)
foreach ($port in $ports) {
    try {
        $connections = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue
        if ($connections) {
            foreach ($conn in $connections) {
                if ($conn.OwningProcess -gt 0) {
                    Stop-Process -Id $conn.OwningProcess -Force -ErrorAction SilentlyContinue
                    Write-Host "Freed port $port (PID $($conn.OwningProcess))" -ForegroundColor Green
                }
            }
        }
    } catch {}
}

Write-Host "All services stopped." -ForegroundColor Green
