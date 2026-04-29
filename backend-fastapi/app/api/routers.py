from typing import Required
from fastapi import APIRouter

router = APIRouter()

@router.post("/weburls")
def save_weburls(payload: List[str]):
    