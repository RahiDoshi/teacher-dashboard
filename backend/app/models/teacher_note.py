from sqlalchemy import Column, Integer, String, ForeignKey, DateTime
from sqlalchemy.orm import relationship
import datetime

from app.database import Base

class TeacherNote(Base):
    __tablename__ = "teacher_notes"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.id"), index=True)
    note_text = Column(String)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow, index=True)

    student = relationship("Student", back_populates="notes")
