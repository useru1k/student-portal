import React, { useState } from 'react';
import { Search, Sparkles, BookOpen, Clock, CheckCircle2, Star, LayoutGrid, List, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import webdev from '../assets/img/webdev.png';
import ds from '../assets/img/ds.png';
import cys from '../assets/img/cys.png';
import py from '../assets/img/py.png';

const coursesData = [
  { id: 1, name: 'Web Development', image: webdev, progress: 0, category: 'Frontend & Backend', modulesCount: 12, level: 'Beginner' },
  { id: 2, name: 'Data Science', image: ds, progress: 40, category: 'Analytics & AI', modulesCount: 16, level: 'Intermediate' },
  { id: 3, name: 'Cybersecurity', image: cys, progress: 90, category: 'Security & Networks', modulesCount: 14, level: 'Advanced' },
  { id: 4, name: 'Python Programming', image: py, progress: 90, category: 'Core Language', modulesCount: 20, level: 'All Levels' },
  { id: 5, name: 'Machine Learning', image: ds, progress: 50, category: 'AI & Data', modulesCount: 18, level: 'Intermediate' },
  { id: 6, name: 'Cloud Computing', image: webdev, progress: 30, category: 'DevOps & Cloud', modulesCount: 10, level: 'Intermediate' },
  { id: 7, name: 'Artificial Intelligence', image: cys, progress: 100, category: 'Advanced AI', modulesCount: 22, level: 'Advanced' },
  { id: 8, name: 'Mobile App Development', image: py, progress: 60, category: 'Cross-Platform', modulesCount: 15, level: 'Intermediate' },
];

const CircularProgress = ({ progress }) => {
  const radius = 22;
  const strokeWidth = 4.5;
  const normalizedRadius = radius - strokeWidth * 0.5;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  let strokeColor = '#38bdf8';
  if (progress === 100) strokeColor = '#34d399';
  else if (progress === 0) strokeColor = '#475569';

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg height={radius * 2} width={radius * 2} className="transform -rotate-90">
        <circle
          stroke="rgba(255, 255, 255, 0.08)"
          fill="transparent"
          strokeWidth={strokeWidth}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <circle
          stroke={strokeColor}
          fill="transparent"
          strokeWidth={strokeWidth}
          strokeDasharray={`${circumference} ${circumference}`}
          style={{
            strokeDashoffset,
            transition: 'stroke-dashoffset 0.6s ease-in-out',
          }}
          strokeLinecap="round"
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
      </svg>
      <span className="absolute text-[11px] font-bold text-slate-200">
        {progress}%
      </span>
    </div>
  );
};

