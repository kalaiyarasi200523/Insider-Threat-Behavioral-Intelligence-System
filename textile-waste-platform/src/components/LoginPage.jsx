import React, { useState } from 'react';
import { ShieldCheck, Lock, Mail, Eye, EyeOff, KeyRound, UserCheck, Sparkles, ArrowRight, Building2, Cpu, Leaf } from 'lucide-react';

export function LoginPage({ onLoginSuccess }) {
  const [email, setEmail] = useState('operator@textile-waste.io');
  const [password, setPassword] = useState('password123');
  const [role, setRole] = useState('Facility Sorting Operator');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const demoAccounts = [
    {
      role: 'Facility Sorting Operator',
      email: 'operator@textile-waste.io',
      name: 'Elena Rostova',
      facility: 'Global Textile Sorting Center #04',
      badgeColor: 'emerald',
      icon: Building2
    },
    {
      role: 'AI Vision Engineer',
      email: 'auditor@textile-waste.io',
      name: 'Dr. Aris Thorne',
      facility: 'Advanced Material Analytics Lab',
      badgeColor: 'cyan',
      icon: Cpu
    },
    {
      role: 'Circularity Sustainability Officer',
      email: 'eco@textile-waste.io',
      name: 'Maya Lin',
      facility: 'EU Circular Economy Directorate',
      badgeColor: 'indigo',
      icon: Leaf
    }
  ];

  const handleQuickLogin = (acc) => {
    setEmail(acc.email);
    setPassword('password123');
    setRole(acc.role);
    submitAuth(acc.email, acc.name, acc.role, acc.facility);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMsg('Please enter both email and password.');
      return;
    }
    const matchedAcc = demoAccounts.find(a => a.email.toLowerCase() === email.toLowerCase());
    const name = matchedAcc ? matchedAcc.name : 'Authorized Analyst';
    const facility = matchedAcc ? matchedAcc.facility : 'Global Sorting Facility #04';

    submitAuth(email, name, role, facility);
  };

  const submitAuth = (userEmail, userName, userRole, userFacility) => {
    setIsLoading(true);
    setErrorMsg('');
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess({
        email: userEmail,
        name: userName,
        role: userRole,
        facility: userFacility,
        loginTime: new Date().toLocaleTimeString()
      });
    }, 600);
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-10 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Column: Platform Branding & Feature Showcase */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 text-xs font-mono font-semibold">
            <Sparkles className="w-3.5 h-3.5" /> Industrial AI Vision Engine v2.4
          </div>

          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight leading-tight">
              Textile Waste <br />
              <span className="gradient-text-emerald">Intelligence Platform</span>
            </h1>
            <p className="text-sm text-slate-400 mt-3 leading-relaxed">
              Secure authentication gateway for industrial recycling sorting mills, multi-spectral fiber classification, circularity auditing, and compliance reporting.
            </p>
          </div>

          {/* Core Feature Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
              <div className="text-emerald-400 font-bold text-xs mb-1">Canvas CV Engine</div>
              <div className="text-[11px] text-slate-400">Real-time Sobel texture & HSL spectrum diagnostics.</div>
            </div>

            <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
              <div className="text-cyan-400 font-bold text-xs mb-1">Fiber Ratio Workflow</div>
              <div className="text-[11px] text-slate-400">Cotton, Poly, Wool & Technical Nylon estimation.</div>
            </div>

            <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
              <div className="text-indigo-400 font-bold text-xs mb-1">GRS Audit Reports</div>
              <div className="text-[11px] text-slate-400">Certified PDF/HTML audit certificate exporter.</div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-500 pt-2 border-t border-slate-900">
            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>ISO 2076 & Global Recycled Standard (GRS) Certified Access</span>
          </div>
        </div>

        {/* Right Column: Interactive Login Form Card */}
        <div className="lg:col-span-6 glass-panel rounded-2xl p-6 sm:p-8 relative border border-slate-800 shadow-2xl">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
            <div>
              <h2 className="text-xl font-bold text-slate-100">Facility Staff Login</h2>
              <p className="text-xs text-slate-400">Enter credentials or choose a quick demo role</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Lock className="w-5 h-5" />
            </div>
          </div>

          {errorMsg && (
            <div className="mb-4 p-3 bg-red-950/60 border border-red-500/50 rounded-lg text-red-200 text-xs">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Field */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Authorized Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@textile-waste.io"
                  className="w-full bg-slate-950/80 border border-slate-800 rounded-lg pl-9 pr-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs font-semibold text-slate-300">Access Key / Password</label>
                <button
                  type="button"
                  onClick={() => alert('Demo Reset: Password is "password123"')}
                  className="text-[11px] text-emerald-400 hover:underline"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <KeyRound className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-slate-950/80 border border-slate-800 rounded-lg pl-9 pr-10 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Remember Me Checkbox */}
            <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded bg-slate-900 border-slate-700 text-emerald-500 focus:ring-0"
                />
                <span>Remember session on this station</span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition shadow-lg shadow-emerald-950/50 mt-2"
            >
              {isLoading ? (
                <span>Authenticating Credentials...</span>
              ) : (
                <>
                  <span>Sign In to Station</span> <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Login Presets */}
          <div className="mt-6 pt-5 border-t border-slate-800">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2.5">
              ⚡ Quick Demo One-Click Sign In:
            </span>
            <div className="grid grid-cols-1 gap-2">
              {demoAccounts.map((acc, i) => {
                const IconComp = acc.icon;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleQuickLogin(acc)}
                    className="w-full text-left p-2.5 rounded-lg bg-slate-950/60 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 transition flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded bg-slate-800 flex items-center justify-center text-emerald-400 group-hover:text-emerald-300">
                        <IconComp className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-200">{acc.name}</div>
                        <div className="text-[10px] text-slate-400">{acc.role}</div>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-400 group-hover:underline">Use Profile &rarr;</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
