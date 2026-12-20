import React from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';

const A_ResourceCard = ({ title, current, alert, threshold }) => {
  const percentage = current !== null ? Math.min(current, 100) : 0;
  const circumference = 2 * Math.PI * 40;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="bg-slate-900/80 border border-white/10 rounded-2xl p-6 text-center hover:border-white/15 transition-all">
      {/* Circular Progress */}
      <div className="flex justify-center mb-4">
        <div className="relative w-24 h-24">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
            <circle
              cx="50" cy="50" r="40" fill="none"
              stroke={alert ? '#f43f5e' : '#34d399'}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-700"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className={`text-lg font-black ${alert ? 'text-rose-400' : 'text-emerald-400'}`}>
              {current !== null ? `${current}%` : '—'}
            </span>
          </div>
        </div>
      </div>

      <h3 className="text-sm font-bold text-amber-400 mb-3">{title}</h3>

      <div className="space-y-2">
        <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/5">
          <span className="text-[11px] text-slate-400 font-semibold">Status</span>
          <span className={`inline-flex items-center gap-1 text-[11px] font-bold ${alert ? 'text-rose-400' : 'text-emerald-400'}`}>
            {alert ? <AlertTriangle className="w-3 h-3" /> : <CheckCircle2 className="w-3 h-3" />}
            {alert ? 'Critical' : 'Normal'}
          </span>
        </div>
        <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/5">
          <span className="text-[11px] text-slate-400 font-semibold">Threshold</span>
          <span className="text-[11px] font-bold text-slate-200">{threshold}%</span>
        </div>
      </div>
    </div>
  );
};

export default A_ResourceCard;
