import React from 'react';
import { Flame, ShieldAlert, Code2, ArrowLeft, Send } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = ({
  streakCount = 1,
  tabSwitchCount = 0,
  handleSubmit,
  className = '',
}) => {
  return (
    <nav
      className={`h-[60px] bg-slate-950/90 backdrop-blur-xl border-b border-white/10 px-4 md:px-6 flex items-center justify-between shadow-lg shadow-black/30 z-30 ${className}`}
    >
      {/* Left: Brand & Breadcrumb */}
      <div className="flex items-center gap-3">
        <Link
          to="/dashboard/courses"
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 text-xs font-semibold transition-all"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Exit to Dashboard</span>
        </Link>

        <div className="hidden sm:block w-px h-4 bg-white/10 mx-1" />

        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-400 hidden sm:inline">Assessment</span>
          <span className="text-slate-600 hidden sm:inline">&rsaquo;</span>
          <span className="font-bold text-white flex items-center gap-1.5">
            <Code2 className="w-4 h-4 text-sky-400" />
            Live Coding Workspace
          </span>
        </div>
      </div>

      {/* Right: Warnings, Streak & Actions */}
      <div className="flex items-center gap-3">
        {/* Tab switch anti-cheat badge */}
        <div
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${
            tabSwitchCount > 0
              ? 'bg-rose-500/15 text-rose-400 border-rose-500/30 animate-pulse'
              : 'bg-white/5 text-slate-400 border-white/10'
          }`}
        >
          <ShieldAlert className="w-3.5 h-3.5" />
          <span>Tab Switches: {tabSwitchCount}/2</span>
        </div>

        {/* Streak */}
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold">
          <Flame className="w-3.5 h-3.5 fill-amber-400" />
          <span>{streakCount} Streak</span>
        </div>

        {/* Quick Submit */}
        {handleSubmit && (
          <button
            onClick={handleSubmit}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white text-xs font-bold shadow-lg shadow-sky-500/20 transition-all"
          >
            <Send className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Submit Test</span>
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;