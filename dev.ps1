# 1-Click Local Development Starter for Gen AI Designathon
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host "Starting GenAI Hackathon Platform..." -ForegroundColor Cyan
Write-Host "=========================================" -ForegroundColor Cyan

# 1. Start Backend in new window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; Write-Host 'Starting FastAPI Backend on http://localhost:8000...' -ForegroundColor Green; uvicorn app.main:app --reload --port 8000"

# 2. Start Frontend in new window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd frontend; Write-Host 'Starting Vite React Frontend on http://localhost:5173...' -ForegroundColor Cyan; npm run dev"

Write-Host "Backend starting at:  http://localhost:8000/docs" -ForegroundColor Green
Write-Host "Frontend starting at: http://localhost:5173" -ForegroundColor Cyan
