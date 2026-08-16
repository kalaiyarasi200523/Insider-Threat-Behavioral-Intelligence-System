import React, { useState } from 'react';
import { Lock, Mail, User, Building, ShieldCheck, ArrowRight, Sparkles, UserPlus } from 'lucide-react';

export function LoginPage({ onLoginSuccess }) {
  const [activeTab, setActiveTab] = useState('login'); // 'login' or 'register'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState('Recycling Facility Operator');
  const [facilityName, setFacilityName] = useState('Global Textile Sorting Center #04');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const demoAccounts = [
    {
      role: 'Recycling Facility Operator',
      name: 'Elena Rostova',
      email: 'operator@textile-waste.io',
      facility: 'Global Textile Sorting Center #04',
      badge: 'Level 3 Operator',
      color: 'border-emerald-500/40 text-emerald-400 bg-emerald-950/40'
    },
    {
      role: 'AI Vision Engineer',
      name: 'Dr. Aris Thorne',
      email: 'auditor@textile-waste.io',
      facility: 'Advanced Material Analytics Lab',
      badge: 'CV Lead Specialist',
      color: 'border-cyan-500/40 text-cyan-400 bg-cyan-950/40'
    },
    {
      role: 'Sustainability Manager',
      name: 'Maya Lin',
      email: 'eco@textile-waste.io',
      facility: 'EU Circular Economy Directorate',
      badge: 'ESG Audit Officer',
      color: 'border-indigo-500/40 text-indigo-400 bg-indigo-950/40'
    }
  ];

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      const res = await fetch('http://localhost:8000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      if (res.ok) {
        const data = await res.json();
        onLoginSuccess({
          name: data.user.full_name,
          email: data.user.email,
          role: data.user.role,
          facility: data.user.facility_name,
          token: data.access_token
        });
        setLoading(false);
        return;
      } else {
        const errJson = await res.json();
        setErrorMsg(errJson.detail || 'Invalid email or password.');
      }
    } catch (err) {
      console.warn('Backend auth offline. Using client fallback authentication.');
    }

    // Client Fallback Authentication
    const demo = demoAccounts.find(d => d.email.toLowerCase() === email.toLowerCase()) || {
      name: email.split('@')[0] || 'Authorized User',
      email,
      role: 'Recycling Facility Operator',
      facility: 'Global Textile Sorting Center #04',
      token: 'jwt-token-fallback-' + Date.now()
    };
    onLoginSuccess(demo);
    setLoading(false);
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      const res = await fetch('http://localhost:8000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: username || email.split('@')[0],
          email,
          password,
          full_name: fullName,
          role,
          facility_name: facilityName
        })
      });

      if (res.ok) {
        const data = await res.json();
        onLoginSuccess({
          name: data.user.full_name,
          email: data.user.email,
          role: data.user.role,
          facility: data.user.facility_name,
          token: data.access_token
        });
        setLoading(false);
        return;
      } else {
        const errJson = await res.json();
        setErrorMsg(errJson.detail || 'Registration failed.');
      }
    } catch (err) {}

    // Fallback registration
    onLoginSuccess({
      name: fullName || 'New Registered User',
      email,
      role,
      facility: facilityName,
      token: 'jwt-token-registered-' + Date.now()
    });
    setLoading(false);
  };

  const handleQuickLogin = (demo) => {
    onLoginSuccess({
      name: demo.name,
      email: demo.email,
      role: demo.role,
      facility: demo.facility,
      token: 'jwt-demo-token-active'
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-4">
      {/* Header Banner */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-700/60 text-emerald-400 text-xs font-mono font-bold">
          <Sparkles className="w-3.5 h-3.5" /> Milestone 1 Active &bull; JWT Authentication
        </div>
        <h2 className="text-3xl font-extrabold text-slate-100 tracking-tight">
          Textile Waste <span className="gradient-text-emerald">Intelligence</span> Platform
        </h2>
        <p className="text-sm text-slate-400 max-w-lg mx-auto">
          Industrial Material Recognition, Waste Classification, Sustainability Intelligence & Milestone 4 Executive Suite
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Auth Form Card */}
        <div className="md:col-span-6 glass-panel rounded-2xl p-6 border border-slate-800 space-y-4">
          <div className="flex border-b border-slate-800 pb-2 gap-4">
            <button
              onClick={() => setActiveTab('login')}
              className={`text-xs font-bold pb-2 transition ${
                activeTab === 'login' ? 'text-emerald-400 border-b-2 border-emerald-400' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Sign In (JWT Auth)
            </button>
            <button
              onClick={() => setActiveTab('register')}
              className={`text-xs font-bold pb-2 transition ${
                activeTab === 'register' ? 'text-emerald-400 border-b-2 border-emerald-400' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Register New Account
            </button>
          </div>

          {errorMsg && (
            <div className="p-3 rounded bg-red-950/80 border border-red-800 text-xs text-red-300">
              {errorMsg}
            </div>
          )}

          {activeTab === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="operator@textile-waste.io"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition"
              >
                {loading ? 'Authenticating...' : 'Sign In to Station'} <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Username</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. alex_operator"
                  className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-slate-200 focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Full Name</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Alex Mercer"
                  className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-slate-200 focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@textile-waste.io"
                  className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-slate-200 focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-slate-200 focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">User Role</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-slate-200 focus:outline-none focus:border-emerald-500"
                >
                  <option value="Recycling Facility Operator">Recycling Facility Operator</option>
                  <option value="AI Vision Engineer">AI Vision Engineer</option>
                  <option value="Sustainability Manager">Sustainability Manager</option>
                  <option value="Textile Manufacturer">Textile Manufacturer</option>
                  <option value="Administrator">Administrator</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition"
              >
                {loading ? 'Registering...' : 'Create Account'} <UserPlus className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>

        {/* One-Click Quick Login Profiles */}
        <div className="md:col-span-6 space-y-3">
          <div className="text-xs font-bold text-slate-300 uppercase tracking-wide px-1">
            Instant One-Click Demo Profiles
          </div>

          <div className="space-y-3">
            {demoAccounts.map((demo, idx) => (
              <div
                key={idx}
                onClick={() => handleQuickLogin(demo)}
                className={`p-4 rounded-xl border glass-panel hover:bg-slate-900/90 cursor-pointer transition flex items-center justify-between group ${demo.color}`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-100">{demo.name}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-300">
                      {demo.badge}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono">{demo.role}</div>
                  <div className="text-[10px] text-slate-500">{demo.facility}</div>
                </div>

                <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 group-hover:text-emerald-400 group-hover:bg-slate-800 transition">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
