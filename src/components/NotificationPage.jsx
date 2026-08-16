import React, { useState, useEffect } from 'react';
import { Bell, AlertTriangle, Info, AlertOctagon, Check, CheckCheck, Trash2, Megaphone, PlusCircle } from 'lucide-react';

export function NotificationPage({ userRole }) {
  const [notifications, setNotifications] = useState([]);
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [priorityFilter, setPriorityFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);

  // Admin Announcement Modal State
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [announcementTitle, setAnnouncementTitle] = useState('');
  const [announcementMsg, setAnnouncementMsg] = useState('');
  const [announcementPriority, setAnnouncementPriority] = useState('INFO');

  useEffect(() => {
    fetchNotifications();
  }, [userRole, typeFilter, priorityFilter]);

  const fetchNotifications = async () => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:8000/api/notifications?role=${encodeURIComponent(userRole || 'ALL')}`);
      if (res.ok) {
        const data = await res.json();
        setNotifications(data);
        setLoading(false);
        return;
      }
    } catch (err) {
      console.warn('Backend notifications offline. Using mock store.');
    }

    setNotifications(getFallbackNotifications());
    setLoading(false);
  };

  const markRead = async (id) => {
    try {
      await fetch(`http://localhost:8000/api/notifications/${id}/read`, { method: 'PATCH' });
    } catch (err) {}
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, is_read: true } : n));
  };

  const markAllRead = async () => {
    try {
      await fetch(`http://localhost:8000/api/notifications/read-all?role=${encodeURIComponent(userRole || 'ALL')}`, { method: 'PATCH' });
    } catch (err) {}
    setNotifications(prev => prev.map(n => ({ ...n, is_read: true })));
  };

  const deleteNotification = async (id) => {
    try {
      await fetch(`http://localhost:8000/api/notifications/${id}`, { method: 'DELETE' });
    } catch (err) {}
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const handleCreateAnnouncement = async (e) => {
    e.preventDefault();
    if (!announcementTitle || !announcementMsg) return;

    try {
      const res = await fetch('http://localhost:8000/api/notifications/announcement', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: announcementTitle,
          message: announcementMsg,
          priority: announcementPriority,
          role_target: 'ALL'
        })
      });
      if (res.ok) {
        setShowAdminModal(false);
        setAnnouncementTitle('');
        setAnnouncementMsg('');
        fetchNotifications();
        return;
      }
    } catch (err) {}

    // Fallback locally
    const newAnn = {
      id: "ANN-" + Math.floor(Math.random()*1000),
      title: announcementTitle,
      message: announcementMsg,
      type: "PLATFORM ANNOUNCEMENT",
      priority: announcementPriority,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      is_read: false
    };
    setNotifications([newAnn, ...notifications]);
    setShowAdminModal(false);
    setAnnouncementTitle('');
    setAnnouncementMsg('');
  };

  // Filtered notifications
  const filteredNotes = notifications.filter(n => {
    if (typeFilter !== 'ALL' && n.type !== typeFilter) return false;
    if (priorityFilter !== 'ALL' && n.priority !== priorityFilter) return false;
    return true;
  });

  const priorityStyle = (priority) => {
    switch (priority) {
      case 'CRITICAL': return 'bg-red-950/80 text-red-300 border-red-500/50';
      case 'HIGH': return 'bg-amber-950/80 text-amber-300 border-amber-500/50';
      case 'WARNING': return 'bg-orange-950/80 text-orange-300 border-orange-500/50';
      default: return 'bg-slate-800 text-cyan-300 border-slate-700';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-panel rounded-xl p-5 border border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-100">Notification & Alert Center</h2>
              <p className="text-xs text-slate-400">Real-time waste collection alerts, recycling opportunities & platform announcements</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {userRole === 'Administrator' && (
              <button
                onClick={() => setShowAdminModal(true)}
                className="py-2 px-3.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-2 transition"
              >
                <PlusCircle className="w-4 h-4" /> Issue Announcement
              </button>
            )}

            <button
              onClick={markAllRead}
              className="py-2 px-3.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-400 font-bold text-xs flex items-center gap-2 border border-slate-700 transition"
            >
              <CheckCheck className="w-4 h-4" /> Mark All as Read
            </button>
          </div>
        </div>
      </div>

      {/* Filter Controls */}
      <div className="glass-panel rounded-xl p-4 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div>
            <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Notification Type</label>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="bg-slate-950 border border-slate-700 text-xs text-slate-200 rounded px-3 py-1.5 focus:outline-none focus:border-emerald-500"
            >
              <option value="ALL">All Notification Types</option>
              <option value="WASTE COLLECTION ALERT">Waste Collection Alerts</option>
              <option value="RECYCLING OPPORTUNITY NOTIFICATION">Recycling Opportunities</option>
              <option value="SUSTAINABILITY MILESTONE ALERT">Sustainability Milestones</option>
              <option value="INVENTORY WARNING">Inventory Warnings</option>
              <option value="PLATFORM ANNOUNCEMENT">Platform Announcements</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Priority Level</label>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="bg-slate-950 border border-slate-700 text-xs text-slate-200 rounded px-3 py-1.5 focus:outline-none focus:border-emerald-500"
            >
              <option value="ALL">All Priorities</option>
              <option value="CRITICAL">Critical</option>
              <option value="HIGH">High</option>
              <option value="WARNING">Warning</option>
              <option value="INFO">Info</option>
            </select>
          </div>
        </div>

        <div className="text-xs font-mono text-slate-400">
          Showing <strong className="text-emerald-400">{filteredNotes.length}</strong> alerts
        </div>
      </div>

      {/* Notification List */}
      <div className="space-y-3">
        {filteredNotes.length === 0 ? (
          <div className="glass-panel rounded-xl p-10 text-center text-slate-500 text-xs">
            No notification alerts match the selected filters.
          </div>
        ) : (
          filteredNotes.map(item => (
            <div
              key={item.id}
              className={`glass-panel rounded-xl p-4 border transition flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                item.is_read ? 'border-slate-800/60 opacity-80' : 'border-emerald-500/40 bg-slate-900/90'
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${priorityStyle(item.priority)}`}>
                    {item.priority}
                  </span>
                  <span className="text-xs font-mono font-bold text-emerald-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                    {item.type}
                  </span>
                  {!item.is_read && (
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                  )}
                </div>

                <h4 className="text-base font-bold text-slate-100">{item.title}</h4>
                <p className="text-xs text-slate-300 leading-relaxed">{item.message}</p>
                <div className="text-[11px] text-slate-500 font-mono">Timestamp: {item.timestamp}</div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {!item.is_read && (
                  <button
                    onClick={() => markRead(item.id)}
                    className="py-1.5 px-3 rounded bg-emerald-950 hover:bg-emerald-900 text-emerald-300 text-xs font-semibold border border-emerald-800 flex items-center gap-1.5"
                  >
                    <Check className="w-3.5 h-3.5" /> Mark Read
                  </button>
                )}
                <button
                  onClick={() => deleteNotification(item.id)}
                  className="p-1.5 rounded bg-slate-800 hover:bg-red-950/80 hover:text-red-300 text-slate-400 border border-slate-700 transition"
                  title="Delete Notification"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Admin Announcement Modal */}
      {showAdminModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel rounded-2xl p-6 w-full max-w-lg border border-slate-800 shadow-2xl">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-800">
              <Megaphone className="w-5 h-5 text-indigo-400" />
              <h3 className="text-lg font-bold text-slate-100">Issue Platform Announcement</h3>
            </div>

            <form onSubmit={handleCreateAnnouncement} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Announcement Title</label>
                <input
                  type="text"
                  value={announcementTitle}
                  onChange={(e) => setAnnouncementTitle(e.target.value)}
                  placeholder="e.g. System Maintenance Notice"
                  className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Priority Level</label>
                <select
                  value={announcementPriority}
                  onChange={(e) => setAnnouncementPriority(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                >
                  <option value="INFO">INFO</option>
                  <option value="WARNING">WARNING</option>
                  <option value="HIGH">HIGH</option>
                  <option value="CRITICAL">CRITICAL</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Announcement Message</label>
                <textarea
                  value={announcementMsg}
                  onChange={(e) => setAnnouncementMsg(e.target.value)}
                  placeholder="Describe the platform announcement..."
                  rows={4}
                  className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                  required
                ></textarea>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAdminModal(false)}
                  className="py-2 px-4 rounded bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="py-2 px-4 rounded bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white"
                >
                  Publish Announcement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function getFallbackNotifications() {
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
    },
    {
      id: "N4",
      title: "Hazardous Hardware Scrap Limit Nearing Cap",
      message: "Bin #99 (Hardware Contaminated Garments) storage capacity is at 88%. Pre-treatment scheduled.",
      type: "INVENTORY WARNING",
      priority: "WARNING",
      timestamp: "2026-08-14 11:05",
      is_read: false
    }
  ];
}
