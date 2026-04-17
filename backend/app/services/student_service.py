from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import Optional
from fastapi import HTTPException

from app.models.student import Student
from app.models.assessment import Assessment

def get_students(db: Session, name: Optional[str] = None, grade_level: Optional[str] = None):
    query = (
        db.query(
            Student,
            func.coalesce(func.avg(Assessment.score), 0).label("avg_score")
        )
        .outerjoin(Assessment, Student.id == Assessment.student_id)
        .group_by(Student.id)
    )

    if name:
        query = query.filter(Student.name.ilike(f"%{name}%"))
    if grade_level:
        query = query.filter(Student.grade_level == grade_level)

    results = query.all()
    
    # Format the joined result for Pydantic
    students_with_avg = []
    for student, avg_score in results:
        student_dict = {
            "id": student.id,
            "name": student.name,
            "grade_level": student.grade_level,
            "avg_score": round(avg_score, 2)
        }
        students_with_avg.append(student_dict)

    return students_with_avg

def get_student_by_id(db: Session, student_id: int):
    result = (
        db.query(
            Student,
            func.coalesce(func.avg(Assessment.score), 0).label("avg_score")
        )
        .outerjoin(Assessment, Student.id == Assessment.student_id)
        .filter(Student.id == student_id)
        .group_by(Student.id)
        .first()
    )

    if not result:
        raise HTTPException(status_code=404, detail="Student not found")

    student, avg_score = result
    return {
        "id": student.id,
        "name": student.name,
        "grade_level": student.grade_level,
        "avg_score": round(avg_score, 2)
    }
