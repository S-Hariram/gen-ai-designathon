#!/usr/bin/env bash
# stop.sh: Cleanly terminates all Backend and Frontend processes

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PID_FILE="$ROOT_DIR/.pids"

echo "Stopping GenAI Hackathon Platform services..."

# Kill saved PIDs
if [ -f "$PID_FILE" ]; then
    while IFS= read -r pid; do
        if [ -n "$pid" ]; then
            kill -9 "$pid" 2>/dev/null || taskkill //F //PID "$pid" 2>/dev/null || true
            echo "Stopped process PID: $pid"
        fi
    done < "$PID_FILE"
    rm -f "$PID_FILE"
fi

# Fallback port release
for port in 8000 5173; do
    if command -v fuser >/dev/null 2>&1; then
        fuser -k "${port}/tcp" 2>/dev/null || true
    fi
done

echo "All services stopped."
