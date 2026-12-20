import React, { useState } from 'react';
import { PlusCircle, ClipboardList, Clock, Shield, Calendar, Hash, Award, Edit3, ChevronDown, ChevronUp } from 'lucide-react';

const A_TestAttempt = () => {
  const [testName, setTestName] = useState('');
  const [totalMarks, setTotalMarks] = useState(0);
  const [questionTimeLimit, setQuestionTimeLimit] = useState(0);
  const [passGrade, setPassGrade] = useState(0);
  const [allowedAttempts, setAllowedAttempts] = useState(1);
  const [totalTime, setTotalTime] = useState(0);
  const [isTimeLimitEnabled, setIsTimeLimitEnabled] = useState(true);
  const [timePerLimitMinutes, setTimePerLimitMinutes] = useState(0);
  const [submittedDetailsList, setSubmittedDetailsList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [numQuestions, setNumQuestions] = useState('');
  const [isDateTimeEnabled, setIsDateTimeEnabled] = useState(false);
  const [startDate, setStartDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endDate, setEndDate] = useState('');
  const [endTime, setEndTime] = useState('');
  const [isEntryEnabled, setIsEntryEnabled] = useState(false);
  const [quitPassword, setQuitPassword] = useState('');
  const [entryPassword, setEntryPassword] = useState('');
  const [isReviewEnabled, setIsReviewEnabled] = useState(false);
  const [isFormVisible, setIsFormVisible] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newDetails = {
      testName,
      totalMarks,
      questionTimeLimit,
      passGrade,
      allowedAttempts,
      totalTime,
      isTimeLimitEnabled,
      timePerLimit: {
        minutes: timePerLimitMinutes,
      },
      isDateTimeEnabled,
      startDate,
      startTime,
      endDate,
      endTime,
      isEntryEnabled,
      quitPassword,
      isReviewEnabled,
      numQuestions,
    };

    if (editIndex !== null) {
      const updatedDetailsList = [...submittedDetailsList];
      updatedDetailsList[editIndex] = newDetails;
      setSubmittedDetailsList(updatedDetailsList);
      setEditIndex(null);
    } else {
      setSubmittedDetailsList((prevList) => [...prevList, newDetails]);
    }

    clearForm();
    setIsFormVisible(false);
  };

  const clearForm = () => {
    setTestName('');
    setTotalMarks(0);
    setQuestionTimeLimit(0);
    setPassGrade(0);
    setAllowedAttempts(1);
    setTotalTime(0);
    setIsTimeLimitEnabled(true);
    setTimePerLimitMinutes(0);
    setIsDateTimeEnabled(false);
    setStartDate('');
    setStartTime('');
    setEndDate('');
    setEndTime('');
    setIsEntryEnabled(false);
    setQuitPassword('');
    setEntryPassword('');
    setIsReviewEnabled(false);
    setNumQuestions('');
  };

  const handleEdit = (index) => {
    const details = submittedDetailsList[index];
    setTestName(details.testName);
    setTotalMarks(details.totalMarks);
    setQuestionTimeLimit(details.questionTimeLimit);
    setPassGrade(details.passGrade);
    setAllowedAttempts(details.allowedAttempts);
    setTotalTime(details.totalTime);
    setIsTimeLimitEnabled(details.isTimeLimitEnabled);
    setTimePerLimitMinutes(details.timePerLimit.minutes);
    setIsDateTimeEnabled(details.isDateTimeEnabled);
    setStartDate(details.startDate);
    setStartTime(details.startTime);
    setEndDate(details.endDate);
    setEndTime(details.endTime);
    setIsEntryEnabled(details.isEntryEnabled);
    setQuitPassword(details.quitPassword);
    setIsReviewEnabled(details.isReviewEnabled);
    setEditIndex(index);
    setNumQuestions(details.numQuestions);
  };

  const inputClass = "w-full p-3 bg-slate-950 border border-white/10 text-slate-200 text-sm rounded-xl focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 focus:outline-none placeholder-slate-500 transition-all";
  const labelClass = "block text-xs font-semibold text-slate-300 mb-1.5";

  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
            <ClipboardList className="w-5 h-5 text-amber-400" />
            Test Configuration
          </h1>
          <p className="text-xs text-slate-400">Create and manage assessment parameters</p>
        </div>

        <button
          onClick={() => setIsFormVisible(!isFormVisible)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-rose-600 text-white text-xs font-bold shadow-lg shadow-amber-500/20 hover:shadow-amber-500/30 transition-all"
        >
          {isFormVisible ? <ChevronUp className="w-4 h-4" /> : <PlusCircle className="w-4 h-4" />}
          {isFormVisible ? 'Close Form' : 'Create Test'}
        </button>
      </div>

      {isFormVisible && (
        <div className="bg-slate-900/80 border border-white/10 rounded-2xl p-6 max-w-xl mx-auto max-h-[70vh] overflow-y-auto custom-scroll mb-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className={labelClass}>Test Name</label>
              <input type="text" value={testName} onChange={(e) => setTestName(e.target.value)} className={inputClass} placeholder="Enter test name" required />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Total Marks</label>
                <input type="text" value={totalMarks} onChange={(e) => setTotalMarks(e.target.value)} className={inputClass} placeholder="Marks" required />
              </div>
              <div>
                <label className={labelClass}>Number of Questions</label>
                <input type="text" value={numQuestions} onChange={(e) => setNumQuestions(e.target.value)} className={inputClass} placeholder="Questions" required />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Pass Grade</label>
                <input type="text" value={passGrade} onChange={(e) => setPassGrade(e.target.value)} className={inputClass} placeholder="Pass grade" required />
              </div>
              <div>
                <label className={labelClass}>Allowed Attempts</label>
                <input type="text" value={allowedAttempts} onChange={(e) => setAllowedAttempts(e.target.value)} className={inputClass} placeholder="Attempts" required />
              </div>
            </div>
            <div>
              <label className={labelClass}>Total Time (hours)</label>
              <input type="text" value={totalTime} onChange={(e) => setTotalTime(e.target.value)} className={inputClass} placeholder="Total time" required />
            </div>

            {/* Schedule toggle */}
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
              <input
                type="checkbox"
                checked={isDateTimeEnabled}
                onChange={(e) => setIsDateTimeEnabled(e.target.checked)}
                className="accent-amber-500 w-4 h-4 rounded"
              />
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-amber-400" /> Enable Start/End Schedule
              </label>
            </div>

            {isDateTimeEnabled && (
              <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-slate-950/50 border border-white/5">
                <div>
                  <label className={labelClass}>Start Date</label>
                  <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className={inputClass} required />
                </div>
                <div>
                  <label className={labelClass}>Start Time</label>
                  <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} className={inputClass} required />
                </div>
                <div>
                  <label className={labelClass}>End Date</label>
                  <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className={inputClass} required />
                </div>
                <div>
                  <label className={labelClass}>End Time</label>
                  <input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} className={inputClass} required />
                </div>
              </div>
            )}

            {/* Time limit toggle */}
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
              <input
                type="checkbox"
                checked={isTimeLimitEnabled}
                onChange={(e) => setIsTimeLimitEnabled(e.target.checked)}
                className="accent-amber-500 w-4 h-4 rounded"
              />
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-sky-400" /> Time Limit per Question
              </label>
            </div>

            {isTimeLimitEnabled && (
              <div>
                <label className={labelClass}>Time Limit (minutes)</label>
                <input type="text" value={questionTimeLimit} onChange={(e) => setQuestionTimeLimit(e.target.value)} className={inputClass} placeholder="Minutes" required />
              </div>
            )}

            {/* Entry password toggle */}
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
              <input
                type="checkbox"
                checked={isEntryEnabled}
                onChange={(e) => setIsEntryEnabled(e.target.checked)}
                className="accent-amber-500 w-4 h-4 rounded"
              />
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-2">
                <Shield className="w-3.5 h-3.5 text-emerald-400" /> Entry Password
              </label>
            </div>

            {isEntryEnabled && (
              <div>
                <label className={labelClass}>Entry Password</label>
                <input type="password" value={entryPassword} onChange={(e) => setEntryPassword(e.target.value)} className={inputClass} placeholder="Entry password" />
              </div>
            )}

            {/* Quit password toggle */}
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
              <input
                type="checkbox"
                checked={isReviewEnabled}
                onChange={(e) => setIsReviewEnabled(e.target.checked)}
                className="accent-amber-500 w-4 h-4 rounded"
              />
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-2">
                <Shield className="w-3.5 h-3.5 text-rose-400" /> Quit Password
              </label>
            </div>

            {isReviewEnabled && (
              <div>
                <label className={labelClass}>Quit Password</label>
                <input type="password" value={quitPassword} onChange={(e) => setQuitPassword(e.target.value)} className={inputClass} placeholder="Quit password" />
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-amber-500 to-rose-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-amber-500/20 hover:shadow-amber-500/30 transition-all"
            >
              {editIndex !== null ? 'Update Test' : 'Add Test'}
            </button>
          </form>
        </div>
      )}

      {/* Submitted Tests */}
      <div className="space-y-3">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <Award className="w-4 h-4 text-amber-400" />
          Configured Tests
          <span className="ml-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/5 text-slate-400 border border-white/5">
            {submittedDetailsList.length}
          </span>
        </h2>

        {submittedDetailsList.length === 0 && (
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-white/5 text-center text-slate-500 text-xs">
            No tests configured yet. Click "Create Test" to begin.
          </div>
        )}

        <div className="space-y-3 max-h-[50vh] overflow-y-auto custom-scroll pr-1">
          {submittedDetailsList.map((details, index) => (
            <div key={index} className="bg-slate-900/60 border border-white/10 rounded-2xl p-4 hover:border-amber-500/20 transition-all">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold text-white">{details.testName}</h3>
                <button
                  onClick={() => handleEdit(index)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/30 text-[11px] font-bold hover:bg-amber-500/25 transition-all"
                >
                  <Edit3 size={11} /> Edit
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <div className="px-2.5 py-1.5 rounded-lg bg-white/5 text-center">
                  <div className="text-[10px] text-slate-500 uppercase font-bold">Marks</div>
                  <div className="text-xs font-bold text-slate-200">{details.totalMarks}</div>
                </div>
                <div className="px-2.5 py-1.5 rounded-lg bg-white/5 text-center">
                  <div className="text-[10px] text-slate-500 uppercase font-bold">Pass</div>
                  <div className="text-xs font-bold text-slate-200">{details.passGrade}</div>
                </div>
                <div className="px-2.5 py-1.5 rounded-lg bg-white/5 text-center">
                  <div className="text-[10px] text-slate-500 uppercase font-bold">Attempts</div>
                  <div className="text-xs font-bold text-slate-200">{details.allowedAttempts}</div>
                </div>
                <div className="px-2.5 py-1.5 rounded-lg bg-white/5 text-center">
                  <div className="text-[10px] text-slate-500 uppercase font-bold">Duration</div>
                  <div className="text-xs font-bold text-slate-200">{details.totalTime}h</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default A_TestAttempt;