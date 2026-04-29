# FastAPI Learning Progress

## Legend

- `[x]` = covered in code
- `[ ]` = not yet done

---

## Easy

- [x] Project setup with `uv` → `01`
- [x] Create FastAPI app instance → `02`
- [x] GET endpoint returning JSON → `02`
- [x] Path parameters with type hints → `02`
- [x] Query parameters (required + optional) → `02`
- [x] Request body with Pydantic `BaseModel` → `02`
- [x] Field validation (`Field(min_length=...)`) → `02`
- [x] Custom response status codes → `02`
- [x] Raising `HTTPException` with error detail → `02`
- [x] Auto-generated docs (`/docs`, `/redoc`) → `01`
- [x] Splitting routes with `APIRouter` → `03`
- [x] Shared models across routers → `03`
- [x] Including routers in main app → `03`
- [ ] Response model (`response_model=`)
- [ ] Nested Pydantic models
- [ ] Optional fields (`Optional`, `None` defaults)

## Medium

- [ ] CRUD with in-memory data (full create/read/update/delete)
- [ ] Request headers and cookies
- [ ] Form data and file uploads
- [ ] Dependency injection (`Depends`)
- [ ] Router prefixes and tags
- [ ] Custom exception handlers
- [ ] Middleware (logging, CORS)
- [ ] Environment config with `pydantic-settings`
- [ ] Async endpoints (`async def`)
- [ ] Background tasks

## Hard

- [ ] Database integration (SQLAlchemy / SQLModel)
- [ ] Alembic migrations
- [ ] Authentication (JWT / OAuth2)
- [ ] Role-based access control
- [ ] WebSockets
- [ ] Testing with `pytest` + `httpx`
- [ ] Docker setup
- [ ] Rate limiting
- [ ] Caching (Redis)
- [ ] Deployment (production server config)
