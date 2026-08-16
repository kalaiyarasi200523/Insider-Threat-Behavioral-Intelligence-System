import React, { useState } from 'react';
import { Activity, GitMerge, Package, Recycle, FileText, Leaf, LogOut, BarChart3, UserCheck, Bell, User } from 'lucide-react';
import { NotificationBell } from './NotificationBell';
import { UserProfileModal } from './UserProfileModal';

export function Navbar({ activeTab, setActiveTab, user, onLogout, onUpdateUser }) {
  const [showProfileModal, setShowProfileModal] = useState(false);

  // Official Chronological Milestone Tabs Order (Milestone 1 -> Milestone 2 -> Milestone 3 -> Milestone 4)
  const milestoneTabs = [
    {
      id: 'inventory_module',
      label: 'Milestone 1: Waste Inventory & Auth',
      sublabel: 'Inventory & Auth',
      icon: Package,
      milestoneBadge: 'M1'
    },
    {
      id: 'analyzer',
      label: 'Milestone 2: Material Recognition & Classification',
      sublabel: 'Material Recognition',
      icon: Activity,
      milestoneBadge: 'M2'
    },
    {
      id: 'sustainability',
      label: 'Milestone 3: Sustainability Intelligence',
      sublabel: 'Sustainability',
      icon: Leaf,
      milestoneBadge: 'M3'
    },
    {
      id: 'executive',
      label: 'Milestone 4: Executive Analytics & Reports',
      sublabel: 'Analytics & Deployment',
      icon: BarChart3,
      milestoneBadge: 'M4'
    }
  ];

  // Secondary Workflows & Modules Navigation
  const subModules = [
    { id: 'classification', label: 'M2 Material Workflows', icon: GitMerge },
    { id: 'categorization', label: 'M2 Waste Grading', icon: Package },
    { id: 'recyclability', label: 'M2 Recyclability', icon: Recycle },
    { id: 'role_dashboard', label: 'M4 Role Operations', icon: UserCheck },
    { id: 'reports_module', label: 'M4 Advanced Reports', icon: FileText },
    { id: 'notifications_page', label: 'M4 Notifications', icon: Bell }
  ];

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-slate-800 backdrop-blur-xl mb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Title */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-500 flex items-center justify-center text-slate-950 font-extrabold shadow-lg shadow-emerald-500/20">
              🧵
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-extrabold text-slate-100 text-base tracking-tight">
                  Textile Waste <span className="gradient-text-emerald">Intelligence</span> Platform
                </h1>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-700/60">
                  Milestone 1 → 2 → 3 → 4 Active
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">Official Milestone Workflow: Inventory & Auth (M1) &rarr; Material Recognition (M2) &rarr; Sustainability (M3) &rarr; Analytics (M4)</p>
            </div>
          </div>

          {/* User Profile & Notification Bell */}
          {user ? (
            <div className="flex items-center gap-3">
              {/* Notification Bell Dropdown */}
              <NotificationBell
                userRole={user.role}
                onOpenNotificationPage={() => setActiveTab('notifications_page')}
              />

              <button
                onClick={() => setShowProfileModal(true)}
                className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/90 hover:bg-slate-800 border border-slate-800 text-xs transition cursor-pointer"
                title="Manage User Profile & JWT Session"
              >
                <div className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center font-bold text-[11px]">
                  {user.name ? user.name.charAt(0) : 'U'}
                </div>
                <div className="text-left">
                  <div className="text-xs font-bold text-slate-200 leading-none">{user.name}</div>
                  <div className="text-[10px] text-slate-400 leading-none mt-0.5">{user.role}</div>
                </div>
              </button>

              <button
                onClick={onLogout}
                className="py-1.5 px-3 rounded-lg bg-slate-800 hover:bg-red-950/60 hover:border-red-700/50 hover:text-red-300 text-slate-300 text-xs font-semibold flex items-center gap-1.5 border border-slate-700 transition"
                title="Log out of station"
              >
                <LogOut className="w-3.5 h-3.5 text-slate-400 group-hover:text-red-400" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/80 border border-slate-800 text-xs text-slate-300">
              <span className="w-2 h-2 rounded-full bg-amber-400"></span>
              <span className="font-mono text-[11px]">Authentication Required</span>
            </div>
          )}
        </div>

        {/* Tab Navigation Row (Primary Milestone Order: M1 -> M2 -> M3 -> M4) */}
        {user && (
          <div className="space-y-1.5 pb-2">
            {/* Primary Milestone Row */}
            <div className="flex items-center gap-1 overflow-x-auto scrollbar-none">
              {milestoneTabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-2 px-3 rounded-lg text-xs font-extrabold flex items-center gap-2 transition-all whitespace-nowrap ${
                      isActive
                        ? 'bg-emerald-600 text-slate-950 shadow-md shadow-emerald-950/50 border border-emerald-400'
                        : 'bg-slate-900/80 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800'
                    }`}
                  >
                    <span className="px-1.5 py-0.5 rounded bg-slate-950/40 text-[10px] font-mono font-black">
                      {tab.milestoneBadge}
                    </span>
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Secondary Modules Sub-Row */}
            <div className="flex items-center gap-1 overflow-x-auto scrollbar-none pt-0.5 border-t border-slate-800/60">
              <span className="text-[10px] font-mono text-slate-500 font-bold uppercase px-2 shrink-0">Sub-Modules:</span>
              {subModules.map((sub) => {
                const Icon = sub.icon;
                const isActive = activeTab === sub.id;
                return (
                  <button
                    key={sub.id}
                    onClick={() => setActiveTab(sub.id)}
                    className={`py-1 px-2.5 rounded text-[11px] font-semibold flex items-center gap-1 transition-all whitespace-nowrap ${
                      isActive
                        ? 'bg-slate-800 text-emerald-400 border border-emerald-500/40'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
                    }`}
                  >
                    <Icon className="w-3 h-3 text-slate-400" />
                    {sub.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* User Profile Modal */}
      {showProfileModal && (
        <UserProfileModal
          user={user}
          onClose={() => setShowProfileModal(false)}
          onUpdateUser={onUpdateUser}
        />
      )}
    </header>
  );
}
