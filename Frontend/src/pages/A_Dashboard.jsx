import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import A_TopNav from '../components/A_TopNav';
import A_SideNav from '../components/A_SideNav';
import A_Courses from './A_Courses';
import A_UpcomingEvents from './A_UpcomingEvents';
import A_Profile from './A_Profile';
import A_TestAttempt from './A_TestAttempt';
import A_Modules from './A_Modules';
import A_Leaderboard from './LeaderBoard';
import A_Resource from './A_Resource';
import { Activity, AlertTriangle, ShieldCheck } from 'lucide-react';

const A_Dashboard = () => {
  const [isSideNavOpen, setSideNavOpen] = useState(true);

  const [threshold, setThreshold] = useState(70);
  const [cpuUsage, setCpuUsage] = useState(null);
  const [memoryUsage, setMemoryUsage] = useState(null);
  const [latestAlert, setLatestAlert] = useState('Loading…');

  useEffect(() => {
    const interval = setInterval(() => {
      const cpu = Math.floor(Math.random() * 100);
      const mem = Math.floor(Math.random() * 100);
      setCpuUsage(cpu);
      setMemoryUsage(mem);
      setLatestAlert(
        cpu > threshold || mem > threshold
          ? `High resource usage detected! CPU: ${cpu}%, Memory: ${mem}%`
          : 'No alerts'
      );
    }, 3000);
    return () => clearInterval(interval);
  }, [threshold]);

  const toggleSideNav = () => setSideNavOpen((v) => !v);

  return (
    <div className="portal-page-shell min-h-screen font-sans text-slate-200">
      <A_TopNav
        isSideNavOpen={isSideNavOpen}
        toggleSideNav={toggleSideNav}
        adminName="Karthiban R"
        adminID="ADM001"
      />

      <A_SideNav isOpen={isSideNavOpen} />

      {/* Mobile backdrop */}
      {isSideNavOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 md:hidden"
          onClick={toggleSideNav}
          aria-hidden="true"
        />
      )}

      <div className="pt-[60px] min-h-screen flex">
        <main
          className={`flex-1 min-w-0 p-4 md:p-7 transition-all duration-300 ease-in-out ${
            isSideNavOpen ? 'md:ml-[240px]' : 'ml-0'
          }`}
        >
          {/* Live telemetry pill bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-2.5 flex-wrap">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-white/10 text-xs text-slate-400 shadow-sm">
                <span className="font-semibold text-slate-400">CPU</span>
                <span className={`font-mono font-bold ${cpuUsage > threshold ? 'text-rose-400' : 'text-emerald-400'}`}>
                  {cpuUsage !== null ? `${cpuUsage}%` : '—'}
                </span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-white/10 text-xs text-slate-400 shadow-sm">
                <span className="font-semibold text-slate-400">RAM</span>
                <span className={`font-mono font-bold ${memoryUsage > threshold ? 'text-rose-400' : 'text-emerald-400'}`}>
                  {memoryUsage !== null ? `${memoryUsage}%` : '—'}
                </span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-white/10 text-xs text-slate-400 shadow-sm">
                <span className="font-semibold text-slate-400">Limit</span>
                <span className="font-mono font-bold text-amber-400">{threshold}%</span>
              </div>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>SIET Admin Console v2.4</span>
            </div>
          </div>

          {/* Alert bar if alert exists */}
          {latestAlert !== 'No alerts' && latestAlert !== 'Loading…' && (
            <div className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold mb-6 animate-in fade-in duration-200">
              <AlertTriangle className="w-4 h-4 flex-shrink-0" />
              <span>{latestAlert}</span>
            </div>
          )}

          {/* Route views container */}
          <div className="bg-slate-900/90 border border-white/10 rounded-3xl p-5 md:p-7 shadow-2xl backdrop-blur-xl min-h-[calc(100vh-180px)]">
            <Routes>
              <Route path="acourses" element={<A_Courses />} />
              <Route path="aupcomingevents" element={<A_UpcomingEvents />} />
              <Route path="aleaderboard" element={<A_Leaderboard />} />
              <Route path="aprofile" element={<A_Profile />} />
              <Route path="amodules" element={<A_Modules />} />
              <Route path="amodules/atest" element={<A_TestAttempt />} />
              <Route path="resourcemonitor" element={<A_Resource />} />
              <Route path="*" element={<A_Courses />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
};

export default A_Dashboard;
