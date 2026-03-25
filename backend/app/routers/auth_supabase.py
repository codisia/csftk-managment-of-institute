from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel
from app.services.supabase_client import supabase

router = APIRouter(prefix="/auth", tags=["authentication"])

class SignUpRequest(BaseModel):
    email: str
    password: str
    first_name: str = ""
    last_name: str = ""
    role: str = "student"

class LoginRequest(BaseModel):
    email: str
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"

@router.post("/register", response_model=Token)
async def register(data: SignUpRequest):
    """Register a new user with Supabase"""
    try:
        # Create user in Supabase Auth
        auth_response = supabase.auth.sign_up({
            "email": data.email,
            "password": data.password,
        })
        
        if not auth_response.user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Failed to create user account"
            )
        
        user_id = auth_response.user.id
        
        # Create user record in users table
        supabase.table("users").insert({
            "id": user_id,
            "email": data.email,
            "role": data.role,
            "is_active": True,
        }).execute()
        
        # Create profile record
        supabase.table("profiles").insert({
            "id": user_id,
            "first_name": data.first_name,
            "last_name": data.last_name,
        }).execute()
        
        # Get the session
        session_response = supabase.auth.sign_in_with_password({
            "email": data.email,
            "password": data.password,
        })
        
        return Token(access_token=session_response.session.access_token)
        
    except Exception as e:
        error_msg = str(e)
        if "already registered" in error_msg.lower():
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already registered"
            )
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Registration failed: {error_msg}"
        )

@router.post("/login", response_model=Token)
async def login(data: LoginRequest):
    """Login user with email and password"""
    try:
        response = supabase.auth.sign_in_with_password({
            "email": data.email,
            "password": data.password,
        })
        
        if not response.session:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid credentials"
            )
        
        return Token(access_token=response.session.access_token)
        
    except Exception as e:
        error_msg = str(e)
        if "invalid" in error_msg.lower() or "credentials" in error_msg.lower():
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password"
            )
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Login failed"
        )

@router.get("/me")
async def get_current_user(authorization: str = None):
    """Get current user info"""
    try:
        if not authorization or not authorization.startswith("Bearer "):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Missing or invalid token"
            )
        
        token = authorization.split(" ")[1]
        
        # Get user from auth
        user = supabase.auth.get_user(token)
        
        if not user.user:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid token"
            )
        
        # Get user details from users table
        user_data = supabase.table("users").select("*").eq("id", user.user.id).single().execute()
        
        # Get profile
        profile_data = supabase.table("profiles").select("*").eq("id", user.user.id).single().execute()
        
        return {
            "id": user.user.id,
            "email": user_data.data.get("email"),
            "role": user_data.data.get("role"),
            "profile": {
                "first_name": profile_data.data.get("first_name"),
                "last_name": profile_data.data.get("last_name"),
            }
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Failed to fetch user data"
        )
