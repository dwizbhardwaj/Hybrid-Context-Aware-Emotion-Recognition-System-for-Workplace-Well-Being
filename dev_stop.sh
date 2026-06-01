#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"
LOG_DIR="$ROOT_DIR/logs"

echo "Stopping common dev processes (daphne, node/vite) if running..."

stop_process_on_port() {
  local port=$1
  local pid
  pid=$(lsof -iTCP:"$port" -sTCP:LISTEN -t || true)
  if [ -n "$pid" ]; then
    echo "Killing pid $pid on port $port"
    kill $pid || true
  fi
}

stop_process_on_port 8000
stop_process_on_port 5173
stop_process_on_port 5174

echo "Done. You may also want to kill stray 'node' or 'daphne' processes if any remain."
