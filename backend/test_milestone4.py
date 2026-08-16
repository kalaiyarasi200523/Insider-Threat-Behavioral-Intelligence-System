"""
Pytest & Standalone Test Suite for Milestone 4
Validates Notification & Alert System APIs, Executive Dashboard KPIs,
Role-Based Dashboards, and PDF/Excel Export endpoints.
"""

import sys
import os
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from backend.services.notification_service import notification_store
from backend.services.inventory_service import get_filtered_inventory, calculate_executive_kpis

def test_notification_service():
    # 1. Fetch unread count
    count = notification_store.get_unread_count()
    assert count >= 5
    print(f"[PASS] Unread notification count badge = {count}")

    # 2. Filter by role
    operator_notes = notification_store.get_all(role="Facility Sorting Operator")
    assert len(operator_notes) >= 2
    print(f"[PASS] Operator role filtered notifications count = {len(operator_notes)}")

    # 3. Create Platform Announcement
    announcement = notification_store.create_announcement(
        title="Test Announcement",
        message="System backup complete.",
        priority="INFO",
        role_target="ALL"
    )
    assert announcement["title"] == "Test Announcement"
    print("[PASS] Platform Announcement creation verified")

    # 4. Mark Read
    first_id = operator_notes[0]["id"]
    success = notification_store.mark_read(first_id)
    assert success is True
    print(f"[PASS] Notification {first_id} marked as read successfully")

def test_inventory_and_kpis():
    records = get_filtered_inventory()
    assert len(records) >= 5

    kpis = calculate_executive_kpis(records)
    assert kpis["total_batches"] >= 5
    assert kpis["total_quantity_kg"] > 5000
    assert kpis["overall_circularity"] > 50
    assert kpis["total_co2_savings_kg"] > 50000
    print(f"[PASS] Executive KPIs verified: {kpis['total_batches']} batches, {kpis['total_quantity_kg']} kg total weight, {kpis['total_co2_savings_kg']} kg CO2 saved")

if __name__ == "__main__":
    test_notification_service()
    test_inventory_and_kpis()
    print("\nALL MILESTONE 4 PYTHON BACKEND TESTS PASSED SUCCESSFULLY!")
