#!/usr/bin/env bash
# start.sh: Start both Backend (FastAPI) and Frontend (React Vite)

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PID_FILE="$ROOT_DIR/.pids"

# Stop existing processes if running
if [ -f "$PID_FILE" ]; then
    echo "Existing processes found. Running stop.sh first..."
    bash "$ROOT_DIR/stop.sh"
fi

echo "=============================================="
echo "  Starting GenAI Hackathon Platform...        "
echo "=============================================="

# 1. Start Backend
echo "[1/2] Starting Backend on http://localhost:8000..."
cd "$ROOT_DIR/backend"

if [ -f ".venv/Scripts/python.exe" ]; then
    PYTHON_CMD=".venv/Scripts/python.exe"
elif [ -f ".venv/bin/python" ]; then
    PYTHON_CMD=".venv/bin/python"
else
    PYTHON_CMD="python"
fi

$PYTHON_CMD -m uvicorn app.main:app --reload --port 8000 &
BACKEND_PID=$!

# 2. Start Frontend
echo "[2/2] Starting Frontend on http://localhost:5173..."
cd "$ROOT_DIR/frontend"
npm run dev &
FRONTEND_PID=$!

# Store PIDs for clean termination
echo "$BACKEND_PID" > "$PID_FILE"
echo "$FRONTEND_PID" >> "$PID_FILE"

echo ""
echo "=============================================="
echo "  All Services Running!"
echo "  - Backend Docs: http://localhost:8000/docs  (PID: $BACKEND_PID)"
echo "  - Frontend App:  http://localhost:5173       (PID: $FRONTEND_PID)"
echo "=============================================="
echo "To stop everything, run: ./stop.sh"
