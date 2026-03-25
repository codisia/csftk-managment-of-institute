from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime

# User schemas
class UserBase(BaseModel):
    email: EmailStr
    role: str

class UserCreate(UserBase):
    password: str

class UserUpdate(BaseModel):
    email: Optional[EmailStr] = None
    is_active: Optional[bool] = None

class User(UserBase):
    id: str
    is_active: bool
    created_at: datetime
    updated_at: Optional[datetime]

    class Config:
        from_attributes = True

# Profile schemas
class ProfileBase(BaseModel):
    first_name: str
    last_name: str
    avatar_url: Optional[str] = None

class Profile(ProfileBase):
    id: str

    class Config:
        from_attributes = True

# Student schemas
class StudentBase(BaseModel):
    student_id: str
    credits: int = 0
    average: float = 0.0
    status: str = "active"

class StudentCreate(StudentBase):
    user_id: str

class StudentUpdate(BaseModel):
    credits: Optional[int] = None
    average: Optional[float] = None
    status: Optional[str] = None

class Student(StudentBase):
    id: str
    pfe_eligible: bool
    pfe_status: str

    class Config:
        from_attributes = True

# Teacher schemas
class TeacherBase(BaseModel):
    teacher_id: str
    department: str
    specializations: List[str] = []

class TeacherCreate(TeacherBase):
    user_id: str

class Teacher(TeacherBase):
    id: str

    class Config:
        from_attributes = True

# PFE Project schemas
class PFEProjectBase(BaseModel):
    title: str
    description: str

class PFEProjectCreate(PFEProjectBase):
    student_id: str

class PFEProjectUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    supervisor_id: Optional[str] = None
    status: Optional[str] = None

class PFEProject(PFEProjectBase):
    id: int
    student_id: str
    supervisor_id: Optional[str]
    status: str
    submitted_at: Optional[datetime]
    created_at: datetime
    updated_at: Optional[datetime]

    class Config:
        from_attributes = True

# Pre-registration schemas
class PreRegistrationBase(BaseModel):
    first_name: str
    last_name: str
    email: EmailStr
    phone: str

class PreRegistrationCreate(PreRegistrationBase):
    pass

class PreRegistrationUpdate(BaseModel):
    status: Optional[str] = None

class PreRegistration(PreRegistrationBase):
    id: int
    status: str
    created_at: datetime
    updated_at: Optional[datetime]

    class Config:
        from_attributes = True

# Auth schemas
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

# PFE Eligibility schemas
class PFEEligibilityRequest(BaseModel):
    student_id: str

class PFEEligibilityResponse(BaseModel):
    eligible: bool
    status: str  # 'eligible', 'conditional', 'not_eligible'
    reasons: List[str] = []

# Dashboard schemas
class DashboardStats(BaseModel):
    total_students: int
    total_teachers: int
    pfe_projects: int
    pre_registrations: int

class StudentDashboard(BaseModel):
    average: float
    credits: int
    pfe_status: str
    notifications: int

class TeacherDashboard(BaseModel):
    classes: int
    today_sessions: int
    supervisions: int
    pending_reviews: int