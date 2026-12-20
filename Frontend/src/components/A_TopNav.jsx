import React, { useState, useRef, useEffect } from 'react';
import { AlignLeft, X, ChevronDown, LogOut, User, Settings, ShieldAlert, Sparkles } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const A_TopNav = ({ isSideNavOpen, toggleSideNav, adminName = 'Karthiban R', adminID = 'ADM001' }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  const [currentAdmin, setCurrentAdmin] = useState(adminName);
  const [currentId, setCurrentId] = useState(adminID);

  useEffect(() => {
    const adminData = localStorage.getItem('adminData');
    if (adminData) {
      try {
        const parsed = JSON.parse(adminData);
        if (parsed.name) setCurrentAdmin(parsed.name);
        if (parsed.id) setCurrentId(parsed.id);
      } catch (e) {}
    } else {
      const portalUser = localStorage.getItem('portalUser');
      if (portalUser) {
        try {
          const parsed = JSON.parse(portalUser);
          if (parsed.name) setCurrentAdmin(parsed.name);
          if (parsed.id) setCurrentId(parsed.id);
        } catch (e) {}
      }
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userRole');
    localStorage.removeItem('portalUser');
    navigate('/');
  };

  const initials = currentAdmin
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <nav className="fixed top-0 left-0 w-full h-[60px] z-50 flex items-center justify-between px-4 md:px-6 bg-slate-950/80 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/30">
      {/* Left */}
      <div className="flex items-center gap-3 md:gap-4">
        <button
          className="w-9 h-9 rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 flex items-center justify-center transition-all"
          onClick={toggleSideNav}
          aria-label="Toggle sidebar"
        >
          {isSideNavOpen ? <X size={18} /> : <AlignLeft size={18} />}
        </button>

        <Link to="/adashboard/acourses" className="flex items-center gap-2.5 no-underline">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-500 to-rose-600 flex items-center justify-center text-sm shadow-md shadow-amber-500/25">
            ⚡
          </div>
          <span className="font-extrabold text-base tracking-tight text-white hidden sm:inline-block">
            SIET <span className="text-amber-400">ADMIN CONSOLE</span>
          </span>
        </Link>

        <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-amber-500/15 text-amber-400 border border-amber-500/25">
          Root Access
        </span>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        <div className="relative" ref={dropdownRef}>
          <button
            className="flex items-center gap-2.5 p-1.5 pr-3 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 hover:border-amber-500/30 transition-all"
            onClick={() => setIsDropdownOpen((v) => !v)}
            aria-expanded={isDropdownOpen}
          >
            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-amber-500 to-rose-600 text-white text-xs font-bold flex items-center justify-center shadow-sm">
              {initials}
            </div>
            <div className="flex flex-col items-start leading-none text-left">
              <span className="text-xs font-semibold text-slate-200 max-w-[110px] truncate">
                {currentAdmin}
              </span>
              <span className="text-[10px] text-amber-400 font-mono mt-0.5">{currentId}</span>
            </div>
            <ChevronDown
              size={13}
              className={`text-slate-400 transition-transform duration-200 ${
                isDropdownOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {isDropdownOpen && (
            <div className="absolute top-full right-0 mt-2 min-w-[200px] rounded-2xl bg-slate-900 border border-white/10 shadow-2xl p-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="px-3 py-2.5 border-b border-white/5 mb-1">
                <div className="text-xs font-bold text-white truncate">{currentAdmin}</div>
                <div className="text-[11px] text-amber-400/80 truncate">Administrator: {currentId}</div>
              </div>

              <Link
                to="/adashboard/aprofile"
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
                onClick={() => setIsDropdownOpen(false)}
              >
                <User size={14} className="text-amber-400" /> Admin Profile
              </Link>

              <Link
                to="/adashboard/resourcemonitor"
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
                onClick={() => setIsDropdownOpen(false)}
              >
                <Settings size={14} className="text-sky-400" /> System Telemetry
              </Link>

              <div className="my-1 border-t border-white/5" />

              <button
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 transition-colors"
                onClick={handleLogout}
              >
                <LogOut size={14} /> Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default A_TopNav;
