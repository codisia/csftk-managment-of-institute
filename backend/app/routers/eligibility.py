from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.services.pfe_eligibility import PFEEligibilityService
from app.routers.auth import get_current_user

router = APIRouter(prefix="/eligibility", tags=["eligibility"])

@router.post("/check", response_model=dict)
def check_eligibility(
    request: dict,
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Check PFE eligibility and return JSON response with status and reason"""
    if current_user.role not in ["admin", "student"]:
        raise HTTPException(status_code=403, detail="Not authorized")

    student_id = request.get("student_id") or current_user.id

    eligibility = PFEEligibilityService.get_student_eligibility(db, student_id)

    # Format response as specified
    return {
        "status": eligibility.status,
        "reason": eligibility.reasons[0] if eligibility.reasons else ""
    }