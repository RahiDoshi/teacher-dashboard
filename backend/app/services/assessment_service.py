from sqlalchemy.orm import Session
from collections import defaultdict
from fastapi import HTTPException

from app.models.assessment import Assessment
from app.models.student import Student

def get_student_assessments(db: Session, student_id: int):
    # Verify student exists
    student = db.query(Student).filter(Student.id == student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")

    assessments = (
        db.query(Assessment)
        .filter(Assessment.student_id == student_id)
        .order_by(Assessment.subject, Assessment.date.desc())
        .all()
    )

    subjects_dict = defaultdict(list)
    for a in assessments:
        subjects_dict[a.subject].append({
            "id": a.id,
            "score": a.score,
            "date": a.date,
            "subject": a.subject
        })

    return {
        "student_id": student_id,
        "subjects": dict(subjects_dict)
    }
