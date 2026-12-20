import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Clock,
  Activity,
  CheckCircle2,
  FileText,
  AlertTriangle,
  ArrowLeft,
  Play,
  History,
  ExternalLink,
  ShieldAlert,
  Info,
} from 'lucide-react';

const modulesData = [
  {
    id: 1,
    name: 'Test 1: Balanced Parentheses & Algorithmic Parsing',
    allowedAttempts: 30,
    passGrade: '50%',
    numberOfQuestions: 2,
    timeLimit: '1 hour',
    category: 'Algorithms & Data Structures',
  },
  {
    id: 2,
    name: 'Test 2: Dynamic Programming & Recursion',
    allowedAttempts: 10,
    passGrade: '60%',
    numberOfQuestions: 2,
    timeLimit: '45 minutes',
    category: 'Advanced Problem Solving',
  },
];

const TestAttempt = () => {
  const { testId } = useParams();
  const test =
    modulesData.find((test) => test.id === parseInt(testId, 10)) || {
      id: parseInt(testId, 10) || 1,
      name: `Test ${testId}: Coding Assessment`,
      allowedAttempts: 30,
      passGrade: '50%',
      numberOfQuestions: 2,
      timeLimit: '1 hour',
      category: 'Assessment Track',
    };

  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    const savedSubmissions =
      JSON.parse(localStorage.getItem(`submissions_${testId}`)) || [];
    setSubmissions(savedSubmissions);
  }, [testId]);

  const handleAttempt = () => {
    window.open(`/editor?testId=${testId}`, '_blank', 'width=w-full,height=h-full');
  };

  const getStatusBadge = (status) => {
    const isPassed = status?.toLowerCase() === 'pass' || status?.toLowerCase() === 'passed';
    return (
      <span
        className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-lg border ${
          isPassed
            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
            : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
        }`}
      >
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            isPassed ? 'bg-emerald-400' : 'bg-rose-400'
          }`}
        />
        {status || 'Completed'}
      </span>
    );
  };

  const attemptsLeft = Math.max(0, test.allowedAttempts - submissions.length);

  return (
    <div className="space-y-6">
      {/* Header & Breadcrumbs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Link
            to="/dashboard/courses"
            className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-sky-400 transition-colors mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Modules
          </Link>
          <h1 className="text-2xl md:text-3xl font-extrabold text-white">
            {test.name}
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Read assessment criteria carefully before beginning your proctored session.
          </p>
        </div>

        {attemptsLeft > 0 && (
          <button
            onClick={handleAttempt}
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-bold text-sm shadow-xl shadow-sky-500/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <Play className="w-4 h-4 fill-current" /> Start Assessment
          </button>
        )}
      </div>

      {/* Info Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/10 flex items-center gap-3.5">
          <div className="p-3 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-400 font-medium">Time Limit</div>
            <div className="text-base font-bold text-white mt-0.5">{test.timeLimit}</div>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/10 flex items-center gap-3.5">
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-400 font-medium">Pass Benchmark</div>
            <div className="text-base font-bold text-white mt-0.5">{test.passGrade}</div>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/10 flex items-center gap-3.5">
          <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-400 font-medium">Problems Count</div>
            <div className="text-base font-bold text-white mt-0.5">{test.numberOfQuestions} Coding Tasks</div>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/10 flex items-center gap-3.5">
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-400 font-medium">Remaining Attempts</div>
            <div className="text-base font-bold text-white mt-0.5">
              {attemptsLeft} / {test.allowedAttempts}
            </div>
          </div>
        </div>
      </div>

      {/* Instructions & Proctoring Rules Alert */}
      <div className="rounded-2xl bg-slate-900/70 border border-white/10 p-5 md:p-6 space-y-4">
        <div className="flex items-center gap-2 text-sky-400 font-bold text-base">
          <ShieldAlert className="w-5 h-5" />
          <span>Assessment Environment Rules & Guidelines</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-300">
          <div className="p-3.5 rounded-xl bg-slate-950/60 border border-white/5 space-y-1">
            <div className="font-semibold text-slate-200">1. Tab Switching Detection</div>
            <p className="text-slate-400">
              Leaving or switching browser tabs during the test will trigger warnings. Maximum 2 switch allowances.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950/60 border border-white/5 space-y-1">
            <div className="font-semibold text-slate-200">2. Code Integrity System</div>
            <p className="text-slate-400">
              Copy-pasting outside code is disabled in the editor to evaluate authentic problem-solving capability.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950/60 border border-white/5 space-y-1">
            <div className="font-semibold text-slate-200">3. Automated Evaluator</div>
            <p className="text-slate-400">
              Code is compiled against standard and hidden test cases on backend server execution nodes.
            </p>
          </div>
        </div>
      </div>

      {/* Submissions Card */}
      <div className="rounded-2xl bg-slate-900/80 border border-white/10 p-5 md:p-6">
        <div className="flex items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-indigo-400" />
            <h2 className="text-lg font-bold text-white">Previous Attempt History</h2>
          </div>
          <span className="text-xs px-3 py-1 rounded-full bg-white/5 text-slate-400 border border-white/10">
            {submissions.length} Total Attempts
          </span>
        </div>

        {submissions.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="bg-slate-950/70 text-slate-400 uppercase text-[11px] font-semibold border-b border-white/10">
                <tr>
                  <th className="py-3 px-4 rounded-l-xl">Attempt #</th>
                  <th className="py-3 px-4">Score</th>
                  <th className="py-3 px-4">Submission Date</th>
                  <th className="py-3 px-4">Result</th>
                  <th className="py-3 px-4 text-right rounded-r-xl">Report</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {submissions.map((submission, index) => (
                  <tr key={index} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-white">
                      Attempt {index + 1}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-bold text-slate-100">{submission.marksObtained}</span>
                      <span className="text-xs text-slate-500"> / 100</span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-400 text-xs">
                      {submission.submissionDate || 'N/A'}
                    </td>
                    <td className="py-3.5 px-4">
                      {getStatusBadge(submission.status)}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() =>
                          window.open(
                            `/review?testId=${testId}&attemptIndex=${index}`,
                            '_blank',
                            `width=${window.screen.width},height=${window.screen.height},top=0,left=0`
                          )
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 border border-sky-500/20 text-xs font-semibold transition-colors"
                      >
                        Review <ExternalLink className="w-3 h-3" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-10 px-4 rounded-xl bg-slate-950/40 border border-dashed border-white/10">
            <Info className="w-8 h-8 text-slate-600 mx-auto mb-2" />
            <p className="text-sm text-slate-400">No attempts recorded yet for this test.</p>
            <p className="text-xs text-slate-500 mt-0.5">
              Click &quot;Start Assessment&quot; when you are ready to begin.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TestAttempt;
