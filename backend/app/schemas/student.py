from pydantic import BaseModel, ConfigDict
from typing import Optional

class StudentBase(BaseModel):
    name: str
    grade_level: str

class StudentRead(StudentBase):
    id: int
    model_config = ConfigDict(from_attributes=True)

class StudentWithAvg(StudentRead):
    avg_score: float
