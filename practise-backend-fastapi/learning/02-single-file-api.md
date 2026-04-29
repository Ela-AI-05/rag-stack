# 2. Single-file API (`app.py`)

All routes in one file to learn the basics. See `app.py` for the full code.

## 2.1 Minimal app with root endpoint

```python
from fastapi import FastAPI

app = FastAPI(title="Fast API tutorial")

@app.get("/")
def root():
    return {"message": "Hello World"}
```

- `FastAPI()` creates the app instance
- `@app.get("/")` registers a GET route
- Return a dict and FastAPI auto-converts it to JSON

## 2.2 Path parameters

```python
@app.get("/users/{userid}")
def get_user(userid: int):
    return {"userid": userid}
```

- `{userid}` in the path becomes a path variable
- Function param name must match the path variable name
- Type hint (`int`) gives automatic validation -- rejects non-integer values

## 2.3 Query parameters

```python
@app.get("/search")
def search(q: str, page: int = 1, limit: int = 10):
    return {"query": q, "page": page, "limit": limit}
```

- Params not in the path are treated as query params: `/search?q=hello&page=2`
- Params with defaults (`page=1`) are optional; without defaults (`q`) are required

## 2.4 Request body with Pydantic models

```python
from pydantic import BaseModel, Field

class User(BaseModel):
    name: str = Field(min_length=2, max_length=20)
    email: str
    age: int
    id: int

@app.post("/users")
def create_user(payload: User):
    return {"message": f"User {payload.name} created", "user": payload.model_dump()}
```

- Define a class extending `BaseModel` to describe the request body shape
- `Field()` adds validation constraints
- `payload.model_dump()` converts the model back to a dict
- FastAPI auto-validates incoming JSON against this schema

## 2.5 Custom status codes

```python
from fastapi import status

@app.post("/friends", status_code=status.HTTP_201_CREATED)
def create_friend(payload: User):
    return {"message": f"Friend {payload.name} created"}
```

- Pass `status_code` to the decorator to change the success response code
- Use `status.HTTP_201_CREATED` instead of raw `201` for readability

## 2.6 Raising errors

```python
from fastapi import HTTPException

FAKE_COLLEGUE = {1: "Ela", 2: "Vijay"}

@app.post("/collegues", status_code=status.HTTP_201_CREATED)
def create_collegue(payload: User):
    if payload.id not in FAKE_COLLEGUE:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Collegue not found")
    return {"message": f"Collegue {payload.name} created"}
```

- `raise HTTPException(...)` to return an error response
- `status_code` sets the HTTP error code
- `detail` sets the error message in the response body

## 2.7 Schemas in `/docs`

- Every `BaseModel` used in a route parameter appears as a Schema in Swagger UI
- `HTTPValidationError` and `ValidationError` are auto-added by FastAPI for validation
- A `BaseModel` that is never used in any route does **not** appear in schemas
