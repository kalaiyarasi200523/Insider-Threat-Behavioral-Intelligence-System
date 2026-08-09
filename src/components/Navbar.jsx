import React from 'react';
import { Activity, GitMerge, Package, Recycle, FileText, Leaf, LogOut, User, ShieldCheck } from 'lucide-react';

export function Navbar({ activeTab, setActiveTab, user, onLogout }) {
  const tabs = [
    { id: 'analyzer', label: '1. Image Analysis Engine', icon: Activity },
    { id: 'classification', label: '2. Material Workflows', icon: GitMerge },
    { id: 'categorization', label: '3. Waste Categorization', icon: Package },
    { id: 'recyclability', label: '4. Recyclability Assessment', icon: Recycle },
    { id: 'sustainability', label: '5. Sustainability Dashboard', icon: Leaf },
    { id: 'report', label: '6. Classification Reports', icon: FileText }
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
                  Milestone 3 Active
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">Material Recognition, Waste Grading & Sustainability Intelligence</p>
            </div>
          </div>

          {/* User Profile & Logout Controls */}
          {user ? (
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/90 border border-slate-800 text-xs">
                <div className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center font-bold text-[11px]">
                  {user.name ? user.name.charAt(0) : 'U'}
                </div>
                <div className="text-left">
                  <div className="text-xs font-bold text-slate-200 leading-none">{user.name}</div>
                  <div className="text-[10px] text-slate-400 leading-none mt-0.5">{user.role}</div>
                </div>
              </div>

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

        {/* Tab Navigation Row (Shown when logged in) */}
        {user && (
          <div className="flex items-center gap-1 overflow-x-auto pb-2 scrollbar-none">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-2 px-3.5 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-slate-800 text-emerald-400 border border-emerald-500/40 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-emerald-400' : 'text-slate-400'}`} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
}
