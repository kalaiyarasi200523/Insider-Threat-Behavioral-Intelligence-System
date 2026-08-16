"""
FastAPI Authentication & User Profile Routes (Milestone 1 Core API)
Exposes Registration, Login, JWT verification, and User Profile management.
"""

from fastapi import APIRouter, HTTPException, Depends, Header
from typing import Optional
from backend.schemas.auth import UserRegister, UserLogin, UserProfile, UserProfileUpdate, TokenResponse
from backend.services.auth_service import (
    register_user,
    authenticate_user,
    create_jwt_token,
    verify_jwt_token,
    get_user_by_email,
    update_user_profile
)

router = APIRouter(prefix="/api/auth", tags=["User Authentication & Profiles"])

def get_current_user_from_token(authorization: Optional[str] = Header(None)) -> UserProfile:
    if not authorization:
        raise HTTPException(status_code=401, detail="Authorization header missing.")
    
    token = authorization.replace("Bearer ", "").strip()
    payload = verify_jwt_token(token)
    if not payload or "sub" not in payload:
        raise HTTPException(status_code=401, detail="Invalid or expired JWT token.")
        
    user = get_user_by_email(payload["sub"])
    if not user:
        raise HTTPException(status_code=401, detail="User associated with token not found.")
        
    return user

@router.post("/register", response_model=TokenResponse)
def api_register(data: UserRegister):
    """
    Registers a new user account and returns JWT token.
    """
    try:
        user_profile = register_user(data)
        token = create_jwt_token({"sub": user_profile.email, "role": user_profile.role})
        return TokenResponse(access_token=token, user=user_profile)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/login", response_model=TokenResponse)
def api_login(credentials: UserLogin):
    """
    Authenticates email & password and returns JWT token.
    """
    user_profile = authenticate_user(credentials)
    if not user_profile:
        raise HTTPException(status_code=401, detail="Invalid email or password.")
        
    token = create_jwt_token({"sub": user_profile.email, "role": user_profile.role})
    return TokenResponse(access_token=token, user=user_profile)

@router.get("/me", response_model=UserProfile)
def api_get_current_user(current_user: UserProfile = Depends(get_current_user_from_token)):
    """
    Retrieves current authenticated user's profile details.
    """
    return current_user

@router.put("/profile", response_model=UserProfile)
def api_update_profile(
    update_data: UserProfileUpdate,
    current_user: UserProfile = Depends(get_current_user_from_token)
):
    """
    Updates authenticated user's profile information.
    """
    try:
        return update_user_profile(current_user.email, update_data)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
