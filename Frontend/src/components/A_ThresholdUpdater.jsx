import React from 'react';
import { SlidersHorizontal } from 'lucide-react';

const A_ThresholdUpdater = ({ threshold, setThreshold, onUpdate }) => {
  return (
    <div className="flex items-center gap-4 p-4 bg-slate-900/60 border border-white/10 rounded-2xl">
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
        <SlidersHorizontal className="w-4 h-4 text-amber-400" />
        Alert Threshold
      </div>
      <input
        type="number"
        value={threshold}
        onChange={(e) => setThreshold(Number(e.target.value))}
        className="w-24 p-2.5 bg-slate-950 border border-white/10 text-slate-200 text-sm rounded-xl focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 focus:outline-none text-center"
        placeholder="Threshold"
      />
      <button
        onClick={onUpdate}
        className="px-5 py-2.5 bg-gradient-to-r from-amber-500 to-rose-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-amber-500/20 hover:shadow-amber-500/30 transition-all"
      >
        Update
      </button>
    </div>
  );
};

export default A_ThresholdUpdater;
