from pydantic import BaseModel, ConfigDict
from typing import List, Dict, Any
from datetime import date

class AssessmentRead(BaseModel):
    id: int
    score: float
    date: date
    subject: str

    model_config = ConfigDict(from_attributes=True)

class SubjectGroup(BaseModel):
    subject: str
    assessments: List[AssessmentRead]

class StudentAssessmentsBySubject(BaseModel):
    student_id: int
    subjects: Dict[str, List[AssessmentRead]]
