from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List, Optional, Dict

from app.database import get_db
from app.schemas.student import StudentWithAvg
from app.schemas.assessment import StudentAssessmentsBySubject
from app.schemas.teacher_note import NoteRead, NoteCreate
from app.services import student_service, assessment_service, note_service

router = APIRouter(prefix="/api/students", tags=["students"])

@router.get("", response_model=List[StudentWithAvg])
def read_students(name: Optional[str] = None, grade_level: Optional[str] = None, db: Session = Depends(get_db)):
    return student_service.get_students(db, name, grade_level)

@router.get("/{id}", response_model=StudentWithAvg)
def read_student(id: int, db: Session = Depends(get_db)):
    return student_service.get_student_by_id(db, id)

@router.get("/{id}/assessments", response_model=StudentAssessmentsBySubject)
def read_student_assessments(id: int, db: Session = Depends(get_db)):
    return assessment_service.get_student_assessments(db, id)

@router.get("/{id}/notes", response_model=List[NoteRead])
def read_student_notes(id: int, db: Session = Depends(get_db)):
    return note_service.get_student_notes(db, id)

@router.post("/{id}/notes", response_model=NoteRead, status_code=201)
def create_student_note(id: int, note: NoteCreate, db: Session = Depends(get_db)):
    return note_service.create_note(db, id, note.note_text)

