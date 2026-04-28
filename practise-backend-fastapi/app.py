from fastapi import FastAPI
from pydantic import BaseModel, Field
from fastapi import status, HTTPException

app = FastAPI(title="Fast API tutorial")

@app.get("/")
def root():
    return {"message": "Hello World"}

@app.get("/users/{userid}")
def get_user(userid: int):
    return {"userid":  f"My id: {userid}", "type": str(type(userid))}

@app.get("/search")
def search(q: str, page: int = 1, limit: int = 10):
    return {"query": q, "page": page, "limit": limit}

class User(BaseModel):
    name: str = Field(min_legth=2, max_length=20)
    email: str 
    age: int
    id: int

@app.post("/users")
def create_user(payload: User):
  return {"message": f"User {payload.name} created successfully", "user": payload.model_dump()}

@app.post("/friends", status_code=status.HTTP_201_CREATED)
def create_friend(payload: User):
  return {"message": f"Friend {payload.name} created successfully", "friend": payload.model_dump()}

FAKE_COLLEGUE = {1: "Ela", 2:"Vijay"}
@app.post("/collegues", status_code=status.HTTP_201_CREATED)
def create_collegue(payload: User):
  print("Collegue creation")
  if payload.id not in FAKE_COLLEGUE:
    raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Collegue not found")
  return {"message": f"Collegue {payload.name} created successfully", "friend": payload.model_dump()}