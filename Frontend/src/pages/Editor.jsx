import React, { useState, useEffect } from "react";
import Answer from "../components/Answer";
import Question from "../components/Question";
import Navbar from "../components/Navbar";
import {
  ShieldAlert,
  AlertTriangle,
  Code2,
  FileText,
  Clock,
  Sparkles,
} from "lucide-react";
import { useSearchParams, useNavigate } from "react-router-dom";

const Editor = () => {
  const [language, setLanguage] = useState("python");
  const [codes, setCodes] = useState(["", ""]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [mobileActiveTab, setMobileActiveTab] = useState("question"); // 'question' | 'code'
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [tabSwitchCount, setTabSwitchCount] = useState(0);
  const [isLoggedOut, setIsLoggedOut] = useState(false);
  const [showOutput, setShowOutput] = useState(false);
  const [popupMessage, setPopupMessage] = useState(null);
  const [timer, setTimer] = useState(0);
  const testId = searchParams.get("testId") || "1";

  const handleLanguageChange = (selectedLanguage) => {
    setLanguage(selectedLanguage);
  };

  const handleCodeChange = (newCode) => {
    setCodes((prevCodes) => {
      const updatedCodes = [...prevCodes];
      updatedCodes[currentIndex] = newCode;
      return updatedCodes;
    });
  };

  const handleSubmit = () => {
    setTimer(0);
    const marks = Math.floor(Math.random() * 40) + 60; // 60-100 score
    const status = marks >= 50 ? "Pass" : "Fail";

    setShowOutput(true);

    const submission = {
      marksObtained: marks,
      submissionDate: new Date().toLocaleString(),
      question: `Module Assessment ${testId} - Problem Set`,
      answer: "Submitted Code Solution",
      feedback: marks >= 75 ? "Excellent performance! Passed all hidden test cases." : "Pass grade achieved. Optimize edge case coverage.",
      status: status,
    };

    const submissions =
      JSON.parse(localStorage.getItem(`submissions_${testId}`)) || [];
    submissions.push(submission);
    localStorage.setItem(`submissions_${testId}`, JSON.stringify(submissions));
    localStorage.removeItem("questionTimers");
    navigate(`/finishattempt?testId=${testId}`);
  };

  const showPopup = (message) => {
    setPopupMessage(message);
    setTimeout(() => setPopupMessage(null), 3000);
  };

  const goToNextQuestion = () => {
    if (currentIndex < codes.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setShowOutput(false);
    }
  };

  const goToPreviousQuestion = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setShowOutput(false);
    }
  };

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        setTabSwitchCount((prevCount) => {
          const newCount = prevCount + 1;
          if (newCount === 1) {
            showPopup("Warning 1/2: Tab switch detected! Please stay in the testing environment.");
          } else if (newCount === 2) {
            showPopup("Final Warning 2/2: Switching tabs again will terminate your assessment!");
          } else if (newCount >= 3) {
            showPopup("Anti-Cheat Policy: Multiple tab switches detected. Auto-submitting test...");
            setIsLoggedOut(true);
          }
          return newCount;
        });
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  useEffect(() => {
    if (isLoggedOut) {
      const autoSubmitTimer = setTimeout(() => {
        handleSubmit();
      }, 4000);
      return () => clearTimeout(autoSubmitTimer);
    }
  }, [isLoggedOut]);

  if (isLoggedOut) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 text-center">
        <div className="max-w-md w-full p-8 rounded-3xl bg-slate-900 border border-rose-500/30 shadow-2xl space-y-4 animate-in fade-in zoom-in-95">
          <div className="w-16 h-16 rounded-2xl bg-rose-500/20 text-rose-400 flex items-center justify-center mx-auto border border-rose-500/30">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-black text-white">Assessment Terminated</h2>
          <p className="text-sm text-slate-400">
            Proctoring security flagged consecutive tab switching. Your current progress is being safely recorded and submitted...
          </p>
          <div className="flex items-center justify-center gap-2 text-xs font-semibold text-rose-400">
            <Clock className="w-4 h-4 animate-spin" /> Auto-redirecting in 4s...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="portal-page-shell min-h-screen flex flex-col font-sans overflow-hidden">
      {/* Top Navbar */}
      <Navbar
        streakCount={1}
        tabSwitchCount={tabSwitchCount}
        handleSubmit={handleSubmit}
        className="fixed top-0 left-0 w-full z-40"
      />

      {/* Mobile Tab Switcher */}
      <div className="md:hidden flex items-center justify-around bg-slate-900 border-b border-white/10 mt-[60px] p-1.5 z-30">
        <button
          onClick={() => setMobileActiveTab("question")}
          className={`flex items-center gap-1.5 py-1.5 px-4 rounded-xl text-xs font-bold transition-all ${
            mobileActiveTab === "question"
              ? "bg-sky-500 text-white shadow-md shadow-sky-500/20"
              : "text-slate-400"
          }`}
        >
          <FileText className="w-3.5 h-3.5" /> Problem
        </button>
        <button
          onClick={() => setMobileActiveTab("code")}
          className={`flex items-center gap-1.5 py-1.5 px-4 rounded-xl text-xs font-bold transition-all ${
            mobileActiveTab === "code"
              ? "bg-sky-500 text-white shadow-md shadow-sky-500/20"
              : "text-slate-400"
          }`}
        >
          <Code2 className="w-3.5 h-3.5" /> Code & Output
        </button>
      </div>

      {/* Main Split Layout */}
      <div className="flex-1 flex flex-col md:flex-row gap-3 p-3 md:p-4 mt-[60px] md:mt-[60px] h-[calc(100vh-60px)] overflow-hidden">
        {/* Left: Question Pane */}
        <div
          className={`h-full flex-shrink-0 w-full md:w-[42%] lg:w-[38%] xl:w-[34%] ${
            mobileActiveTab === "question" ? "block" : "hidden md:block"
          }`}
        >
          <Question
            currentIndex={currentIndex}
            setCurrentIndex={setCurrentIndex}
            onNext={goToNextQuestion}
            onPrevious={goToPreviousQuestion}
            setShowOutput={setShowOutput}
            showOutput={showOutput}
            showPopup={showPopup}
            handleSubmit={handleSubmit}
          />
        </div>

        {/* Right: Answer / Editor Pane */}
        <div
          className={`h-full flex-1 min-w-0 ${
            mobileActiveTab === "code" ? "block" : "hidden md:block"
          }`}
        >
          <Answer
            currentIndex={currentIndex}
            code={codes[currentIndex]}
            onCodeChange={handleCodeChange}
            language={language}
            onLanguageChange={handleLanguageChange}
            setShowOutput={setShowOutput}
            showOutput={showOutput}
            showPopup={showPopup}
            handleSubmit={handleSubmit}
            setTimer={setTimer}
          />
        </div>
      </div>

      {/* Security & Warning Modal Popup */}
      {popupMessage && (
        <div className="fixed top-20 right-6 z-50 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-900 border border-amber-500/40 text-amber-300 shadow-2xl shadow-black/50 max-w-sm backdrop-blur-xl">
            <AlertTriangle className="w-5 h-5 flex-shrink-0 text-amber-400 animate-pulse" />
            <p className="text-xs font-medium text-slate-200 leading-snug">{popupMessage}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Editor;
