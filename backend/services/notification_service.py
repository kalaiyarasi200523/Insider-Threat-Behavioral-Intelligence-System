"""
Notification & Alert System Service
Milestone 4 Mandatory Core Backend Service
"""

import uuid
from datetime import datetime
from typing import List, Dict, Any, Optional

class NotificationItem:
    def __init__(
        self,
        title: str,
        message: str,
        notification_type: str,  # "WASTE COLLECTION ALERT", "RECYCLING OPPORTUNITY NOTIFICATION", "SUSTAINABILITY MILESTONE ALERT", "INVENTORY WARNING", "PLATFORM ANNOUNCEMENT"
        priority: str = "INFO",   # "INFO", "WARNING", "HIGH", "CRITICAL"
        role_target: str = "ALL", # "Facility Sorting Operator", "AI Vision Engineer", "Sustainability Sustainability Officer", "Administrator", "ALL"
        user_id: Optional[str] = None
    ):
        self.id = str(uuid.uuid4())[:8]
        self.title = title
        self.message = message
        self.type = notification_type
        self.priority = priority
        self.role_target = role_target
        self.user_id = user_id
        self.timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        self.is_read = False

    def to_dict(self) -> Dict[str, Any]:
        return {
            "id": self.id,
            "title": self.title,
            "message": self.message,
            "type": self.type,
            "priority": self.priority,
            "role_target": self.role_target,
            "user_id": self.user_id,
            "timestamp": self.timestamp,
            "is_read": self.is_read
        }

class NotificationStore:
    def __init__(self):
        self._notifications: List[NotificationItem] = []
        self._seed_default_notifications()

    def _seed_default_notifications(self):
        # 1. Collection Alert
        self._notifications.append(NotificationItem(
            title="Scheduled Waste Pick-up Pending",
            message="Batch #DENIM-884 (1,200 kg Indigo Cotton) collection is due at Loading Dock #3 today by 17:00.",
            notification_type="WASTE COLLECTION ALERT",
            priority="HIGH",
            role_target="Facility Sorting Operator"
        ))

        # 2. Recycling Opportunity
        self._notifications.append(NotificationItem(
            title="High Recyclability Batch Identified",
            message="Batch #NYLON-102 achieves 94% monofilament purity. High suitability for chemical depolymerization.",
            notification_type="RECYCLING OPPORTUNITY NOTIFICATION",
            priority="INFO",
            role_target="ALL"
        ))

        # 3. Sustainability Milestone
        self._notifications.append(NotificationItem(
            title="Q3 Carbon Reduction Target Reached!",
            message="Facility #04 has successfully diverted 50 Metric Tons of textile waste, avoiding 500,000 kg CO2e.",
            notification_type="SUSTAINABILITY MILESTONE ALERT",
            priority="INFO",
            role_target="Circularity Sustainability Officer"
        ))

        # 4. Inventory Warning
        self._notifications.append(NotificationItem(
            title="Hazardous Hardware Scrap Limit Nearing Cap",
            message="Bin #99 (Hardware Contaminated Garments) storage capacity is at 88%. Pre-treatment scheduled.",
            notification_type="INVENTORY WARNING",
            priority="WARNING",
            role_target="Facility Sorting Operator"
        ))

        # 5. Platform Announcement
        self._notifications.append(NotificationItem(
            title="System Maintenance & AI Vision Model Update v2.5",
            message="Optical camera scanning calibration will be performed tonight at 23:00 UTC. Zero downtime expected.",
            notification_type="PLATFORM ANNOUNCEMENT",
            priority="INFO",
            role_target="ALL"
        ))

    def get_all(self, role: Optional[str] = None) -> List[Dict[str, Any]]:
        if not role or role == "ALL" or role == "Administrator":
            return [n.to_dict() for n in self._notifications]
        return [n.to_dict() for n in self._notifications if n.role_target in [role, "ALL"]]

    def get_unread_count(self, role: Optional[str] = None) -> int:
        notifications = self.get_all(role)
        return sum(1 for n in notifications if not n["is_read"])

    def mark_read(self, notification_id: str) -> bool:
        for n in self._notifications:
            if n.id == notification_id:
                n.is_read = True
                return True
        return False

    def mark_all_read(self, role: Optional[str] = None) -> int:
        count = 0
        for n in self._notifications:
            if not role or role == "ALL" or role == "Administrator" or n.role_target in [role, "ALL"]:
                if not n.is_read:
                    n.is_read = True
                    count += 1
        return count

    def delete(self, notification_id: str) -> bool:
        for i, n in enumerate(self._notifications):
            if n.id == notification_id:
                del self._notifications[i]
                return True
        return False

    def create_announcement(self, title: str, message: str, priority: str = "INFO", role_target: str = "ALL") -> Dict[str, Any]:
        item = NotificationItem(
            title=title,
            message=message,
            notification_type="PLATFORM ANNOUNCEMENT",
            priority=priority,
            role_target=role_target
        )
        self._notifications.insert(0, item)
        return item.to_dict()

# Global Singleton Store
notification_store = NotificationStore()
