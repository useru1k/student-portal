import React from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import {
  CheckCircle2,
  XCircle,
  Trophy,
  ArrowLeft,
  Calendar,
  Code2,
  Terminal,
  Sparkles,
} from "lucide-react";

const Review = () => {
  const [searchParams] = useSearchParams();
  const testId = searchParams.get("testId") || "1";
  const navigate = useNavigate();

  const submissions = JSON.parse(localStorage.getItem(`submissions_${testId}`)) || [];
  const questionsCode = JSON.parse(localStorage.getItem("questionsCode")) || {};

  const submission = submissions[submissions.length - 1] || {
    marksObtained: 80,
    submissionDate: new Date().toLocaleString(),
    question: `Module Assessment ${testId} - Comprehensive Test`,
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
                <Sparkles className="w-3.5 h-3.5" /> Assessment Evaluation
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                Historical Attempt Review
              </h1>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                <span>Recorded at: {submission.submissionDate}</span>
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
                  Status: Completed and recorded in academic portal.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Submitted Code by Questions */}
        <div className="space-y-4">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Code2 className="w-4 h-4 text-sky-400" />
            Submitted Code & Execution Outputs
          </h2>

          {Object.keys(questionsCode).length === 0 ? (
            <div className="p-6 rounded-2xl bg-slate-900 border border-white/10 text-center text-slate-400 text-xs">
              No historical code snippets found for this assessment attempt.
            </div>
          ) : (
            Object.keys(questionsCode).map((questionKey) => {
              const lastCodeItem = questionsCode[questionKey]?.at(-1);
              return (
                <div
                  key={questionKey}
                  className="rounded-2xl bg-slate-900/80 border border-white/10 overflow-hidden shadow-xl"
                >
                  <div className="flex items-center justify-between px-4 py-2.5 bg-slate-950/80 border-b border-white/5">
                    <span className="text-xs font-bold text-white">
                      Problem {Number(questionKey) + 1} Code
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-white/5 text-slate-400">
                      Solution
                    </span>
                  </div>

                  <div className="p-4 space-y-3">
                    {lastCodeItem ? (
                      <>
                        <div className="p-3 rounded-xl bg-slate-950 border border-white/5 font-mono text-xs text-slate-200 overflow-x-auto custom-scroll">
                          <pre className="whitespace-pre-wrap">{lastCodeItem.code}</pre>
                        </div>
                        <div className="space-y-1">
                          <div className="text-[11px] font-semibold text-slate-400 flex items-center gap-1.5">
                            <Terminal className="w-3.5 h-3.5 text-sky-400" /> Output:
                          </div>
                          <div className="p-3 rounded-xl bg-slate-950/90 border border-white/5 font-mono text-xs text-emerald-400 overflow-x-auto custom-scroll">
                            <pre className="whitespace-pre-wrap">{lastCodeItem.output}</pre>
                          </div>
                        </div>
                      </>
                    ) : (
                      <p className="text-xs text-slate-500">No code available for this question.</p>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Action Button */}
        <div className="flex justify-center pt-4">
          <button
            onClick={() => navigate("/dashboard/courses")}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 text-xs font-bold transition-all"
          >
            <ArrowLeft className="w-4 h-4" /> Return to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default Review;
