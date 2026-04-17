from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import relationship

from app.database import Base

class Student(Base):
    __tablename__ = "students"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    grade_level = Column(String, index=True)

    assessments = relationship("Assessment", back_populates="student", cascade="all, delete-orphan")
    notes = relationship("TeacherNote", back_populates="student", cascade="all, delete-orphan")
