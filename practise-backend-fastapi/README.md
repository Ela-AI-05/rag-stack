# Practise Backend - FastAPI

A learning project for FastAPI fundamentals. Each concept is practiced in code and documented in the `learning/` folder.

## Quick Start

```bash
brew install uv                          # install uv (if not already)
uv init                                  # scaffold the project
uv venv                                  # create virtual environment
source .venv/bin/activate                # activate venv
uv add "fastapi[standard]"              # install FastAPI with extras
uv add uvicorn                           # install ASGI server
```

Run the app:

```bash
uvicorn main:app --reload                # http://localhost:8000
```

API docs (auto-generated):

- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## Project Structure

```
practise-backend-fastapi/
├── main.py                  # app entry point, wires routers together
├── app.py                   # original single-file version (reference)
├── app/
│   ├── models.py            # shared Pydantic models
│   ├── users/
│   │   └── routers.py
│   ├── friends/
│   │   └── routers.py
│   └── collegues/
│       └── routers.py
└── learning/                # step-by-step learning docs
    ├── 00-progress.md       # topic checklist (easy/medium/hard)
    ├── 01-project-setup.md
    ├── 02-single-file-api.md
    └── 03-multi-file-with-api-router.md
```

## Learning Docs

The `learning/` folder tracks what was learned, in order:

| File | Topic |
|---|---|
| `00-progress.md` | Checklist of all topics by difficulty level |
| `01-project-setup.md` | Setup with `uv`, running the app, API docs |
| `02-single-file-api.md` | Routes, path/query params, Pydantic models, errors |
| `03-multi-file-with-api-router.md` | `APIRouter`, shared models, project structure |

These docs are updated as new concepts are practiced in the codebase.
