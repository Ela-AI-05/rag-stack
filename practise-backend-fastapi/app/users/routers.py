from fastapi import APIRouter
from app.models import User

router = APIRouter()


@router.post("/users")
def create_user(payload: User):
  return {"message": f"User {payload.name} created successfully", "user": payload.model_dump()}

@router.get("/users/{userid}")
def get_user(userid: int):
    return {"userid":  f"My id: {userid}", "type": str(type(userid))}