from sqlalchemy.orm import Session
from datetime import date, datetime, timedelta
import random

from app.database import SessionLocal
from app.models.student import Student
from app.models.assessment import Assessment
from app.models.teacher_note import TeacherNote
from app.models.school_config import SchoolConfig

def seed_db():
    db = SessionLocal()
    
    # Check if we already have data
    if db.query(Student).first():
        db.close()
        return

    print("Seeding database...")

    # 1. Add Config
    configs = [
        {"config_key": "school_name", "config_value": "Delhi Public School"},
        {"config_key": "academic_year", "config_value": "2025-2026"},
        {"config_key": "grading_system", "config_value": "Percentage"},
        {"config_key": "max_class_size", "config_value": "40"},
        {"config_key": "principal_name", "config_value": "Dr. Meera Patel"},
        {"config_key": "show_explorable_feature", "config_value": "true"}
    ]
    for c in configs:
        db.add(SchoolConfig(**c))

    # 2. Add Students — 60 realistic Indian names across grades 8-12
    student_data = [
        ("Aarav Sharma", "10th"), ("Priya Patel", "11th"), ("Rohan Gupta", "9th"),
        ("Ananya Singh", "12th"), ("Vikram Reddy", "10th"), ("Sneha Joshi", "8th"),
        ("Arjun Nair", "11th"), ("Kavya Iyer", "9th"), ("Dev Malhotra", "12th"),
        ("Isha Verma", "8th"), ("Aditya Kapoor", "10th"), ("Meera Deshmukh", "9th"),
        ("Siddharth Rao", "11th"), ("Nisha Mehta", "12th"), ("Kunal Bhatia", "8th"),
        ("Riya Choudhury", "10th"), ("Harsh Agarwal", "9th"), ("Pooja Srinivasan", "11th"),
        ("Rahul Deshpande", "12th"), ("Tanvi Kulkarni", "8th"), ("Nikhil Saxena", "10th"),
        ("Shreya Menon", "9th"), ("Amit Tiwari", "11th"), ("Divya Pillai", "12th"),
        ("Varun Chauhan", "8th"), ("Sakshi Banerjee", "10th"), ("Karthik Sundaram", "9th"),
        ("Anjali Mishra", "11th"), ("Pranav Bhatt", "12th"), ("Neha Tripathi", "8th"),
        ("Manish Pandey", "10th"), ("Ritika Sethi", "9th"), ("Gaurav Thakur", "11th"),
        ("Simran Kaur", "12th"), ("Akash Jain", "8th"), ("Deepika Hegde", "10th"),
        ("Vivek Krishnamurthy", "9th"), ("Pallavi Ghosh", "11th"), ("Suresh Rangan", "12th"),
        ("Kriti Bose", "8th"), ("Rajesh Nambiar", "10th"), ("Swati Parmar", "9th"),
        ("Abhishek Shetty", "11th"), ("Madhuri Apte", "12th"), ("Tarun Goel", "8th"),
        ("Lakshmi Venkatesh", "10th"), ("Sanjay Dhawan", "9th"), ("Bhavna Rawat", "11th"),
        ("Vishal Mahajan", "12th"), ("Preeti Khandelwal", "8th"), ("Naveen Rathore", "10th"),
        ("Sonali Chatterjee", "9th"), ("Ajay Mukherjee", "11th"), ("Tara Bajaj", "12th"),
        ("Rohit Saini", "8th"), ("Megha Dutta", "10th"), ("Pankaj Vyas", "9th"),
        ("Geeta Narayanan", "11th"), ("Mohan Kashyap", "12th"), ("Usha Prasad", "8th"),
    ]
    
    students = []
    for name, grade in student_data:
        s = Student(name=name, grade_level=grade)
        db.add(s)
        students.append(s)
        
    db.commit()  # Commit to get IDs

    # 3. Add Assessments & Notes
    subjects = ["Math", "Science", "English", "History"]
    notes_templates = [
        "Great improvement in recent weeks.",
        "Needs extra help with advanced concepts.",
        "Excellent participation in class.",
        "Missed a few recent assignments.",
        "Very dedicated and hard-working.",
        "Struggling a bit, let's schedule a parent-teacher meeting.",
        "Consistently scoring well on quizzes.",
        "Shows strong analytical thinking.",
        "Could benefit from more practice problems.",
        "Active in group discussions and projects.",
    ]

    for student in students:
        # 4-6 assessments per student across subjects
        num_assessments = random.randint(4, 6)
        for _ in range(num_assessments):
            a = Assessment(
                student_id=student.id,
                subject=random.choice(subjects),
                score=round(random.uniform(55.0, 98.0), 1),
                date=date.today() - timedelta(days=random.randint(1, 120))
            )
            db.add(a)
        
        # 2-3 notes per student
        num_notes = random.randint(2, 3)
        for _ in range(num_notes):
            n = TeacherNote(
                student_id=student.id,
                note_text=random.choice(notes_templates),
                timestamp=datetime.utcnow() - timedelta(days=random.randint(1, 60))
            )
            db.add(n)

    db.commit()
    print(f"Database seeded successfully with {len(students)} students.")
    db.close()

if __name__ == "__main__":
    seed_db()
