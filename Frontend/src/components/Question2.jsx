import React, { useState } from 'react';
import { Tag, Check, Copy } from 'lucide-react';

const Question2 = () => {
  const [copied, setCopied] = useState(false);

  const copySample = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-4 text-slate-300 text-xs sm:text-sm leading-relaxed">
      {/* Title & Metadata */}
      <div>
        <div className="flex items-center gap-2 mb-1.5">
          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            Easy
          </span>
          <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-sky-500/10 text-sky-400 border border-sky-500/20">
            Math / Bitwise
          </span>
          <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-white/5 text-slate-400 border border-white/5">
            10 Points
          </span>
        </div>
        <h2 className="text-base sm:text-lg font-bold text-white">
          Problem 2: Odd or Even Parity Check
        </h2>
      </div>

      <p className="text-slate-300">
        You are given an integer <code className="px-1.5 py-0.5 rounded bg-slate-800 text-sky-300 font-mono text-xs">n</code>. Your task is to write a function or script that reads the input and determines whether the number is <strong className="text-white">Even</strong> or <strong className="text-white">Odd</strong>.
      </p>

      <div className="p-3.5 rounded-xl bg-slate-950/70 border border-white/5 space-y-1 text-xs">
        <div className="font-semibold text-slate-200">Parity definition:</div>
        <ul className="list-disc list-inside space-y-1 text-slate-400 pl-1">
          <li><strong className="text-slate-200">Even:</strong> If it is divisible by 2 with remainder 0 (<code className="text-sky-300 font-mono">n % 2 == 0</code>).</li>
          <li><strong className="text-slate-200">Odd:</strong> If it is not divisible by 2 (<code className="text-sky-300 font-mono">n % 2 != 0</code>).</li>
        </ul>
      </div>

      {/* Example 1 */}
      <div className="p-3.5 rounded-xl bg-slate-950/80 border border-white/10 space-y-2">
        <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
          <span>Example 1:</span>
          <button
            onClick={() => copySample("4")}
            className="flex items-center gap-1 text-[11px] text-sky-400 hover:text-sky-300 transition-colors"
          >
            {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <div className="font-mono text-xs space-y-1">
          <div><span className="text-slate-500">Input:</span> <span className="text-slate-200">n = 4</span></div>
          <div><span className="text-slate-500">Output:</span> <span className="text-emerald-400 font-bold">&quot;Even&quot;</span></div>
        </div>
      </div>

      {/* Constraints */}
      <div className="space-y-1.5 pt-1">
        <div className="text-xs font-bold text-slate-300">Constraints:</div>
        <ul className="list-disc list-inside space-y-1 text-xs text-slate-400 pl-1 font-mono">
          <li>-10<sup>9</sup> &le; n &le; 10<sup>9</sup></li>
        </ul>
      </div>
    </div>
  );
};

export default Question2;
