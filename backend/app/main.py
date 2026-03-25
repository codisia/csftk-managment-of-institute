
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.routers import auth_router, dashboard_router, pfe_router, eligibility_router, admin_router

app = FastAPI(
    title="Smart Institute API",
    description="Backend API for Institute Management Platform (Supabase)",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth_router)
app.include_router(dashboard_router)
app.include_router(pfe_router)
app.include_router(eligibility_router)
app.include_router(admin_router)

@app.get("/")
def root():
    return {"message": "Smart Institute API is running (Supabase Backend)", "version": "1.0.0"}

@app.get("/health")
def health_check():
    return {"status": "healthy", "database": "supabase"}
