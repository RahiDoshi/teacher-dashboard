from sqlalchemy.orm import Session
from fastapi import HTTPException
from datetime import datetime, timedelta

from app.models.teacher_note import TeacherNote
from app.models.student import Student

def get_student_notes(db: Session, student_id: int):
    return (
        db.query(TeacherNote)
        .filter(TeacherNote.student_id == student_id)
        .order_by(TeacherNote.timestamp.desc())
        .all()
    )

def create_note(db: Session, student_id: int, note_text: str):
    # Verify student exists
    student = db.query(Student).filter(Student.id == student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")

    # Prevent duplicate submissions within last 60 seconds
    cutoff = datetime.utcnow() - timedelta(seconds=60)
    duplicate = (
        db.query(TeacherNote)
        .filter(
            TeacherNote.student_id == student_id,
            TeacherNote.note_text == note_text,
            TeacherNote.timestamp >= cutoff
        )
        .first()
    )

    if duplicate:
        raise HTTPException(status_code=409, detail="Duplicate note submitted recently")

    new_note = TeacherNote(
        student_id=student_id,
        note_text=note_text
    )
    db.add(new_note)
    db.commit()
    db.refresh(new_note)
    return new_note
