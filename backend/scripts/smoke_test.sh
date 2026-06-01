#!/usr/bin/env bash
# Simple smoke test using curl. Assumes backend running at 127.0.0.1:8000
set -euo pipefail
ROOT_DIR="$(cd "$(dirname "$0")" && pwd)/.."
SAMPLES_DIR="$ROOT_DIR/scripts/samples"

if [ ! -d "$SAMPLES_DIR" ]; then
  echo "Samples directory not found. Run: python backend/scripts/generate_sample_media.py"
  exit 1
fi

IMAGE="$SAMPLES_DIR/sample.jpg"
VOICE="$SAMPLES_DIR/sample.wav"

echo "Uploading image to ambience/process_image/"
curl -s -w "\nHTTP_STATUS:%{http_code}\n" -X POST "http://127.0.0.1:8000/api/emotion-classification/ambience/process_image/" -F "image=@${IMAGE}" || true

echo
echo "Uploading voice to ambience/process_voice/"
curl -s -w "\nHTTP_STATUS:%{http_code}\n" -X POST "http://127.0.0.1:8000/api/emotion-classification/ambience/process_voice/" -F "voice=@${VOICE}" || true

echo
echo "Smoke test complete. Check responses above."
