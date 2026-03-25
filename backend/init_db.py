#!/usr/bin/env python
"""
Script to seed the database with initial admin user for testing
Run this script once to create the first admin account
"""

import sys
from pathlib import Path

# Add the backend app to the path
backend_path = Path(__file__).parent
sys.path.insert(0, str(backend_path))

# Use SQLite for initialization
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from app.models import Base, User, Profile
from app.services.auth import AuthService
import uuid

# Create SQLite database
DATABASE_URL = "sqlite:///./institute.db"
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def init_db():
    """Initialize database tables"""
    Base.metadata.create_all(bind=engine)
    print("✓ Database tables created")

def create_admin_user(email: str = "admin@institute.com", password: str = "admin123"):
    """Create default admin user"""
    db = SessionLocal()
    try:
        # Check if admin already exists
        existing = db.query(User).filter(User.email == email).first()
        if existing:
            print(f"✓ Admin user already exists: {email}")
            return
        
        # Create admin user
        user_id = str(uuid.uuid4())
        hashed_password = AuthService.get_password_hash(password)
        
        admin_user = User(
            id=user_id,
            email=email,
            hashed_password=hashed_password,
            role="admin",
            is_active=True
        )
        db.add(admin_user)
        db.flush()
        
        # Create profile
        profile = Profile(
            id=user_id,
            first_name="Admin",
            last_name="User"
        )
        db.add(profile)
        db.commit()
        
        print(f"✓ Admin user created: {email}")
        print(f"  Password: {password}")
        print(f"  ⚠️  Please change this password in production!")
        
    except Exception as e:
        print(f"✗ Error creating admin user: {e}")
        db.rollback()
    finally:
        db.close()

def main():
    print("🔧 Initializing Smart Institute Database\n")
    
    init_db()
    
    # Create initial admin user
    print("\n📝 Creating initial admin user...")
    create_admin_user()
    
    print("\n✅ Database initialization complete!")
    print("\nYou can now login with:")
    print("  Email: admin@institute.com")
    print("  Password: admin123")

if __name__ == "__main__":
    main()
