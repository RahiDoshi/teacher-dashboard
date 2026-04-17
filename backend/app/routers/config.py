from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import Dict, Any

from app.database import get_db
from app.services import config_service

router = APIRouter(prefix="/api/config", tags=["config"])

@router.get("", response_model=Dict[str, str])
def read_config(db: Session = Depends(get_db)):
    return config_service.get_all_config(db)
