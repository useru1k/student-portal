import React, { useState } from 'react';
import { Tag, Check, Copy, AlertCircle } from 'lucide-react';

const Question1 = () => {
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
            Stack / Strings
          </span>
          <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-white/5 text-slate-400 border border-white/5">
            10 Points
          </span>
        </div>
        <h2 className="text-base sm:text-lg font-bold text-white">
          Problem 1: Balanced Parentheses Validation
        </h2>
      </div>

      <p className="text-slate-300">
        You are given a string <code className="px-1.5 py-0.5 rounded bg-slate-800 text-sky-300 font-mono text-xs">s</code> containing only the characters <code className="px-1 py-0.5 rounded bg-slate-800 text-indigo-300 font-mono text-xs">&apos;(&apos;</code>, <code className="px-1 py-0.5 rounded bg-slate-800 text-indigo-300 font-mono text-xs">&apos;)&apos;</code>, <code className="px-1 py-0.5 rounded bg-slate-800 text-indigo-300 font-mono text-xs">&apos;&#123;&apos;</code>, <code className="px-1 py-0.5 rounded bg-slate-800 text-indigo-300 font-mono text-xs">&apos;&#125;&apos;</code>, <code className="px-1 py-0.5 rounded bg-slate-800 text-indigo-300 font-mono text-xs">&apos;[&apos;</code> and <code className="px-1 py-0.5 rounded bg-slate-800 text-indigo-300 font-mono text-xs">&apos;]&apos;</code>. Your task is to determine if the input string is <strong className="text-white">valid</strong>.
      </p>

      <div className="p-3.5 rounded-xl bg-slate-950/70 border border-white/5 space-y-1 text-xs">
        <div className="font-semibold text-slate-200">An input string is valid if:</div>
        <ul className="list-disc list-inside space-y-1 text-slate-400 pl-1">
          <li>Open brackets must be closed by the same type of brackets.</li>
          <li>Open brackets must be closed in the correct order.</li>
          <li>Every close bracket has a corresponding open bracket of the same type.</li>
        </ul>
      </div>

      {/* Example 1 */}
      <div className="p-3.5 rounded-xl bg-slate-950/80 border border-white/10 space-y-2">
        <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
          <span>Example 1:</span>
          <button
            onClick={() => copySample("()[]{}")}
            className="flex items-center gap-1 text-[11px] text-sky-400 hover:text-sky-300 transition-colors"
          >
            {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <div className="font-mono text-xs space-y-1">
          <div><span className="text-slate-500">Input:</span> <span className="text-slate-200">s = &quot;()[]{}&quot;</span></div>
          <div><span className="text-slate-500">Output:</span> <span className="text-emerald-400 font-bold">true</span></div>
        </div>
      </div>

      {/* Constraints */}
      <div className="space-y-1.5 pt-1">
        <div className="text-xs font-bold text-slate-300">Constraints:</div>
        <ul className="list-disc list-inside space-y-1 text-xs text-slate-400 pl-1 font-mono">
          <li>1 &le; s.length &le; 10<sup>4</sup></li>
          <li>s consists only of parentheses &apos;()[]&#123;&#125;&apos;</li>
        </ul>
      </div>
    </div>
  );
};

export default Question1;
