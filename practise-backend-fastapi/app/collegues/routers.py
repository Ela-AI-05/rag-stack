from fastapi import APIRouter, status, HTTPException
from app.models import User

router = APIRouter()


FAKE_COLLEGUE = {1: "Ela", 2:"Vijay"}
@router.post("/collegues", status_code=status.HTTP_201_CREATED)
def create_collegue(payload: User):
  print("Collegue creation")
  if payload.id not in FAKE_COLLEGUE:
    raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Collegue not found")
  return {"message": f"Collegue {payload.name} created successfully", "friend": payload.model_dump()}