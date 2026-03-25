from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import User, Student, Teacher, PFEProject, PreRegistration
from app.schemas import DashboardStats, StudentDashboard, TeacherDashboard
from app.routers.auth import get_current_user

router = APIRouter(prefix="/dashboard", tags=["dashboard"])

@router.get("/stats", response_model=DashboardStats)
def get_admin_stats(
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get admin dashboard statistics"""
    if current_user.role != "admin":
        from fastapi import HTTPException
        raise HTTPException(status_code=403, detail="Admin access required")

    total_students = db.query(Student).count()
    total_teachers = db.query(Teacher).count()
    pfe_projects = db.query(PFEProject).count()
    pre_registrations = db.query(PreRegistration).filter(PreRegistration.status == "pending").count()

    return DashboardStats(
        total_students=total_students,
        total_teachers=total_teachers,
        pfe_projects=pfe_projects,
        pre_registrations=pre_registrations
    )

@router.get("/student", response_model=StudentDashboard)
def get_student_dashboard(
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get student dashboard data"""
    if current_user.role != "student":
        from fastapi import HTTPException
        raise HTTPException(status_code=403, detail="Student access required")

    student = db.query(Student).filter(Student.id == current_user.id).first()
    if not student:
        from fastapi import HTTPException
        raise HTTPException(status_code=404, detail="Student profile not found")

    # Mock notifications count - in real app, this would be from a notifications table
    notifications = 5

    return StudentDashboard(
        average=student.average,
        credits=student.credits,
        pfe_status=student.pfe_status,
        notifications=notifications
    )

@router.get("/teacher", response_model=TeacherDashboard)
def get_teacher_dashboard(
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get teacher dashboard data"""
    if current_user.role != "teacher":
        from fastapi import HTTPException
        raise HTTPException(status_code=403, detail="Teacher access required")

    teacher = db.query(Teacher).filter(Teacher.id == current_user.id).first()
    if not teacher:
        from fastapi import HTTPException
        raise HTTPException(status_code=404, detail="Teacher profile not found")

    # Mock data - in real app, these would be calculated from actual data
    classes = 5
    today_sessions = 3
    supervisions = db.query(PFEProject).filter(PFEProject.supervisor_id == current_user.id).count()
    pending_reviews = 7  # Mock data

    return TeacherDashboard(
        classes=classes,
        today_sessions=today_sessions,
        supervisions=supervisions,
        pending_reviews=pending_reviews
    )