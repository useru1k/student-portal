import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Lock, Unlock, Clock, ArrowLeft, BookOpen, ChevronRight, FileCode, CheckCircle2, Play } from 'lucide-react';

const courseNames = {
  1: 'Web Development',
  2: 'Data Science',
  3: 'Cybersecurity',
  4: 'Python Programming',
  5: 'Machine Learning',
  6: 'Cloud Computing',
  7: 'Artificial Intelligence',
  8: 'Mobile App Development',
};

const Modules = () => {
  const { courseId } = useParams();

  const courseModules = {
    1: [
      { id: 1, name: 'Test 1: Core Fundamentals & Syntax', link: '/dashboard/courses/modules/test/1', locked: false, duration: '1 hour', questions: 10, difficulty: 'Easy', status: 'Available' },
      { id: 2, name: 'Test 2: DOM Manipulation & Async JS', link: '/dashboard/courses/modules/test/2', locked: true, duration: '45 mins', questions: 8, difficulty: 'Medium', status: 'Locked' },
      { id: 3, name: 'Test 3: State Management & APIs', link: '/dashboard/courses/modules/test/3', locked: true, duration: '1.5 hours', questions: 12, difficulty: 'Hard', status: 'Locked' },
    ],
    2: [
      { id: 1, name: 'Test A: Python for Data Analysis', link: '/dashboard/courses/modules/test/1', locked: false, duration: '1 hour', questions: 10, difficulty: 'Easy', status: 'Available' },
      { id: 2, name: 'Test B: Pandas & NumPy Operations', link: '/dashboard/courses/modules/test/2', locked: true, duration: '45 mins', questions: 8, difficulty: 'Medium', status: 'Locked' },
    ],
    3: [
      { id: 1, name: 'Test X: Cryptography & Hashing', link: '/dashboard/courses/modules/test/1', locked: false, duration: '1 hour', questions: 10, difficulty: 'Medium', status: 'Available' },
      { id: 2, name: 'Test Y: Network Penetration & Firewalls', link: '/dashboard/courses/modules/test/2', locked: true, duration: '1 hour', questions: 10, difficulty: 'Hard', status: 'Locked' },
    ],
  };

  const modules = courseModules[courseId] || [
    { id: 1, name: 'Test 1: Foundational Assessment', link: `/dashboard/courses/modules/test/1`, locked: false, duration: '1 hour', questions: 10, difficulty: 'Easy', status: 'Available' },
    { id: 2, name: 'Test 2: Comprehensive Evaluation', link: `/dashboard/courses/modules/test/2`, locked: true, duration: '45 mins', questions: 8, difficulty: 'Medium', status: 'Locked' },
  ];

  const currentCourseName = courseNames[courseId] || `Course ${courseId}`;

  return (
    <div className="space-y-6">
      {/* Breadcrumb Navigation */}
      <div className="flex items-center gap-2 text-xs md:text-sm text-slate-400">
        <Link to="/dashboard/courses" className="flex items-center gap-1 hover:text-sky-400 transition-colors">
          <BookOpen className="w-4 h-4" />
          Courses
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
        <span className="text-slate-200 font-medium truncate">{currentCourseName}</span>
        <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
        <span className="text-sky-400 font-semibold">Modules & Assessments</span>
      </div>

      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 p-6 md:p-8 border border-white/10 shadow-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-3">
              Module Curriculum
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white">
              {currentCourseName}
            </h1>
            <p className="text-slate-400 text-sm mt-1 max-w-xl">
              Complete each test module sequentially to unlock advanced levels and earn certifications.
            </p>
          </div>

          <Link
            to="/dashboard/courses"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-medium text-slate-300 hover:text-white transition-all self-start md:self-auto"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Courses
          </Link>
        </div>
      </div>

      {/* Modules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {modules.map((module) => {
          const isLocked = module.locked;

          return (
            <div
              key={`${module.id}-${module.name}`}
              className={`relative flex flex-col justify-between rounded-2xl p-6 border transition-all duration-300 ${
                isLocked
                  ? 'bg-slate-900/40 border-white/5 opacity-70 cursor-not-allowed'
                  : 'bg-slate-900/80 border-white/10 hover:border-sky-500/50 hover:shadow-xl hover:shadow-sky-500/10 hover:-translate-y-1'
              }`}
            >
              <div>
                {/* Status & Difficulty Badges */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                      isLocked
                        ? 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                        : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                    }`}
                  >
                    {isLocked ? (
                      <>
                        <Lock className="w-3 h-3" /> Locked
                      </>
                    ) : (
                      <>
                        <Unlock className="w-3 h-3" /> Ready to Attempt
                      </>
                    )}
                  </span>

                  <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white/5 text-slate-300 border border-white/10">
                    {module.difficulty}
                  </span>
                </div>

                {/* Module Title */}
                <h3 className="text-lg font-bold text-white mb-3 line-clamp-2">
                  {module.name}
                </h3>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-2 text-xs text-slate-400 py-3 my-3 border-y border-white/5">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-sky-400" />
                    <span>{module.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FileCode className="w-4 h-4 text-indigo-400" />
                    <span>{module.questions} Questions</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-4 pt-2">
                {isLocked ? (
                  <button
                    disabled
                    className="w-full py-2.5 px-4 rounded-xl bg-white/5 text-slate-500 text-sm font-semibold flex items-center justify-center gap-2 cursor-not-allowed border border-white/5"
                  >
                    <Lock className="w-4 h-4" /> Locked Assessment
                  </button>
                ) : (
                  <Link
                    to={module.link}
                    className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-lg shadow-sky-500/20 transition-all"
                  >
                    <Play className="w-4 h-4 fill-current" /> Launch Assessment
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Modules;
