import React, { useState, useRef, useEffect } from "react";
import { Editor as MonacoEditor } from "@monaco-editor/react";
import { useDispatch, useSelector } from "react-redux";
import { updateCode, updateOutput } from "../redux/codeSlice";
import { addQues } from "../redux/questionSlice";
import {
  Play,
  Sun,
  Moon,
  Code,
  Send,
  Terminal,
  Settings2,
  GitCompare,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Copy,
  Sparkles,
} from "lucide-react";
import "../assets/css/Answer.css";

const Answer = ({
  currentIndex,
  code,
  onCodeChange,
  language,
  onLanguageChange,
  questionLanguage,
  setShowOutput,
  showOutput,
  showPopup,
  handleSubmit,
  setTimer,
}) => {
  const dispatch = useDispatch();
  const codes = useSelector((state) => state.codes.codes);

  const [theme, setTheme] = useState("vs-dark");
  const [customInput, setCustomInput] = useState("");
  const [useCustomInput, setUseCustomInput] = useState(false);
  const [showDifference, setShowDifference] = useState(false);
  const [highlightedOutput, setHighlightedOutput] = useState([]);
  const [editorContent, setEditorContent] = useState("");
  const [showPrefilledCode, setShowPrefilledCode] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [showConsole, setShowConsole] = useState(true);
  const [activeConsoleTab, setActiveConsoleTab] = useState("testcases");

  const editorRef = useRef(null);
  const prefilledCode = `print("Hello World")\n`;

  const languagesArray = [
    { value: "python", label: "Python 3" },
    { value: "cpp", label: "C++ 17" },
    { value: "c", label: "C" },
    { value: "javascript", label: "JavaScript (Node)" },
    { value: "java", label: "Java 17" },
  ];

  const filteredLanguages =
    questionLanguage === "any"
      ? languagesArray
      : languagesArray.filter((lang) => lang.value === questionLanguage);

  const expectedOutputs = ["true", "Even"];
  const expectedOutput = expectedOutputs[currentIndex] || "true";

  useEffect(() => {
    const interval = setInterval(() => {
      if (setTimer) {
        setTimer((prev) => prev + 1);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [setTimer]);

  useEffect(() => {
    const storedCode =
      codes[currentIndex]?.code || localStorage.getItem(`code_${currentIndex}`);
    setEditorContent(storedCode || code || "");
  }, [currentIndex, code, codes]);

  const handleEditorChange = (newCode) => {
    const updated = newCode || "";
    setEditorContent(updated);
    localStorage.setItem(`code_${currentIndex}`, updated);
    if (onCodeChange) {
      onCodeChange(updated);
    }
    dispatch(
      updateCode({
        index: currentIndex,
        code: updated,
        output: codes[currentIndex]?.output || "",
      })
    );
  };

  const disableRightClick = (event) => {
    event.preventDefault();
    if (showPopup) showPopup("Right-click is disabled in proctored session.");
  };

  const disableDragDrop = (event) => {
    event.preventDefault();
    if (showPopup) showPopup("Drag-and-drop is disabled in proctored session.");
  };

  useEffect(() => {
    const handleClipboardEvent = (e) => {
      e.preventDefault();
      if (showPopup) showPopup(`Clipboard action (${e.type}) is disabled in proctored session.`);
    };

    document.addEventListener("copy", handleClipboardEvent);
    document.addEventListener("cut", handleClipboardEvent);
    document.addEventListener("paste", handleClipboardEvent);
    document.addEventListener("contextmenu", disableRightClick);
    document.addEventListener("dragstart", disableDragDrop);
    document.addEventListener("dragover", disableDragDrop);
    document.addEventListener("drop", disableDragDrop);

    return () => {
      document.removeEventListener("copy", handleClipboardEvent);
      document.removeEventListener("cut", handleClipboardEvent);
      document.removeEventListener("paste", handleClipboardEvent);
      document.removeEventListener("contextmenu", disableRightClick);
      document.removeEventListener("dragstart", disableDragDrop);
      document.removeEventListener("dragover", disableDragDrop);
      document.removeEventListener("drop", disableDragDrop);
    };
  }, [showPopup]);

  const compileCode = async () => {
    setIsRunning(true);
    setShowDifference(false);
    setShowConsole(true);
    dispatch(updateOutput({ index: currentIndex, output: "Compiling..." }));

    const inputToSend = useCustomInput
      ? customInput.split("\n").map((line) => line.trim())
      : ["5", "10", "20"];

    const fullCode = prefilledCode + editorContent + `\n` + prefilledCode;

    try {
      const response = await fetch("http://localhost:3000/compile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: fullCode,
          language,
          input: inputToSend,
        }),
      });

      if (!response.ok) {
        const errorMessage = await response.text();
        throw new Error(errorMessage);
      }
      const result = await response.text();
      dispatch(updateOutput({ index: currentIndex, output: result }));
      dispatch(
        addQues({
          question: currentIndex,
          code: editorContent,
          output: result,
          language: language,
        })
      );
    } catch (error) {
      dispatch(updateOutput({ index: currentIndex, output: error.message }));
      dispatch(
        addQues({
          question: currentIndex,
          code: editorContent,
          output: error.message,
          language: language,
        })
      );
    } finally {
      setIsRunning(false);
    }
  };

  const showDifferences = () => {
    const gotOutput = codes[currentIndex]?.output || "";
    const maxLength = Math.max(expectedOutput.length, gotOutput.length);
    const highlighted = [];

    for (let i = 0; i < maxLength; i++) {
      if (expectedOutput[i] !== gotOutput[i]) {
        highlighted.push(
          <span
            key={i}
            className="bg-rose-500/30 text-rose-300 px-0.5 rounded font-mono"
          >
            {gotOutput[i] || " "}
          </span>
        );
      } else {
        highlighted.push(
          <span key={i} className="font-mono text-emerald-300">
            {gotOutput[i] || " "}
          </span>
        );
      }
    }
    setHighlightedOutput(highlighted);
    setShowDifference(true);
    setActiveConsoleTab("diff");
  };

  const currentOutput = codes[currentIndex]?.output || "";
  const isPassed = currentOutput.trim() === expectedOutput.trim();

  return (
    <div className="flex flex-col h-full bg-slate-900/90 border border-white/10 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-xl">
      {/* IDE Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-slate-950/80 border-b border-white/10 flex-shrink-0">
        <div className="flex items-center gap-2">
          {/* Language select */}
          <div className="relative">
            <select
              value={language}
              onChange={(e) => onLanguageChange(e.target.value)}
              className="appearance-none pl-3 pr-8 py-1.5 rounded-xl bg-white/5 border border-white/10 hover:border-sky-500/40 text-xs font-bold text-white focus:outline-none cursor-pointer"
            >
              {filteredLanguages.map((lang) => (
                <option key={lang.value} value={lang.value} className="bg-slate-900">
                  {lang.label}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Theme switcher */}
          <button
            onClick={() => setTheme((prev) => (prev === "vs-dark" ? "light" : "vs-dark"))}
            className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/10 transition-colors"
            title="Toggle Editor Theme"
          >
            {theme === "vs-dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Prefilled Code toggle */}
          <button
            onClick={() => setShowPrefilledCode((prev) => !prev)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
              showPrefilledCode
                ? "bg-indigo-500/15 text-indigo-400 border-indigo-500/30"
                : "bg-white/5 text-slate-400 border-white/10 hover:bg-white/10"
            }`}
          >
            <Code className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Wrapper Code</span>
          </button>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={compileCode}
            disabled={isRunning}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 border border-emerald-500/30 text-xs font-bold shadow-lg shadow-emerald-500/10 transition-all disabled:opacity-50"
          >
            <Play className="w-3.5 h-3.5 fill-emerald-400" />
            <span>{isRunning ? "Running..." : "Run Code"}</span>
          </button>

          <button
            onClick={handleSubmit}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white text-xs font-bold shadow-lg shadow-sky-500/20 transition-all"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Submit</span>
          </button>
        </div>
      </div>

      {/* Prefilled Code preview */}
      {showPrefilledCode && (
        <div className="px-4 py-2.5 bg-slate-950 border-b border-white/5 font-mono text-[11px] text-slate-400 max-h-28 overflow-y-auto custom-scroll">
          <pre>{prefilledCode}</pre>
        </div>
      )}

      {/* Monaco Code Editor */}
      <div className="flex-1 min-h-[260px] relative bg-slate-950">
        <MonacoEditor
          height="100%"
          width="100%"
          language={language}
          theme={theme}
          value={editorContent}
          onChange={handleEditorChange}
          options={{
            fontSize: 13,
            lineNumbers: "on",
            tabSize: 2,
            wordWrap: "on",
            automaticLayout: true,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            readOnly: false,
            contextmenu: false,
            padding: { top: 12, bottom: 12 },
          }}
          ref={editorRef}
        />
      </div>

      {/* Test Results / Stdin Console Drawer */}
      <div className="bg-slate-950 border-t border-white/10 flex-shrink-0 flex flex-col max-h-[340px]">
        {/* Console Header */}
        <div className="flex items-center justify-between px-4 py-2 bg-slate-900/90 border-b border-white/5">
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setShowConsole(true);
                setActiveConsoleTab("testcases");
              }}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                activeConsoleTab === "testcases" && showConsole
                  ? "bg-sky-500 text-white shadow-md shadow-sky-500/20"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Terminal className="w-3.5 h-3.5" /> Test Results
            </button>

            <button
              onClick={() => {
                setShowConsole(true);
                setActiveConsoleTab("customInput");
              }}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                activeConsoleTab === "customInput" && showConsole
                  ? "bg-sky-500 text-white shadow-md shadow-sky-500/20"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Settings2 className="w-3.5 h-3.5" /> Custom Stdin
            </button>

            {showDifference && (
              <button
                onClick={() => {
                  setShowConsole(true);
                  setActiveConsoleTab("diff");
                }}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                  activeConsoleTab === "diff" && showConsole
                    ? "bg-sky-500 text-white shadow-md shadow-sky-500/20"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <GitCompare className="w-3.5 h-3.5" /> Output Diff
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            {currentOutput && (
              <button
                onClick={showDifferences}
                className="text-[11px] font-bold text-sky-400 hover:text-sky-300 transition-colors"
              >
                Compare Output
              </button>
            )}
            <button
              onClick={() => setShowConsole((prev) => !prev)}
              className="p-1 text-slate-400 hover:text-white rounded hover:bg-white/5 transition-colors"
            >
              {showConsole ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Console Content */}
        {showConsole && (
          <div className="p-4 overflow-y-auto max-h-56 custom-scroll space-y-3">
            {activeConsoleTab === "testcases" && (
              <div className="space-y-3">
                {currentOutput ? (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white flex items-center gap-1.5">
                        Test Status:
                        {isPassed ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                            <CheckCircle2 className="w-3 h-3" /> Passed
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/20 text-rose-400 border border-rose-500/30">
                            <XCircle className="w-3 h-3" /> Wrong Answer
                          </span>
                        )}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                          Actual Output:
                        </div>
                        <div className="p-2.5 rounded-xl bg-slate-900 border border-white/5 font-mono text-xs text-slate-200 whitespace-pre-wrap">
                          {currentOutput}
                        </div>
                      </div>

                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                          Expected Output:
                        </div>
                        <div className="p-2.5 rounded-xl bg-slate-900 border border-white/5 font-mono text-xs text-emerald-400 whitespace-pre-wrap">
                          {expectedOutput}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-6 text-slate-500 text-xs">
                    No run results yet. Click "Run Code" to test your solution against testcases.
                  </div>
                )}
              </div>
            )}

            {activeConsoleTab === "customInput" && (
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-slate-400 text-xs font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={useCustomInput}
                    onChange={(e) => setUseCustomInput(e.target.checked)}
                    className="rounded border-white/10 bg-slate-900 text-sky-500 focus:ring-sky-500"
                  />
                  Enable Custom Test Input
                </label>
                <textarea
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                  placeholder="Enter sample input line by line (e.g. 5&#10;10&#10;20)..."
                  className="w-full h-24 p-3 rounded-xl bg-slate-900 border border-white/10 text-xs text-slate-200 font-mono focus:outline-none focus:border-sky-500"
                />
              </div>
            )}

            {activeConsoleTab === "diff" && (
              <div className="p-3 rounded-xl bg-slate-900 border border-white/5 space-y-2">
                <div className="text-[10px] font-bold uppercase text-slate-500">
                  Character-by-character Output Comparison:
                </div>
                <div className="font-mono text-xs p-2 rounded bg-slate-950 border border-white/5">
                  {highlightedOutput.length > 0 ? highlightedOutput : "Run code to compare output."}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Answer;
