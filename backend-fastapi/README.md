# Backend - FastAPI

FastAPI backend for the RAG system. Handles ingestion, scraping, embedding, and query pipeline.

## Quick Start

```bash
source .venv/bin/activate
uv pip install fastapi uvicorn
uvicorn main:app --reload
```

- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## Architecture

This project follows a 4-layer architecture: **Router -> Service -> Domain -> Repository**.

See [ADR-001: Four-Layer Architecture](docs/adr/001-four-layer-architecture.md) for the full decision record.
