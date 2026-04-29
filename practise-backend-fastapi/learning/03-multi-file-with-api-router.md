# 3. Multi-file Structure with APIRouter

A single file doesn't scale. We split routes into modules using `APIRouter`.

## 3.1 Why split

- Each domain (users, friends, collegues) gets its own file
- Shared models go in a common place
- `main.py` only wires things together

## 3.2 Project structure

```
practise-backend-fastapi/
├── main.py                      # app entry point, includes routers
├── app.py                       # original single-file version (kept for reference)
└── app/
    ├── __init__.py
    ├── models.py                # shared Pydantic models
    ├── users/
    │   ├── __init__.py
    │   └── routers.py
    ├── friends/
    │   ├── __init__.py
    │   └── routers.py
    └── collegues/
        ├── __init__.py
        └── routers.py
```

## 3.3 Shared models (`app/models.py`)

```python
from pydantic import BaseModel, Field

class User(BaseModel):
    name: str = Field(min_length=2, max_length=20)
    email: str
    age: int
    id: int
```

- Models used across multiple routers live here
- Every router imports from `app.models` instead of defining its own

## 3.4 A router file (e.g. `app/users/routers.py`)

```python
from fastapi import APIRouter
from app.models import User

router = APIRouter()

@router.post("/users")
def create_user(payload: User):
    return {"message": f"User {payload.name} created", "user": payload.model_dump()}

@router.get("/users/{userid}")
def get_user(userid: int):
    return {"userid": f"My id: {userid}"}
```

- `APIRouter()` works like a mini `FastAPI()` -- same decorators (`@router.get`, `@router.post`)
- Import `User` from the shared models file

## 3.5 Wiring routers in `main.py`

```python
from fastapi import FastAPI
from app.users.routers import router as users_router
from app.collegues.routers import router as collegues_router
from app.friends.routers import router as friends_router

app = FastAPI(title="Fast API tutorial")

app.include_router(users_router)
app.include_router(collegues_router)
app.include_router(friends_router)
```

- Import each router and give it an alias (`as users_router`)
- `app.include_router(...)` registers all routes from that router into the app
- All routes from all routers show up in `/docs` together

## 3.6 Single file vs multi-file

| Single file (`app.py`) | Multi-file (`main.py` + routers) |
|---|---|
| `@app.get(...)` | `@router.get(...)` |
| Model defined in same file | Model imported from `app.models` |
| Everything in one place | Each domain in its own folder |
| Fine for learning | Required for real projects |
