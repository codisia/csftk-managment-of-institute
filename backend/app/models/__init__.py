from sqlalchemy import Column, Integer, String, DateTime, Float, Boolean, ForeignKey, Text
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    role = Column(String)  # 'admin', 'student', 'teacher'
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Profile relationship
    profile = relationship("Profile", back_populates="user", uselist=False)

class Profile(Base):
    __tablename__ = "profiles"

    id = Column(String, ForeignKey("users.id"), primary_key=True)
    first_name = Column(String)
    last_name = Column(String)
    avatar_url = Column(String, nullable=True)

    user = relationship("User", back_populates="profile")

class Student(Base):
    __tablename__ = "students"

    id = Column(String, ForeignKey("users.id"), primary_key=True)
    student_id = Column(String, unique=True, index=True)
    credits = Column(Integer, default=0)
    average = Column(Float, default=0.0)
    status = Column(String, default="active")  # 'active', 'inactive'
    pfe_eligible = Column(Boolean, default=False)
    pfe_status = Column(String, default="not_eligible")  # 'eligible', 'conditional', 'not_eligible'

    user = relationship("User")

class Teacher(Base):
    __tablename__ = "teachers"

    id = Column(String, ForeignKey("users.id"), primary_key=True)
    teacher_id = Column(String, unique=True, index=True)
    department = Column(String)
    specializations = Column(Text)  # JSON string of specializations

    user = relationship("User")

class PFEProject(Base):
    __tablename__ = "pfe_projects"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(String, ForeignKey("students.id"))
    title = Column(String)
    description = Column(Text)
    supervisor_id = Column(String, ForeignKey("teachers.id"), nullable=True)
    status = Column(String, default="draft")  # 'draft', 'submitted', 'approved', 'rejected'
    submitted_at = Column(DateTime(timezone=True), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    student = relationship("Student")
    supervisor = relationship("Teacher")

class PreRegistration(Base):
    __tablename__ = "pre_registrations"

    id = Column(Integer, primary_key=True, index=True)
    first_name = Column(String)
    last_name = Column(String)
    email = Column(String)
    phone = Column(String)
    status = Column(String, default="pending")  # 'pending', 'approved', 'rejected'
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

class News(Base):
    __tablename__ = "news"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    content = Column(Text)
    author = Column(String)
    published_at = Column(DateTime(timezone=True), server_default=func.now())
    category = Column(String)

class Event(Base):
    __tablename__ = "events"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    description = Column(Text)
    date = Column(DateTime(timezone=True))
    location = Column(String)
    type = Column(String)  # 'academic', 'social', 'sports'