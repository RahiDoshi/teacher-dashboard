from pydantic import BaseModel, ConfigDict
from datetime import datetime

class NoteCreate(BaseModel):
    note_text: str

class NoteRead(BaseModel):
    id: int
    student_id: int
    note_text: str
    timestamp: datetime

    model_config = ConfigDict(from_attributes=True)
