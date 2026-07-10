# Hybrid Emotion Aware Workplace Collaboration — Local Setup

This repository contains a Django backend (with emotion-classification endpoints) and a React + Vite frontend. The project uses MongoDB for some domain models and TensorFlow / HuggingFace for audio-based emotion inference.

This README contains quick steps to run a working local development environment and a small smoke-test to exercise the ambience endpoints.

Prerequisites
- macOS or Linux
- Python 3.11 (project was validated with 3.11)
- Node.js + npm
- MongoDB running locally on port 27017 (or set `MONGO_URI` env)

Quick local steps

1. Backend venv and dependencies

```bash
python3.11 -m venv backend/venv3.11
source backend/venv3.11/bin/activate
pip install -r backend/requirements.txt
```

2. Start MongoDB

On macOS with Homebrew:

```bash
brew tap mongodb/brew
brew install mongodb-community@8.0
brew services start mongodb/brew/mongodb-community@8.0
```

Or start a MongoDB container / service and ensure it is reachable at `localhost:27017`.

3. Run Django (from backend/app)

```bash
cd backend/app
source ../venv3.11/bin/activate
python manage.py migrate
# then in another terminal run:
python manage.py runserver 127.0.0.1:8000
# or use daphne as you prefer:
daphne -b 0.0.0.0 -p 8000 src.asgi:application
```

4. Frontend

```bash
cd frontend
npm install
npm run dev
# Vite will print the local port (usually 5173 or a fallback like 5174)
```

5. Generate sample media and run smoke test

```bash
python backend/scripts/generate_sample_media.py
backend/scripts/smoke_test.sh
```

What I added in this session
- `backend/scripts/generate_sample_media.py` — generates `scripts/samples/sample.wav` and `sample.jpg` for testing.
- `backend/scripts/smoke_test.sh` — curl-based smoke test that uploads sample media to the ambience endpoints.
- Frontend: route `/tools/emotion` is wired and a link from the Dashboard points to it.

Notes & caveats
- The audio emotion model uses TensorFlow and HuggingFace; inference on CPU may be slow. For production or faster inference, a GPU build of TensorFlow is required.
- I intentionally did not attempt to containerize the entire stack (TensorFlow GPU images and CUDA dependencies are complex). If you'd like, I can prepare a `docker-compose.yml` that at least provides MongoDB + frontend and a lightweight Django container for dev. Full TF+GPU reproducibility is a separate step.

Next recommended steps
- Run the smoke test and validate responses.
- Wire emotion outputs into product pages (I added a Dashboard link to the test tool already).
- Optionally add automated CI tests to run the smoke test in a reproducible environment.
## Contributors

- Sittul Mishra - AI Model Integration & Development
# Hybrid-Context-Aware-Emotion-Recognition-System-for-Workplace-Well-Being
