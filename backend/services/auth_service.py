"""
Authentication & User Management Service (Milestone 1 Core)
Handles Registration, JWT Token generation & validation, User Profiles,
and Role-Based Authorization.
"""

import uuid
import hashlib
import hmac
import json
import base64
from datetime import datetime, timedelta
from typing import Dict, Any, Optional, List
from backend.schemas.auth import UserRegister, UserLogin, UserProfile, UserProfileUpdate

SECRET_KEY = "textile-waste-platform-super-secret-jwt-key-2026"
ALGORITHM = "HS256"

# In-memory user database
USERS_DB: Dict[str, Dict[str, Any]] = {
    "operator@textile-waste.io": {
        "id": "USR-001",
        "username": "elena_rostova",
        "email": "operator@textile-waste.io",
        "password_hash": hashlib.sha256("password123".encode()).hexdigest(),
        "full_name": "Elena Rostova",
        "role": "Recycling Facility Operator",
        "facility_name": "Global Textile Sorting Center #04",
        "created_at": "2026-07-01 09:00:00"
    },
    "auditor@textile-waste.io": {
        "id": "USR-002",
        "username": "dr_aris_thorne",
        "email": "auditor@textile-waste.io",
        "password_hash": hashlib.sha256("password123".encode()).hexdigest(),
        "full_name": "Dr. Aris Thorne",
        "role": "AI Vision Engineer",
        "facility_name": "Advanced Material Analytics Lab",
        "created_at": "2026-07-01 09:00:00"
    },
    "eco@textile-waste.io": {
        "id": "USR-003",
        "username": "maya_lin",
        "email": "eco@textile-waste.io",
        "password_hash": hashlib.sha256("password123".encode()).hexdigest(),
        "full_name": "Maya Lin",
        "role": "Sustainability Manager",
        "facility_name": "EU Circular Economy Directorate",
        "created_at": "2026-07-01 09:00:00"
    },
    "admin@textile-waste.io": {
        "id": "USR-004",
        "username": "admin_sys",
        "email": "admin@textile-waste.io",
        "password_hash": hashlib.sha256("password123".encode()).hexdigest(),
        "full_name": "System Administrator",
        "role": "Administrator",
        "facility_name": "Platform HQ",
        "created_at": "2026-07-01 09:00:00"
    }
}

def hash_password(password: str) -> str:
    return hashlib.sha256(password.encode()).hexdigest()

def create_jwt_token(payload: dict, expires_delta: Optional[timedelta] = None) -> str:
    to_encode = payload.copy()
    expire = datetime.utcnow() + (expires_delta or timedelta(hours=24))
    to_encode.update({"exp": int(expire.timestamp())})
    
    header = {"alg": "HS256", "typ": "JWT"}
    header_b64 = base64.urlsafe_b64encode(json.dumps(header).encode()).decode().rstrip("=")
    payload_b64 = base64.urlsafe_b64encode(json.dumps(to_encode).encode()).decode().rstrip("=")
    
    signature_input = f"{header_b64}.{payload_b64}".encode()
    signature = hmac.new(SECRET_KEY.encode(), signature_input, hashlib.sha256).digest()
    signature_b64 = base64.urlsafe_b64encode(signature).decode().rstrip("=")
    
    return f"{header_b64}.{payload_b64}.{signature_b64}"

def verify_jwt_token(token: str) -> Optional[dict]:
    try:
        parts = token.split(".")
        if len(parts) != 3:
            return None
        header_b64, payload_b64, signature_b64 = parts
        
        signature_input = f"{header_b64}.{payload_b64}".encode()
        expected_sig = hmac.new(SECRET_KEY.encode(), signature_input, hashlib.sha256).digest()
        expected_sig_b64 = base64.urlsafe_b64encode(expected_sig).decode().rstrip("=")
        
        if not hmac.compare_digest(signature_b64, expected_sig_b64):
            return None
            
        padding = "=" * (4 - len(payload_b64) % 4)
        payload = json.loads(base64.urlsafe_b64decode(payload_b64 + padding).decode())
        
        if payload.get("exp") and datetime.utcnow().timestamp() > payload["exp"]:
            return None
            
        return payload
    except Exception:
        return None

def register_user(data: UserRegister) -> UserProfile:
    email_clean = data.email.lower().strip()
    if email_clean in USERS_DB:
        raise ValueError("User with this email already exists.")
        
    user_id = f"USR-{str(uuid.uuid4())[:6].upper()}"
    now_str = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    
    user_record = {
        "id": user_id,
        "username": data.username,
        "email": email_clean,
        "password_hash": hash_password(data.password),
        "full_name": data.full_name,
        "role": data.role,
        "facility_name": data.facility_name or "Global Sorting Center #04",
        "created_at": now_str
    }
    
    USERS_DB[email_clean] = user_record
    
    return UserProfile(
        id=user_id,
        username=data.username,
        email=email_clean,
        full_name=data.full_name,
        role=data.role,
        facility_name=user_record["facility_name"],
        created_at=now_str
    )

def authenticate_user(credentials: UserLogin) -> Optional[UserProfile]:
    email_clean = credentials.email.lower().strip()
    user = USERS_DB.get(email_clean)
    if not user:
        return None
        
    if user["password_hash"] != hash_password(credentials.password):
        return None
        
    return UserProfile(
        id=user["id"],
        username=user["username"],
        email=user["email"],
        full_name=user["full_name"],
        role=user["role"],
        facility_name=user["facility_name"],
        created_at=user["created_at"]
    )

def get_user_by_email(email: str) -> Optional[UserProfile]:
    user = USERS_DB.get(email.lower().strip())
    if not user:
        return None
    return UserProfile(
        id=user["id"],
        username=user["username"],
        email=user["email"],
        full_name=user["full_name"],
        role=user["role"],
        facility_name=user["facility_name"],
        created_at=user["created_at"]
    )

def update_user_profile(email: str, update_data: UserProfileUpdate) -> UserProfile:
    email_clean = email.lower().strip()
    user = USERS_DB.get(email_clean)
    if not user:
        raise ValueError("User not found.")
        
    if update_data.full_name:
        user["full_name"] = update_data.full_name
    if update_data.facility_name:
        user["facility_name"] = update_data.facility_name
    if update_data.email and update_data.email.lower() != email_clean:
        new_email = update_data.email.lower().strip()
        user["email"] = new_email
        USERS_DB[new_email] = user
        del USERS_DB[email_clean]
        
    return UserProfile(
        id=user["id"],
        username=user["username"],
        email=user["email"],
        full_name=user["full_name"],
        role=user["role"],
        facility_name=user["facility_name"],
        created_at=user["created_at"]
    )
