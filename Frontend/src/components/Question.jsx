import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Clock, Award, HelpCircle } from 'lucide-react';
import Question1 from './Question1';
import Question2 from './Question2';

const Question = ({
  currentIndex,
  setCurrentIndex,
  onNext,
  onPrevious,
  restartSignal,
  showPopup,
  handleSubmit,
}) => {
  const initialTimers = [9000, 9000];
  const [timers, setTimers] = useState(() => {
    try {
      const savedTimers = JSON.parse(localStorage.getItem('questionTimers'));
      return savedTimers || initialTimers;
    } catch (e) {
      return initialTimers;
    }
  });
  const [availableQuestions, setAvailableQuestions] = useState([0, 1]);
  const timerRef = useRef(null);

  const questions = [<Question1 key={0} />, <Question2 key={1} />];

  useEffect(() => {
    try {
      const savedIndex = JSON.parse(localStorage.getItem('currentIndex'));
      const savedAvailableQuestions = JSON.parse(
        localStorage.getItem('availableQuestions')
      );

      if (savedAvailableQuestions) {
        setAvailableQuestions(savedAvailableQuestions);
      }

      if (savedIndex !== null && savedAvailableQuestions?.includes(savedIndex)) {
        setCurrentIndex(savedIndex);
      } else if (savedAvailableQuestions?.length > 0) {
        setCurrentIndex(savedAvailableQuestions[0]);
      }
    } catch (e) {}
  }, [setCurrentIndex]);

  useEffect(() => {
    if (restartSignal) {
      clearInterval(timerRef.current);
      setTimers(initialTimers);
      localStorage.removeItem('questionTimers');
      localStorage.removeItem('currentIndex');
      localStorage.removeItem('availableQuestions');
      setAvailableQuestions([0, 1]);
    }
  }, [restartSignal]);

  useEffect(() => {
    localStorage.setItem('currentIndex', JSON.stringify(currentIndex));
    localStorage.setItem('availableQuestions', JSON.stringify(availableQuestions));
  }, [currentIndex, availableQuestions]);

  useEffect(() => {
    localStorage.setItem('questionTimers', JSON.stringify(timers));
  }, [timers]);

  useEffect(() => {
    if (timerRef.current) clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      setTimers((prevTimers) => {
        const newTimers = [...prevTimers];
        if (availableQuestions.includes(currentIndex)) {
          newTimers[currentIndex] = Math.max(newTimers[currentIndex] - 1, 0);
        }
        return newTimers;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [currentIndex, availableQuestions]);

  useEffect(() => {
    const allTimersZero = timers.every((time) => time === 0);

    if (allTimersZero) {
      showPopup('Assessment time expired! Submitting code...');
      handleSubmit();
      localStorage.removeItem('questionTimers');
      window.close();
    }
    const expiredQuestions = timers
      .map((time, index) => (time === 0 ? index : null))
      .filter((index) => index !== null);

    const remainingQuestions = availableQuestions.filter(
      (index) => !expiredQuestions.includes(index)
    );

    if (availableQuestions.length !== remainingQuestions.length) {
      setAvailableQuestions(remainingQuestions);

      if (!remainingQuestions.includes(currentIndex) && remainingQuestions.length > 0) {
        setCurrentIndex(remainingQuestions[0]);
      }
    }

    if (remainingQuestions.length === 0) {
      showPopup('Assessment time expired!');
      localStorage.removeItem('questionTimers');
      window.close();
    }
  }, [timers, availableQuestions, currentIndex, setCurrentIndex, handleSubmit, showPopup]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const navigateToQuestion = (index) => {
    if (availableQuestions.includes(index)) {
      setCurrentIndex(index);
    }
  };

  const currentRemaining = timers[currentIndex] || 0;
  const isUrgent = currentRemaining < 300;

  return (
    <div className="flex flex-col h-full bg-slate-900/90 border border-white/10 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-xl">
      {/* Pane Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-950/70 border-b border-white/10 flex-shrink-0">
        <div className="flex items-center gap-1.5 overflow-x-auto custom-scroll">
          {availableQuestions.map((index) => (
            <button
              key={index}
              onClick={() => navigateToQuestion(index)}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                currentIndex === index
                  ? 'bg-sky-500 text-white shadow-md shadow-sky-500/25'
                  : 'bg-white/5 text-slate-400 hover:text-slate-200 hover:bg-white/10'
              }`}
            >
              Problem {index + 1}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold font-mono border ${
              isUrgent
                ? 'bg-rose-500/15 text-rose-400 border-rose-500/30 animate-pulse'
                : 'bg-sky-500/10 text-sky-400 border-sky-500/20'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            {formatTime(currentRemaining)}
          </div>
          <div className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-white/5 text-slate-300 border border-white/5">
            <Award className="w-3.5 h-3.5 text-amber-400" />
            10 Pts
          </div>
        </div>
      </div>

      {/* Question Content Body */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 custom-scroll">
        {questions[currentIndex]}
      </div>

      {/* Bottom Navigation Toolbar */}
      <div className="flex items-center justify-between p-3.5 bg-slate-950/80 border-t border-white/10 flex-shrink-0">
        <button
          type="button"
          onClick={onPrevious}
          disabled={availableQuestions.indexOf(currentIndex) === 0}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 disabled:opacity-40 disabled:hover:bg-white/5 text-xs font-semibold text-slate-300 hover:text-white border border-white/10 transition-all"
        >
          <ChevronLeft className="w-4 h-4" /> Previous
        </button>

        <div className="text-xs text-slate-400 font-medium">
          Task <strong className="text-slate-200">{currentIndex + 1}</strong> of{' '}
          {availableQuestions.length}
        </div>

        <button
          type="button"
          onClick={onNext}
          disabled={availableQuestions.indexOf(currentIndex) === availableQuestions.length - 1}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 disabled:opacity-40 disabled:hover:bg-white/5 text-xs font-semibold text-slate-300 hover:text-white border border-white/10 transition-all"
        >
          Next <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default Question;
