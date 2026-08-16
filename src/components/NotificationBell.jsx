import React, { useState, useEffect } from 'react';
import { Bell, AlertTriangle, Info, AlertOctagon, Check, CheckCheck, Trash2, Megaphone } from 'lucide-react';

export function NotificationBell({ userRole, onOpenNotificationPage }) {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 10000);
    return () => clearInterval(interval);
  }, [userRole]);

  const fetchNotifications = async () => {
    try {
      const res = await fetch(`http://localhost:8000/api/notifications?role=${encodeURIComponent(userRole || 'ALL')}`);
      if (res.ok) {
        const data = await res.json();
        setNotifications(data);
        setUnreadCount(data.filter(n => !n.is_read).length);
        return;
      }
    } catch (err) {
      console.warn('Backend notifications offline. Using mock store.');
    }

    // Client-side fallback state
    setNotifications(getFallbackNotifications(userRole));
    setUnreadCount(3);
  };

  const markRead = async (id, e) => {
    e.stopPropagation();
    try {
      await fetch(`http://localhost:8000/api/notifications/${id}/read`, { method: 'PATCH' });
    } catch (err) {}
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, is_read: true } : n));
    setUnreadCount(prev => Math.max(0, prev - 1));
  };

  const markAllRead = async () => {
    try {
      await fetch(`http://localhost:8000/api/notifications/read-all?role=${encodeURIComponent(userRole || 'ALL')}`, { method: 'PATCH' });
    } catch (err) {}
    setNotifications(prev => prev.map(n => ({ ...n, is_read: true })));
    setUnreadCount(0);
  };

  const priorityStyle = (priority) => {
    switch (priority) {
      case 'CRITICAL': return 'bg-red-950/80 text-red-300 border-red-500/50';
      case 'HIGH': return 'bg-amber-950/80 text-amber-300 border-amber-500/50';
      case 'WARNING': return 'bg-orange-950/80 text-orange-300 border-orange-500/50';
      default: return 'bg-slate-800 text-cyan-300 border-slate-700';
    }
  };

  return (
    <div className="relative">
      {/* Bell Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-800 text-slate-200 transition"
        title="Notification & Alert Center"
      >
        <Bell className="w-5 h-5 text-emerald-400" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white font-mono text-[10px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center border border-slate-950 animate-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Popover Dropdown */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 sm:w-96 glass-panel rounded-xl border border-slate-800 shadow-2xl z-50 overflow-hidden">
          <div className="flex items-center justify-between p-3.5 border-b border-slate-800 bg-slate-950/60">
            <div className="flex items-center gap-2">
              <Bell className="w-4 h-4 text-emerald-400" />
              <span className="font-bold text-xs text-slate-200">Alert Notifications ({unreadCount} Unread)</span>
            </div>
            {unreadCount > 0 && (
              <button onClick={markAllRead} className="text-[11px] text-emerald-400 hover:underline flex items-center gap-1">
                <CheckCheck className="w-3.5 h-3.5" /> Mark All Read
              </button>
            )}
          </div>

          <div className="max-h-80 overflow-y-auto divide-y divide-slate-800/60">
            {notifications.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-500">No notifications available</div>
            ) : (
              notifications.slice(0, 5).map(item => (
                <div
                  key={item.id}
                  className={`p-3.5 transition flex items-start justify-between gap-2 ${
                    item.is_read ? 'bg-slate-950/20 opacity-75' : 'bg-slate-900/60'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className={`px-1.5 py-0.5 rounded text-[9px] font-mono font-bold border ${priorityStyle(item.priority)}`}>
                        {item.priority}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">{item.type}</span>
                    </div>
                    <h5 className="text-xs font-bold text-slate-100">{item.title}</h5>
                    <p className="text-[11px] text-slate-300 leading-snug">{item.message}</p>
                    <div className="text-[10px] text-slate-500 font-mono pt-1">{item.timestamp}</div>
                  </div>

                  {!item.is_read && (
                    <button
                      onClick={(e) => markRead(item.id, e)}
                      className="p-1 rounded text-slate-400 hover:text-emerald-400 hover:bg-slate-800 shrink-0"
                      title="Mark as read"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))
            )}
          </div>

          <div className="p-2.5 border-t border-slate-800 bg-slate-950/80 text-center">
            <button
              onClick={() => {
                setIsOpen(false);
                if (onOpenNotificationPage) onOpenNotificationPage();
              }}
              className="text-xs font-bold text-emerald-400 hover:underline"
            >
              Open Full Notifications Dashboard &rarr;
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function getFallbackNotifications(role) {
  return [
    {
      id: "N1",
      title: "Scheduled Waste Pick-up Pending",
      message: "Batch #DENIM-884 (1,200 kg Indigo Cotton) collection is due at Loading Dock #3 today by 17:00.",
      type: "WASTE COLLECTION ALERT",
      priority: "HIGH",
      timestamp: "2026-08-16 08:30",
      is_read: false
    },
    {
      id: "N2",
      title: "High Recyclability Batch Identified",
      message: "Batch #NYLON-102 achieves 94% monofilament purity. High suitability for chemical depolymerization.",
      type: "RECYCLING OPPORTUNITY NOTIFICATION",
      priority: "INFO",
      timestamp: "2026-08-16 07:15",
      is_read: false
    },
    {
      id: "N3",
      title: "Q3 Carbon Reduction Target Reached!",
      message: "Facility #04 has successfully diverted 50 Metric Tons of textile waste, avoiding 500,000 kg CO2e.",
      type: "SUSTAINABILITY MILESTONE ALERT",
      priority: "INFO",
      timestamp: "2026-08-15 14:20",
      is_read: true
    }
  ];
}
