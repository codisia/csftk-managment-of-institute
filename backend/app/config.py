from pydantic_settings import BaseSettings
from typing import Optional

class Settings(BaseSettings):
    # Database - Not using SQLite anymore, using Supabase
    database_url: str = ""

    # Supabase - REQUIRED
    supabase_url: str = ""
    supabase_anon_key: str = ""
    supabase_service_role_key: str = ""

    # JWT
    jwt_secret_key: str = "your-secret-key"
    jwt_algorithm: str = "HS256"
    jwt_expiration_hours: int = 24

    # CORS
    cors_origins: list[str] = ["http://localhost:3000", "http://localhost:5173", "http://localhost:5174"]

    class Config:
        env_file = ".env"
        case_sensitive = False

settings = Settings()

# Validate Supabase credentials
if not settings.supabase_url or not settings.supabase_anon_key:
    raise ValueError("SUPABASE_URL and SUPABASE_ANON_KEY must be set in .env file")