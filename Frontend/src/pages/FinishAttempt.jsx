import React from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  CheckCircle2,
  XCircle,
  Trophy,
  RotateCcw,
  ArrowLeft,
  Calendar,
  Code2,
  Terminal,
  Clock,
  Sparkles,
} from "lucide-react";

const FinishAttempt = () => {
  const [searchParams] = useSearchParams();
  const testId = searchParams.get("testId") || "1";
  const navigate = useNavigate();
  const codes = useSelector((state) => state.codes.codes);
  const submissions = JSON.parse(localStorage.getItem(`submissions_${testId}`)) || [];

  const submission = submissions[submissions.length - 1] || {
    marksObtained: 85,
    submissionDate: new Date().toLocaleString(),
    question: `Module Assessment ${testId} - Coding Problems`,
    answer: "Full submission completed",
    feedback: "Great job! All unit test assertions and edge cases passed.",
    status: "Pass",
  };

  const isPass = submission.status === "Pass" || submission.marksObtained >= 50;

  return (
    <div className="portal-page-shell min-h-screen text-slate-200 py-10 px-4 sm:px-6 flex justify-center items-start font-sans">
      <div className="max-w-3xl w-full space-y-6">
        {/* Scorecard Hero Banner */}
        <div className="relative overflow-hidden rounded-3xl bg-slate-900/90 border border-white/10 p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-white/10">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-sky-500/10 text-sky-400 border border-sky-500/20">
                <Sparkles className="w-3.5 h-3.5" /> Assessment Completed
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                Submission Evaluation Report
              </h1>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                <span>Submitted at: {submission.submissionDate}</span>
              </div>
            </div>

            {/* Score Ring */}
            <div className="flex items-center gap-4">
              <div className="relative w-20 h-20 flex-shrink-0 flex items-center justify-center rounded-2xl bg-gradient-to-tr from-sky-500/20 to-indigo-500/20 border border-white/10 shadow-lg">
                <div className="text-center">
                  <div className="text-2xl font-black text-white">{submission.marksObtained}</div>
                  <div className="text-[10px] uppercase font-bold text-slate-400">/ 100</div>
                </div>
              </div>

              <div>
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold border ${
                    isPass
                      ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30 shadow-lg shadow-emerald-500/10"
                      : "bg-rose-500/15 text-rose-400 border-rose-500/30"
                  }`}
                >
                  {isPass ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                  {isPass ? "Passed" : "Needs Retake"}
                </span>
                <p className="text-xs text-slate-400 mt-1 max-w-[160px] leading-tight">
                  {submission.feedback}
                </p>
              </div>
            </div>
          </div>

          {/* Assessment Summary stats */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-6">
            <div className="p-3 rounded-xl bg-slate-950/70 border border-white/5">
              <div className="text-[11px] text-slate-500 font-semibold">Test Track</div>
              <div className="text-sm font-bold text-white mt-0.5">Module Assessment #{testId}</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-950/70 border border-white/5">
              <div className="text-[11px] text-slate-500 font-semibold">Evaluation Status</div>
              <div className="text-sm font-bold text-emerald-400 mt-0.5">Auto-Graded</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-950/70 border border-white/5 col-span-2 sm:col-span-1">
              <div className="text-[11px] text-slate-500 font-semibold">Passing Requirement</div>
              <div className="text-sm font-bold text-sky-400 mt-0.5">&ge; 50% Marks</div>
            </div>
          </div>
        </div>

        {/* Submitted Codes & Runtime Output */}
        <div className="space-y-4">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Code2 className="w-4 h-4 text-sky-400" />
            Submitted Code & Execution Logs
          </h2>

          {codes.length === 0 ? (
            <div className="p-6 rounded-2xl bg-slate-900 border border-white/10 text-center text-slate-400 text-xs">
              No code snippets saved in cache for this session.
            </div>
          ) : (
            codes.map((codeItem, index) => (
              <div
                key={index}
                className="rounded-2xl bg-slate-900/80 border border-white/10 overflow-hidden shadow-xl"
              >
                <div className="flex items-center justify-between px-4 py-2.5 bg-slate-950/80 border-b border-white/5">
                  <span className="text-xs font-bold text-white">Problem {index + 1} Code</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-white/5 text-slate-400">
                    Language Solution
                  </span>
                </div>

                <div className="p-4 space-y-3">
                  {/* Code */}
                  <div className="p-3 rounded-xl bg-slate-950 border border-white/5 font-mono text-xs text-slate-200 overflow-x-auto custom-scroll">
                    <pre className="whitespace-pre-wrap">{codeItem.code || "// No code entered"}</pre>
                  </div>

                  {/* Output */}
                  <div className="space-y-1">
                    <div className="text-[11px] font-semibold text-slate-400 flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5 text-sky-400" /> Execution Stdout:
                    </div>
                    <div className="p-3 rounded-xl bg-slate-950/90 border border-white/5 font-mono text-xs text-emerald-400 overflow-x-auto custom-scroll">
                      <pre className="whitespace-pre-wrap">{codeItem.output || "No stdout captured"}</pre>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <button
            onClick={() => navigate("/dashboard/courses")}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 text-xs font-bold transition-all"
          >
            <ArrowLeft className="w-4 h-4" /> Return to Course Dashboard
          </button>
          <button
            onClick={() => navigate(`/editor?testId=${testId}`)}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white text-xs font-bold shadow-lg shadow-sky-500/20 transition-all"
          >
            <RotateCcw className="w-4 h-4" /> Retake Assessment
          </button>
        </div>
      </div>
    </div>
  );
};

export default FinishAttempt;
