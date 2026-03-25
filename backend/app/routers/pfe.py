from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import PFEProject, Student
from app.schemas import PFEProjectCreate, PFEProjectUpdate, PFEProject, PFEEligibilityResponse
from app.services.pfe_eligibility import PFEEligibilityService
from app.routers.auth import get_current_user

router = APIRouter(prefix="/pfe", tags=["pfe"])

@router.post("/eligibility", response_model=PFEEligibilityResponse)
def check_pfe_eligibility(
    request: dict,  # Simplified for now
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Check PFE eligibility for a student"""
    if current_user.role not in ["admin", "student"]:
        raise HTTPException(status_code=403, detail="Not authorized")

    student_id = request.get("student_id") or current_user.id

    return PFEEligibilityService.get_student_eligibility(db, student_id)

@router.post("/", response_model=PFEProject)
def create_pfe_project(
    project: PFEProjectCreate,
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Create a new PFE project"""
    if current_user.role != "student":
        raise HTTPException(status_code=403, detail="Only students can create PFE projects")

    # Check if student is eligible
    eligibility = PFEEligibilityService.get_student_eligibility(db, current_user.id)
    if not eligibility.eligible and eligibility.status == "not_eligible":
        raise HTTPException(status_code=400, detail="Student is not eligible for PFE")

    # Check if student already has a project
    existing_project = db.query(PFEProject).filter(PFEProject.student_id == current_user.id).first()
    if existing_project:
        raise HTTPException(status_code=400, detail="Student already has a PFE project")

    db_project = PFEProject(**project.dict())
    db.add(db_project)
    db.commit()
    db.refresh(db_project)
    return db_project

@router.get("/", response_model=list[PFEProject])
def get_pfe_projects(
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get PFE projects based on user role"""
    if current_user.role == "admin":
        return db.query(PFEProject).all()
    elif current_user.role == "student":
        return db.query(PFEProject).filter(PFEProject.student_id == current_user.id).all()
    elif current_user.role == "teacher":
        return db.query(PFEProject).filter(PFEProject.supervisor_id == current_user.id).all()
    else:
        raise HTTPException(status_code=403, detail="Not authorized")

@router.put("/{project_id}", response_model=PFEProject)
def update_pfe_project(
    project_id: int,
    project_update: PFEProjectUpdate,
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Update a PFE project"""
    db_project = db.query(PFEProject).filter(PFEProject.id == project_id).first()
    if not db_project:
        raise HTTPException(status_code=404, detail="Project not found")

    # Check permissions
    if current_user.role == "student" and db_project.student_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")
    elif current_user.role == "teacher" and db_project.supervisor_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    for key, value in project_update.dict(exclude_unset=True).items():
        setattr(db_project, key, value)

    db.commit()
    db.refresh(db_project)
    return db_project