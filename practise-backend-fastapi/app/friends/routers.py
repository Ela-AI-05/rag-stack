from fastapi import APIRouter, status
from app.models import User

router = APIRouter()

@router.post("/friends", status_code=status.HTTP_201_CREATED)
def create_friend(payload: User):
  return {"message": f"Friend {payload.name} created successfully", "friend": payload.model_dump()}

