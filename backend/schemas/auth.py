from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List, Dict, Any

class UserRegister(BaseModel):
    username: str = Field(..., min_length=3, description="Username")
    email: str = Field(..., description="Email address")
    password: str = Field(..., min_length=6, description="Password")
    full_name: str = Field(..., description="Full Name")
    role: str = Field(default="Recycling Facility Operator", description="User Role")
    facility_name: Optional[str] = "Global Textile Sorting Center #04"

class UserLogin(BaseModel):
    email: str = Field(..., description="Email address")
    password: str = Field(..., description="Password")

class UserProfile(BaseModel):
    id: str
    username: str
    email: str
    full_name: str
    role: str
    facility_name: str
    created_at: str

class UserProfileUpdate(BaseModel):
    full_name: Optional[str] = None
    facility_name: Optional[str] = None
    email: Optional[str] = None

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserProfile
