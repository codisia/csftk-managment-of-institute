from app.models import Student
from app.schemas import PFEEligibilityResponse
from sqlalchemy.orm import Session

class PFEEligibilityService:
    @staticmethod
    def check_eligibility(student: Student) -> PFEEligibilityResponse:
        """
        Check PFE eligibility based on:
        - Credits >= 100
        - Average >= 10.0 for eligible, < 10.0 for conditional
        """
        reasons = []

        # Check credits
        if student.credits < 100:
            return PFEEligibilityResponse(
                eligible=False,
                status="not_eligible",
                reasons=[f"Insufficient credits: {student.credits}/100 required"]
            )

        # Check average
        if student.average < 10.0:
            return PFEEligibilityResponse(
                eligible=False,
                status="conditional",
                reasons=[f"Average below 10.0: {student.average}. May be eligible with additional requirements."]
            )

        # Eligible
        return PFEEligibilityResponse(
            eligible=True,
            status="eligible",
            reasons=["Student meets all PFE eligibility requirements"]
        )

    @staticmethod
    def get_student_eligibility(db: Session, student_id: str) -> PFEEligibilityResponse:
        student = db.query(Student).filter(Student.id == student_id).first()
        if not student:
            return PFEEligibilityResponse(
                eligible=False,
                status="not_eligible",
                reasons=["Student not found"]
            )

        return PFEEligibilityService.check_eligibility(student)