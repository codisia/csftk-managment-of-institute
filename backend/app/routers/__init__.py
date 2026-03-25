from .auth_supabase import router as auth_router
from .dashboard import router as dashboard_router
from .pfe import router as pfe_router
from .eligibility import router as eligibility_router
from .admin import router as admin_router

__all__ = ["auth_router", "dashboard_router", "pfe_router", "eligibility_router", "admin_router"]