const Courses = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [favorites, setFavorites] = useState(new Set());
  const [filter, setFilter] = useState('all');
  const [view, setView] = useState('card');
  const navigate = useNavigate();

  const toggleFavorite = (courseId, e) => {
    e.stopPropagation();
    const newFavorites = new Set(favorites);
    if (newFavorites.has(courseId)) {
      newFavorites.delete(courseId);
    } else {
      newFavorites.add(courseId);
    }
    setFavorites(newFavorites);
  };

  const filterTabs = [
    { id: 'all', label: 'All Courses' },
    { id: 'inProgress', label: 'In Progress' },
    { id: 'completed', label: 'Completed' },
    { id: 'new', label: 'Not Started' },
    { id: 'favorites', label: 'Starred' },
  ];

  const filteredCourses = coursesData.filter((course) => {
    const matchesSearchTerm = course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                              (course.category && course.category.toLowerCase().includes(searchTerm.toLowerCase()));
    const isFavorite = favorites.has(course.id);
    const isInProgress = course.progress > 0 && course.progress < 100;
    const isNew = course.progress === 0;
    const isCompleted = course.progress === 100;

    return (
      matchesSearchTerm &&
      (filter === 'all' ||
        (filter === 'favorites' && isFavorite) ||
        (filter === 'inProgress' && isInProgress) ||
        (filter === 'new' && isNew) ||
        (filter === 'completed' && isCompleted))
    );
  });

  const handleCourseClick = (courseId) => {
    navigate(`/dashboard/courses/modules/${courseId}`);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-900/40 via-indigo-900/30 to-slate-900/50 p-6 md:p-8 border border-white/10 shadow-2xl backdrop-blur-xl">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Student Learning Track
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Course Catalog & Pathways
            </h1>
            <p className="text-slate-400 text-sm md:text-base mt-1 max-w-xl">
              Master industry-standard programming languages and engineering subjects with hands-on coding tests.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-center">
              <div className="text-xs font-semibold text-slate-400 uppercase">Enrolled</div>
              <div className="text-xl font-bold text-white">{coursesData.length}</div>
            </div>
            <div className="px-4 py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-center">
              <div className="text-xs font-semibold text-emerald-400 uppercase">Completed</div>
              <div className="text-xl font-bold text-emerald-300">
                {coursesData.filter((c) => c.progress === 100).length}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter and Control Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/80 border border-white/10 shadow-lg">
        {/* Search */}
        <div className="relative w-full lg:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search courses or domains..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-950/70 border border-white/10 rounded-xl text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-colors"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 custom-scroll">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                filter === tab.id
                  ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/25 font-semibold'
                  : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-slate-200 border border-transparent'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* View Toggle */}
        <div className="flex items-center gap-1 bg-slate-950/80 p-1 rounded-xl border border-white/10 self-start lg:self-auto">
          <button
            onClick={() => setView('card')}
            className={`p-1.5 rounded-lg transition-colors ${
              view === 'card' ? 'bg-sky-500 text-white' : 'text-slate-400 hover:text-white'
            }`}
            title="Grid View"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setView('list')}
            className={`p-1.5 rounded-lg transition-colors ${
              view === 'list' ? 'bg-sky-500 text-white' : 'text-slate-400 hover:text-white'
            }`}
            title="List View"
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Courses Content */}
      {filteredCourses.length === 0 ? (
        <div className="text-center py-16 px-4 rounded-2xl bg-slate-900/50 border border-dashed border-white/10">
          <BookOpen className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-slate-300">No courses found</h3>
          <p className="text-sm text-slate-500 mt-1 max-w-sm mx-auto">
            Try adjusting your search criteria or switching the active filter tab.
          </p>
        </div>
      ) : view === 'card' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredCourses.map((course) => {
            const isFav = favorites.has(course.id);
            return (
              <div
                key={course.id}
                onClick={() => handleCourseClick(course.id)}
                className="group relative flex flex-col justify-between rounded-2xl bg-slate-900/70 border border-white/10 overflow-hidden hover:border-sky-500/50 hover:shadow-xl hover:shadow-sky-500/10 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              >
                {/* Top Image & Overlay */}
                <div className="relative h-44 w-full bg-slate-950 overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-85 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent" />

                  {/* Favorite star */}
                  <button
                    onClick={(e) => toggleFavorite(course.id, e)}
                    className="absolute top-3 right-3 p-2 rounded-xl bg-slate-950/70 backdrop-blur-md border border-white/10 text-slate-400 hover:text-amber-400 transition-colors"
                  >
                    <Star
                      className={`w-4 h-4 ${isFav ? 'text-amber-400 fill-amber-400' : ''}`}
                    />
                  </button>

                  {/* Badge */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-sky-500/20 text-sky-300 border border-sky-500/30 backdrop-blur-md">
                      {course.level}
                    </span>
                    <span className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-slate-950/70 text-slate-300 border border-white/10 backdrop-blur-md">
                      {course.modulesCount} Modules
                    </span>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-white group-hover:text-sky-400 transition-colors line-clamp-1">
                      {course.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-1">
                      {course.category}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <CircularProgress progress={course.progress} />
                      <div className="text-xs">
                        <div className="font-semibold text-slate-300">
                          {course.progress === 100
                            ? 'Completed'
                            : course.progress > 0
                            ? 'In Progress'
                            : 'Not Started'}
                        </div>
                        <div className="text-slate-500 text-[11px]">Assessment score</div>
                      </div>
                    </div>

                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 group-hover:bg-sky-500 group-hover:text-white transition-colors">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* List View */
        <div className="space-y-3">
          {filteredCourses.map((course) => {
            const isFav = favorites.has(course.id);
            return (
              <div
                key={course.id}
                onClick={() => handleCourseClick(course.id)}
                className="group flex flex-col md:flex-row items-center justify-between p-4 rounded-xl bg-slate-900/70 border border-white/10 hover:border-sky-500/50 hover:bg-slate-800/50 transition-all cursor-pointer gap-4"
              >
                <div className="flex items-center gap-4 w-full md:w-auto">
                  <img
                    src={course.image}
                    alt={course.name}
                    className="w-16 h-16 rounded-xl object-cover border border-white/10 flex-shrink-0"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-white group-hover:text-sky-400 transition-colors">
                        {course.name}
                      </h3>
                      <span className="text-xs px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20 font-medium">
                        {course.level}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      {course.category} • {course.modulesCount} Modules
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between w-full md:w-auto gap-6">
                  <div className="flex items-center gap-3">
                    <div className="w-32 bg-slate-950 rounded-full h-2 overflow-hidden border border-white/10">
                      <div
                        className="h-full bg-gradient-to-r from-sky-500 to-indigo-500 rounded-full"
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                    <span className="text-xs font-bold text-slate-300 min-w-[36px]">
                      {course.progress}%
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => toggleFavorite(course.id, e)}
                      className="p-2 rounded-lg bg-white/5 text-slate-400 hover:text-amber-400 transition-colors"
                    >
                      <Star className={`w-4 h-4 ${isFav ? 'text-amber-400 fill-amber-400' : ''}`} />
                    </button>
                    <div className="px-3 py-1.5 rounded-lg bg-sky-500 text-white text-xs font-semibold flex items-center gap-1 group-hover:bg-sky-400 transition-colors">
                      Open <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Courses;
