# ADR-001: Four-Layer Architecture

**Status:** Accepted
**Date:** 2026-04-29

## Context

The backend needs a standardized structure that scales as features grow (web URL ingestion, scraping, RAG pipeline, chat). Without clear separation, business logic leaks into route handlers, data access mixes with validation, and testing becomes difficult.

## Decision

We adopt a 4-layer architecture for the FastAPI backend. Every feature follows the same pattern:

```
Router -> Service -> Domain -> Repository
```

### Layer Responsibilities

| Layer | Responsibility | Can do I/O? | Knows about HTTP? |
|---|---|---|---|
| **Router** | Parse HTTP request, call service, return HTTP response | No (delegates) | Yes |
| **Service** | Orchestrate workflows -- call domain, external services, repository | Yes | No |
| **Domain** | Pure business logic -- validation, transformation, rules | No | No |
| **Repository** | Data access -- save, fetch, query from storage | Yes | No |

A shared **Schemas** module defines Pydantic models (request, response, internal) used across layers.

### Folder Structure

Each feature gets its own folder with the same 5 files:

```
backend-fastapi/
├── main.py
├── app/
│   ├── config.py
│   ├── <feature>/
│   │   ├── __init__.py
│   │   ├── router.py
│   │   ├── service.py
│   │   ├── domain.py
│   │   ├── repository.py
│   │   └── schemas.py
```

### Request Flow

```
HTTP Request
  └─> Router (parse body, status codes)
        └─> Service (orchestrate)
              ├─> Domain (validate, transform)
              └─> Repository (persist, query)
                    └─> Database / Vector Store
```

### Rules

1. Router never imports domain or repository directly.
2. Service never constructs HTTP responses.
3. Domain never does I/O -- no database, no HTTP, no `await` on external calls.
4. Repository never validates data -- that's domain's job.
5. Schemas are the shared data contract across layers.

## Example: Web URLs Feature

```
app/weburls/
├── router.py       POST /api/weburls, GET /api/weburls
├── service.py      submit_urls() -- validate via domain, save via repo
├── domain.py       validate_urls(), normalize_urls(), deduplicate_urls()
├── repository.py   save(), get_all(), get_by_url()
└── schemas.py      WebUrlSubmitRequest, WebUrlSubmitResponse, WebUrlRecord
```

## Consequences

**Benefits:**
- Business logic is independently testable (domain has no dependencies)
- Features are self-contained -- adding a new feature is copy-the-pattern
- Swapping storage (in-memory -> DB -> vector store) only changes the repository layer
- Consistent structure across all features

**Trade-offs:**
- More files per feature than a flat structure
- For very simple endpoints (e.g., `/health`), the full 4-layer pattern is overkill -- these can stay as simple routers

## Alternatives Considered

- **3 layers (Router -> Service -> Repository):** Simpler, but domain logic ends up scattered in the service layer. Harder to test business rules in isolation.
- **No layers (everything in router):** Fast to write, impossible to maintain past 3-4 features.
