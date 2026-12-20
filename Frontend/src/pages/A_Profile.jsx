import React, { useState, useEffect } from 'react';
import { User, Shield, Mail, Key, Save, Activity, BookOpen, Layers, Calendar } from 'lucide-react';

const A_Profile = () => {
  const [adminInfo, setAdminInfo] = useState({
    name: 'Karthiban R',
    id: 'ADM001',
    email: 'karthiban.admin@siet.ac.in',
    role: 'Root Administrator',
    dept: 'Computer Science & Engineering',
    phone: '+91 98765 43210'
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [saveMessage, setSaveMessage] = useState('');

  useEffect(() => {
    const adminData = localStorage.getItem('adminData') || localStorage.getItem('portalUser');
    if (adminData) {
      try {
        const parsed = JSON.parse(adminData);
        setAdminInfo((prev) => ({
          ...prev,
          name: parsed.name || prev.name,
          id: parsed.id || prev.id,
          email: parsed.email || prev.email,
        }));
      } catch (e) {}
    }
  }, []);

  const handlePasswordChange = (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setSaveMessage('New passwords do not match');
      return;
    }
    setSaveMessage('Password updated successfully!');
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const initials = adminInfo.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="space-y-6 max-h-[75vh] overflow-y-auto custom-scroll pr-1 font-sans">
      {/* Header */}
      <div className="space-y-1">
        <h2 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
          <Shield className="w-5 h-5 text-amber-400" />
          Administrator Profile
        </h2>
        <p className="text-xs text-slate-400">Account credentials, system permissions and access details</p>
      </div>

      {/* Admin Identity Hero Card */}
      <div className="bg-slate-900/80 border border-white/10 rounded-3xl p-6 relative overflow-hidden backdrop-blur-xl shadow-xl">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-amber-500 to-rose-600 text-white text-2xl font-black flex items-center justify-center shadow-lg shadow-amber-500/25 flex-shrink-0">
            {initials}
          </div>
          <div className="space-y-2 text-center sm:text-left flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <h3 className="text-xl font-extrabold text-white">{adminInfo.name}</h3>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-amber-500/15 text-amber-400 border border-amber-500/25 self-center sm:self-auto">
                {adminInfo.role}
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-slate-400">
              <span className="font-mono text-amber-400/90 font-semibold">ID: {adminInfo.id}</span>
              <span>•</span>
              <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-slate-500" /> {adminInfo.email}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Admin Metric Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900/60 border border-white/10 rounded-2xl p-4 text-center">
          <div className="text-amber-400 text-lg font-black">8</div>
          <div className="text-[11px] text-slate-400 font-medium mt-1 flex items-center justify-center gap-1">
            <BookOpen className="w-3 h-3 text-amber-400" /> Active Courses
          </div>
        </div>
        <div className="bg-slate-900/60 border border-white/10 rounded-2xl p-4 text-center">
          <div className="text-sky-400 text-lg font-black">12</div>
          <div className="text-[11px] text-slate-400 font-medium mt-1 flex items-center justify-center gap-1">
            <Layers className="w-3 h-3 text-sky-400" /> Test Modules
          </div>
        </div>
        <div className="bg-slate-900/60 border border-white/10 rounded-2xl p-4 text-center">
          <div className="text-rose-400 text-lg font-black">3</div>
          <div className="text-[11px] text-slate-400 font-medium mt-1 flex items-center justify-center gap-1">
            <Calendar className="w-3 h-3 text-rose-400" /> Live Events
          </div>
        </div>
        <div className="bg-slate-900/60 border border-white/10 rounded-2xl p-4 text-center">
          <div className="text-emerald-400 text-lg font-black">99.98%</div>
          <div className="text-[11px] text-slate-400 font-medium mt-1 flex items-center justify-center gap-1">
            <Activity className="w-3 h-3 text-emerald-400" /> System Uptime
          </div>
        </div>
      </div>

      {/* Account Settings & Security */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Information */}
        <div className="bg-slate-900/70 border border-white/10 rounded-2xl p-5 space-y-4">
          <h4 className="text-sm font-bold text-white flex items-center gap-2">
            <User className="w-4 h-4 text-amber-400" /> Personal Information
          </h4>
          <div className="space-y-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">Full Name</label>
              <input
                type="text"
                value={adminInfo.name}
                disabled
                className="w-full p-2.5 bg-slate-950/80 border border-white/5 text-slate-300 text-xs rounded-xl cursor-not-allowed"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">Email Address</label>
              <input
                type="text"
                value={adminInfo.email}
                disabled
                className="w-full p-2.5 bg-slate-950/80 border border-white/5 text-slate-300 text-xs rounded-xl cursor-not-allowed"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">Department</label>
              <input
                type="text"
                value={adminInfo.dept}
                disabled
                className="w-full p-2.5 bg-slate-950/80 border border-white/5 text-slate-300 text-xs rounded-xl cursor-not-allowed"
              />
            </div>
          </div>
        </div>

        {/* Change Password */}
        <div className="bg-slate-900/70 border border-white/10 rounded-2xl p-5 space-y-4">
          <h4 className="text-sm font-bold text-white flex items-center gap-2">
            <Key className="w-4 h-4 text-rose-400" /> Security Credentials
          </h4>
          <form onSubmit={handlePasswordChange} className="space-y-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">Current Password</label>
              <input
                type="password"
                required
                value={passwordData.currentPassword}
                onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                placeholder="••••••••"
                className="w-full p-2.5 bg-slate-950 border border-white/10 text-slate-200 text-xs rounded-xl focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 focus:outline-none placeholder-slate-600"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">New Password</label>
              <input
                type="password"
                required
                value={passwordData.newPassword}
                onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                placeholder="••••••••"
                className="w-full p-2.5 bg-slate-950 border border-white/10 text-slate-200 text-xs rounded-xl focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 focus:outline-none placeholder-slate-600"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">Confirm New Password</label>
              <input
                type="password"
                required
                value={passwordData.confirmPassword}
                onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                placeholder="••••••••"
                className="w-full p-2.5 bg-slate-950 border border-white/10 text-slate-200 text-xs rounded-xl focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 focus:outline-none placeholder-slate-600"
              />
            </div>

            {saveMessage && (
              <div className={`text-xs font-semibold ${saveMessage.includes('match') ? 'text-rose-400' : 'text-emerald-400'}`}>
                {saveMessage}
              </div>
            )}

            <button
              type="submit"
              className="w-full mt-2 flex items-center justify-center gap-2 py-2.5 bg-gradient-to-r from-amber-500 to-rose-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-amber-500/20 hover:shadow-amber-500/30 transition-all"
            >
              <Save className="w-3.5 h-3.5" /> Update Security Credentials
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default A_Profile;