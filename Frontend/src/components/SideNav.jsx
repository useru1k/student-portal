import React from 'react';
import { NavLink } from 'react-router-dom';
import { BookOpen, CalendarDays, Trophy, Building2, User, Sparkles } from 'lucide-react';

const navItems = [
  { to: '/dashboard/courses', icon: BookOpen, label: 'Course Catalog' },
  { to: '/dashboard/upcomingevents', icon: CalendarDays, label: 'Assessment Events' },
  { to: '/dashboard/leaderboard', icon: Trophy, label: 'Leaderboard' },
  { to: '/dashboard/profile', icon: User, label: 'My Profile' },
  { to: '/dashboard/siethome', icon: Building2, label: 'Faculty Directory' },
];

const SideNav = ({ isOpen }) => {
  return (
    <aside
      className={`fixed top-[60px] left-0 h-[calc(100vh-60px)] w-[240px] bg-slate-950/90 backdrop-blur-xl border-r border-white/10 flex flex-col justify-between p-3.5 z-40 transition-transform duration-300 ease-in-out shadow-2xl ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
      aria-label="Sidebar navigation"
    >
      <div>
        <div className="px-3 py-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
          Student Portal
        </div>

        <div className="space-y-1 mt-1">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `group relative flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-sky-500/15 text-sky-400 border border-sky-500/30 shadow-lg shadow-sky-500/10'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/5 border border-transparent'
                }`
              }
            >
              <Icon className="w-4 h-4 flex-shrink-0 transition-transform group-hover:scale-110" />
              <span>{label}</span>
            </NavLink>
          ))}
        </div>
      </div>

      {/* Bottom Pro Card */}
      <div className="p-3.5 rounded-2xl bg-gradient-to-br from-indigo-950/60 to-slate-900 border border-white/10 space-y-2">
        <div className="flex items-center gap-2 text-sky-400 text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Interactive LMS</span>
        </div>
        <p className="text-[11px] text-slate-400 leading-relaxed">
          Integrated multi-language coding compiler & auto-grader.
        </p>
        <div className="text-[10px] text-slate-400 font-mono">SIET Engineering · v2.4</div>
      </div>
    </aside>
  );
};

export default SideNav;
