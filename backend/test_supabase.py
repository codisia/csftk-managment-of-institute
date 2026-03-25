#!/usr/bin/env python
"""Test Supabase connection"""
import sys
sys.path.insert(0, '.')

try:
    from app.config import settings
    print(f"✓ Config loaded")
    print(f"  Supabase URL: {settings.supabase_url[:50]}...")
    print(f"  Supabase Key: {settings.supabase_anon_key[:20]}...")
    
    from app.services.supabase_client import supabase
    print(f"✓ Supabase client initialized")
    
    # Test connection
    health = supabase.health()
    print(f"✓ Supabase connection successful")
    
except Exception as e:
    print(f"✗ Error: {e}")
    import traceback
    traceback.print_exc()
