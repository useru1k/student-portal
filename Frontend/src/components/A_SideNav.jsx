import React from 'react';
import { NavLink } from 'react-router-dom';
import { BookOpen, CalendarDays, Trophy, Monitor, User, ShieldCheck, Activity } from 'lucide-react';

const navItems = [
  { to: '/adashboard/acourses', icon: BookOpen, label: 'Course Management' },
  { to: '/adashboard/aupcomingevents', icon: CalendarDays, label: 'Event Scheduler' },
  { to: '/adashboard/aleaderboard', icon: Trophy, label: 'Student Rankings' },
  { to: '/adashboard/aprofile', icon: User, label: 'Admin Profile' },
  { to: '/adashboard/resourcemonitor', icon: Monitor, label: 'System Telemetry', badge: 'Live' },
];

const A_SideNav = ({ isOpen }) => {
  return (
    <aside
      className={`fixed top-[60px] left-0 h-[calc(100vh-60px)] w-[240px] bg-slate-950/90 backdrop-blur-xl border-r border-white/10 flex flex-col justify-between p-3.5 z-40 transition-transform duration-300 ease-in-out shadow-2xl ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
      aria-label="Admin sidebar navigation"
    >
      <div>
        <div className="px-3 py-2 text-[10px] font-extrabold uppercase tracking-wider text-amber-400">
          Admin Control Center
        </div>

        <div className="space-y-1 mt-1">
          {navItems.map(({ to, icon: Icon, label, badge }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `group relative flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30 shadow-lg shadow-amber-500/10'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/5 border border-transparent'
                }`
              }
            >
              <div className="flex items-center gap-3">
                <Icon className="w-4 h-4 flex-shrink-0 transition-transform group-hover:scale-110" />
                <span>{label}</span>
              </div>
              {badge && (
                <span className="px-1.5 py-0.5 rounded text-[9px] font-extrabold uppercase tracking-wider bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  {badge}
                </span>
              )}
            </NavLink>
          ))}
        </div>
      </div>

      {/* Admin Status Card */}
      <div className="p-3.5 rounded-2xl bg-gradient-to-br from-amber-950/40 via-slate-900 to-slate-900 border border-amber-500/20 space-y-2">
        <div className="flex items-center gap-2 text-amber-400 text-xs font-bold">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Admin Superuser</span>
        </div>
        <p className="text-[11px] text-slate-400 leading-relaxed">
          Course curriculum control, tests scheduler & compiler metrics.
        </p>
        <div className="text-[10px] text-slate-500 font-mono">SIET Engine Core · Online</div>
      </div>
    </aside>
  );
};

export default A_SideNav;
