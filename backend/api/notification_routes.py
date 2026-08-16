"""
FastAPI Notification & Alert System Endpoints
Milestone 4 Mandatory Core Backend API
"""

from fastapi import APIRouter, HTTPException, Query
from pydantic import BaseModel
from typing import Optional, List
from backend.services.notification_service import notification_store

router = APIRouter(prefix="/api/notifications", tags=["Notification & Alert System"])

class AnnouncementRequest(BaseModel):
    title: str
    message: str
    priority: str = "INFO"
    role_target: str = "ALL"

@router.get("/")
def get_notifications(role: Optional[str] = Query(None, description="User role filter")):
    """
    Retrieves notification alerts filtered by user role.
    """
    return notification_store.get_all(role=role)

@router.get("/unread-count")
def get_unread_count(role: Optional[str] = Query(None, description="User role filter")):
    """
    Retrieves total unread notification count badge.
    """
    return {"unread_count": notification_store.get_unread_count(role=role)}

@router.patch("/{notification_id}/read")
def mark_notification_read(notification_id: str):
    """
    Marks a specific notification item as read.
    """
    success = notification_store.mark_read(notification_id)
    if not success:
        raise HTTPException(status_code=404, detail="Notification ID not found")
    return {"status": "success", "id": notification_id, "is_read": True}

@router.patch("/read-all")
def mark_all_notifications_read(role: Optional[str] = Query(None)):
    """
    Marks all notifications as read for current user/role.
    """
    count = notification_store.mark_all_read(role=role)
    return {"status": "success", "marked_read_count": count}

@router.delete("/{notification_id}")
def delete_notification(notification_id: str):
    """
    Deletes a notification item.
    """
    success = notification_store.delete(notification_id)
    if not success:
        raise HTTPException(status_code=404, detail="Notification ID not found")
    return {"status": "success", "deleted_id": notification_id}

@router.post("/announcement")
def create_announcement(payload: AnnouncementRequest):
    """
    Allows Administrators to issue platform-wide announcements.
    """
    item = notification_store.create_announcement(
        title=payload.title,
        message=payload.message,
        priority=payload.priority,
        role_target=payload.role_target
    )
    return {"status": "created", "notification": item}
