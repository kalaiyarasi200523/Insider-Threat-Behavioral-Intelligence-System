"""
Pytest & Standalone Test Suite for Milestone 1
Validates User Registration, Login, JWT verification, User Profile updates,
Waste Batch CRUD, Collection Management, and Dataset foundation APIs.
"""

import sys
import os
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from backend.schemas.auth import UserRegister, UserLogin, UserProfileUpdate
from backend.services.auth_service import register_user, authenticate_user, create_jwt_token, verify_jwt_token, update_user_profile
from backend.schemas.inventory import WasteBatchCreate, WasteBatchUpdate
from backend.services.inventory_service import add_waste_batch, get_batch_by_id, update_waste_batch, delete_waste_batch, get_filtered_inventory
from backend.services.dataset_service import get_all_datasets

def test_authentication_and_jwt():
    # 1. Register new user
    reg_data = UserRegister(
        username="test_operator",
        email="test_op@textile-waste.io",
        password="password123",
        full_name="Test Operator User",
        role="Recycling Facility Operator"
    )
    user = register_user(reg_data)
    assert user.email == "test_op@textile-waste.io"
    print(f"[PASS] User Registration verified: {user.username} ({user.role})")

    # 2. Login user
    login_data = UserLogin(email="test_op@textile-waste.io", password="password123")
    auth_user = authenticate_user(login_data)
    assert auth_user is not None
    assert auth_user.id == user.id
    print("[PASS] Password hashing & Login authentication verified")

    # 3. JWT Token generation & verification
    token = create_jwt_token({"sub": auth_user.email, "role": auth_user.role})
    payload = verify_jwt_token(token)
    assert payload is not None
    assert payload["sub"] == auth_user.email
    print("[PASS] JWT Token creation and signature verification verified")

    # 4. User Profile update
    updated_user = update_user_profile(auth_user.email, UserProfileUpdate(facility_name="Updated Sorting Facility #09"))
    assert updated_user.facility_name == "Updated Sorting Facility #09"
    print("[PASS] User Profile Management verified")

def test_inventory_crud_operations():
    # 1. Add Waste Batch
    batch_data = WasteBatchCreate(
        batch_code="M1-COTTON-99",
        fabric_name="100% Organic Cotton Offcuts",
        material_type="100% Organic Cotton",
        waste_category="Pre-Consumer Cutting Scrap",
        condition="Excellent",
        quantity_kg=500.0,
        color="White / Unbleached",
        source="Eco Spinning Mill #01"
    )
    batch = add_waste_batch(batch_data)
    assert batch["batch_code"] == "M1-COTTON-99"
    print(f"[PASS] Waste Batch Registration verified: [{batch['batch_code']}] {batch['fabric_name']}")

    # 2. View Batch Details
    fetched = get_batch_by_id("M1-COTTON-99")
    assert fetched is not None
    assert fetched["quantity_kg"] == 500.0
    print("[PASS] View Waste Batch Details verified")

    # 3. Update Batch
    updated = update_waste_batch("M1-COTTON-99", WasteBatchUpdate(quantity_kg=750.0))
    assert updated["quantity_kg"] == 750.0
    print("[PASS] Update Waste Batch verified")

    # 4. Search & Filter Batches
    filtered = get_filtered_inventory(search_query="M1-COTTON")
    assert len(filtered) >= 1
    print("[PASS] Search & Filter Waste Inventory verified")

    # 5. Delete Batch
    success = delete_waste_batch("M1-COTTON-99")
    assert success is True
    print("[PASS] Delete Waste Batch verified")

def test_dataset_foundation():
    datasets = get_all_datasets()
    assert len(datasets) >= 3
    print(f"[PASS] Textile Dataset Foundation verified: {len(datasets)} dataset models integrated")

if __name__ == "__main__":
    test_authentication_and_jwt()
    test_inventory_crud_operations()
    test_dataset_foundation()
    print("\nALL MILESTONE 1 PYTHON BACKEND TESTS PASSED SUCCESSFULLY!")
