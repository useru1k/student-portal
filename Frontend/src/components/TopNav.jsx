import React, { useState, useRef, useEffect } from 'react';
import { AlignLeft, X, ChevronDown, LogOut, User, Sparkles, Bell } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const TopNav = ({ isSideNavOpen, toggleSideNav, studentName = 'Bharathi', studentID = '001' }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  const [currentName, setCurrentName] = useState(studentName);
  const [currentId, setCurrentId] = useState(studentID);

  useEffect(() => {
    const studentData = localStorage.getItem('studentData');
    if (studentData) {
      try {
        const parsed = JSON.parse(studentData);
        if (parsed.name) setCurrentName(parsed.name);
        if (parsed.id) setCurrentId(parsed.id);
      } catch (e) {}
    } else {
      const portalUser = localStorage.getItem('portalUser');
      if (portalUser) {
        try {
          const parsed = JSON.parse(portalUser);
          if (parsed.name) setCurrentName(parsed.name);
          if (parsed.id) setCurrentId(parsed.id);
        } catch (e) {}
      }
    }
  }, []);

  // Close dropdown when clicking outside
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

  const initials = currentName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <nav className="fixed top-0 left-0 w-full h-[60px] z-50 flex items-center justify-between px-4 md:px-6 bg-slate-950/80 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/20">
      {/* Left */}
      <div className="flex items-center gap-3 md:gap-4">
        <button
          className="w-9 h-9 rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 flex items-center justify-center transition-all"
          onClick={toggleSideNav}
          aria-label="Toggle sidebar"
        >
          {isSideNavOpen ? <X size={18} /> : <AlignLeft size={18} />}
        </button>

        <Link to="/dashboard/courses" className="flex items-center gap-2.5 no-underline">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-sm shadow-md shadow-sky-500/25">
            🎓
          </div>
          <span className="font-extrabold text-base tracking-tight text-white hidden sm:inline-block">
            SIET <span className="text-sky-400">PORTAL</span>
          </span>
        </Link>

        <div className="hidden md:block w-px h-5 bg-white/10 mx-1" />
        <span className="hidden md:inline-block text-xs text-slate-400">
          Welcome, <strong className="text-slate-200 font-semibold">{currentName}</strong>
        </span>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        <div className="relative" ref={dropdownRef}>
          <button
            className="flex items-center gap-2.5 p-1.5 pr-3 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 hover:border-sky-500/30 transition-all"
            onClick={() => setIsDropdownOpen((v) => !v)}
            aria-expanded={isDropdownOpen}
          >
            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-sky-500 to-indigo-600 text-white text-xs font-bold flex items-center justify-center">
              {initials}
            </div>
            <div className="flex flex-col items-start leading-none text-left">
              <span className="text-xs font-semibold text-slate-200 max-w-[100px] truncate">
                {currentName}
              </span>
              <span className="text-[10px] text-sky-400 font-mono mt-0.5">ID: {currentId}</span>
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
                <div className="text-xs font-bold text-white truncate">{currentName}</div>
                <div className="text-[11px] text-slate-400 truncate">ID: {currentId}</div>
              </div>

              <Link
                to="/dashboard/profile"
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
                onClick={() => setIsDropdownOpen(false)}
              >
                <User size={14} className="text-sky-400" /> My Profile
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

export default TopNav;
