#!/usr/bin/env bash
set -euo pipefail

# Simple dev starter that ensures backend and frontend are running.
# - Activates the Python venv at backend/venv3.11 (expects it to exist)
# - Runs Django migrations
# - Starts Daphne if not already running on :8000
# - Starts Vite dev server if not already running on a Vite port
# - Generates sample media and runs the smoke-test

ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"
VENV="$ROOT_DIR/backend/venv3.11"
BACKEND_DIR="$ROOT_DIR/backend/app"
FRONTEND_DIR="$ROOT_DIR/frontend"
LOG_DIR="$ROOT_DIR/logs"
mkdir -p "$LOG_DIR"

if [ ! -d "$VENV" ]; then
  echo "Virtualenv not found at $VENV. Create it with: python3.11 -m venv backend/venv3.11 && source backend/venv3.11/bin/activate && pip install -r backend/requirements.txt"
  exit 1
fi

echo "Activating venv and running migrations..."
source "$VENV/bin/activate"
cd "$BACKEND_DIR"
python manage.py migrate

is_port_in_use() {
  local port=$1
  if lsof -iTCP:"$port" -sTCP:LISTEN -t >/dev/null 2>&1; then
    return 0
  fi
  return 1
}

start_daphne() {
  if is_port_in_use 8000; then
    echo "Daphne already listening on :8000 — skipping start"
    return
  fi
  echo "Starting Daphne (backend) — logs: $LOG_DIR/backend.log"
  nohup daphne -b 0.0.0.0 -p 8000 src.asgi:application > "$LOG_DIR/backend.log" 2>&1 &
  sleep 1
}

start_vite() {
  # prefer 5173 but Vite may auto-select another port
  if is_port_in_use 5173 || is_port_in_use 5174; then
    echo "A Vite port is already in use — skipping start"
    return
  fi
  echo "Starting Vite dev server (frontend) — logs: $LOG_DIR/frontend.log"
  nohup npm --prefix "$FRONTEND_DIR" run dev > "$LOG_DIR/frontend.log" 2>&1 &
  # give it a bit
  sleep 2
}

start_daphne
start_vite

echo "Generating sample media and running smoke test..."
python "$ROOT_DIR/backend/scripts/generate_sample_media.py"
bash "$ROOT_DIR/backend/scripts/smoke_test.sh"

echo "Done. Backend: http://127.0.0.1:8000/  Frontend: check $LOG_DIR/frontend.log for the Vite URL (usually http://localhost:5173 or 5174)."
