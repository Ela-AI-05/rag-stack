# 1. Project Setup with `uv`

## 1.1 Initialize and create venv

```bash
uv init practise-backend-fastapi        # scaffold a new Python project
cd practise-backend-fastapi
uv venv .venv --prompt practise-backend  # create venv with a custom shell prompt name
source .venv/bin/activate                # activate the venv
```

## 1.2 Install dependencies

```bash
uv pip install fastapi                   # install FastAPI
uv pip install uvicorn                   # install the ASGI server to run the app
```

## 1.3 Run the app

```bash
uvicorn main:app --reload                # starts on http://localhost:8000, auto-restarts on changes
uvicorn main:app --reload --port 8001    # run on a different port
```

## 1.4 Auto-generated API docs

FastAPI generates these out of the box, no setup needed:

| URL | What it shows |
|---|---|
| `http://localhost:8000/docs` | Swagger UI (interactive) |
| `http://localhost:8000/redoc` | ReDoc (read-only) |
| `http://localhost:8000/openapi.json` | Raw OpenAPI spec |
