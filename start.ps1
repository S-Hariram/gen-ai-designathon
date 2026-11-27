# start.ps1: Launch Backend and Frontend in separate windows
$rootDir = $PSScriptRoot
$pidFile = Join-Path $rootDir ".pids"

if (Test-Path $pidFile) {
    & "$rootDir\stop.ps1"
}

Write-Host "==============================================" -ForegroundColor Cyan
Write-Host "  Starting GenAI Hackathon Platform...        " -ForegroundColor Cyan
Write-Host "==============================================" -ForegroundColor Cyan

# Start Backend
$backend = Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$rootDir\backend'; Write-Host 'FastAPI Backend running on http://localhost:8000...' -ForegroundColor Green; uvicorn app.main:app --reload --port 8000" -PassThru
Write-Host "[1/2] Backend started (PID: $($backend.Id)) -> http://localhost:8000/docs" -ForegroundColor Green

# Start Frontend
$frontend = Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$rootDir\frontend'; Write-Host 'Vite Frontend running on http://localhost:5173...' -ForegroundColor Cyan; npm run dev" -PassThru
Write-Host "[2/2] Frontend started (PID: $($frontend.Id)) -> http://localhost:5173" -ForegroundColor Cyan

"$($backend.Id)`n$($frontend.Id)" | Out-File -FilePath $pidFile -Encoding ascii

Write-Host "`nAll services active! To stop, run: .\stop.ps1 or ./stop.sh" -ForegroundColor Yellow
