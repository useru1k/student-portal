import React, { useState, useEffect } from 'react';
import { Search, Edit3Icon, Trash2Icon, Plus, BookOpen, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import webdev from '../assets/img/webdev.png';
import ds from '../assets/img/ds.png';
import cys from '../assets/img/cys.png';
import py from '../assets/img/py.png';

// Initial course data
const initialCoursesData = [
  { id: 1, name: 'Web Development', image: webdev },
  { id: 2, name: 'Data Science', image: ds },
  { id: 3, name: 'Cybersecurity', image: cys },
  { id: 4, name: 'Python Programming', image: py },
  { id: 5, name: 'Machine Learning', image: ds },
  { id: 6, name: 'Cloud Computing', image: webdev },
  { id: 7, name: 'Artificial Intelligence', image: cys },
  { id: 8, name: 'Mobile App Development', image: py },
];

const A_Courses = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [courses, setCourses] = useState(() => {
    const savedCourses = localStorage.getItem('courses');
    return savedCourses ? JSON.parse(savedCourses) : initialCoursesData;
  });
  const [showModal, setShowModal] = useState(false);
  const [newCourseName, setNewCourseName] = useState('');
  const [newCourseImage, setNewCourseImage] = useState('');
  const [editingCourseId, setEditingCourseId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.setItem('courses', JSON.stringify(courses));
  }, [courses]);

  const filteredCourses = courses.filter((course) =>
    course.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCardClick = (courseId) => {
    navigate('/adashboard/amodules');
  };

  const handleAddCourse = () => {
    setNewCourseName('');
    setNewCourseImage('');
    setEditingCourseId(null);
    setShowModal(true);
  };

  const handleEditCourse = (courseId) => {
    const course = courses.find((c) => c.id === courseId);
    if (course) {
      setEditingCourseId(courseId);
      setNewCourseName(course.name);
      setNewCourseImage(course.image);
      setShowModal(true);
    }
  };

  const handleSaveCourse = () => {
    if (editingCourseId) {
      setCourses((prevCourses) =>
        prevCourses.map((course) =>
          course.id === editingCourseId
            ? { ...course, name: newCourseName, image: newCourseImage }
            : course
        )
      );
    } else {
      const newCourse = {
        id: courses.length + 1,
        name: newCourseName,
        image: newCourseImage,
      };
      setCourses((prevCourses) => [...prevCourses, newCourse]);
    }
    setShowModal(false);
  };

  const handleDeleteCourse = (courseId) => {
    setCourses((prevCourses) => prevCourses.filter((course) => course.id !== courseId));
  };

  return (
    <>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="space-y-1">
          <h2 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-amber-400" />
            Course Management
          </h2>
          <p className="text-xs text-slate-400">Manage curriculum modules and assessments</p>
        </div>

        <button
          onClick={handleAddCourse}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-rose-600 text-white text-xs font-bold shadow-lg shadow-amber-500/20 hover:shadow-amber-500/30 transition-all"
        >
          <Plus className="w-4 h-4" /> Add Course
        </button>
      </div>

      {/* Search */}
      <div className="relative max-w-sm mb-6">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input
          type="text"
          placeholder="Search courses..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-white/10 text-slate-200 text-xs rounded-xl focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 focus:outline-none placeholder-slate-500 transition-all"
        />
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[65vh] overflow-y-auto custom-scroll pr-1">
        {filteredCourses.map((course) => (
          <div
            key={course.id}
            className="group bg-slate-900/80 border border-white/10 rounded-2xl overflow-hidden cursor-pointer hover:border-amber-500/30 hover:shadow-xl hover:shadow-amber-500/5 transition-all duration-300"
            onClick={() => handleCardClick(course.id)}
          >
            <div className="relative h-36 overflow-hidden">
              <img
                src={course.image}
                alt={course.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
            </div>

            <div className="p-4 flex items-center justify-between">
              <h3 className="text-sm font-bold text-white truncate">{course.name}</h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleEditCourse(course.id);
                  }}
                  className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-amber-400 hover:bg-amber-500/15 hover:border-amber-500/30 transition-all"
                  title="Edit"
                >
                  <Edit3Icon size={13} />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteCourse(course.id);
                  }}
                  className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-rose-400 hover:bg-rose-500/15 hover:border-rose-500/30 transition-all"
                  title="Delete"
                >
                  <Trash2Icon size={13} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-slate-900 border border-white/10 rounded-2xl p-6 w-full max-w-sm shadow-2xl space-y-5">
            <div className="space-y-1">
              <h2 className="text-base font-extrabold text-white">
                {editingCourseId ? 'Edit Course' : 'Add New Course'}
              </h2>
              <p className="text-[11px] text-slate-400">Fill in the course details below</p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Course Name</label>
                <input
                  type="text"
                  placeholder="e.g. Machine Learning"
                  value={newCourseName}
                  onChange={(e) => setNewCourseName(e.target.value)}
                  className="w-full p-3 bg-slate-950 border border-white/10 text-slate-200 text-sm rounded-xl focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 focus:outline-none placeholder-slate-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Image URL</label>
                <input
                  type="text"
                  placeholder="https://..."
                  value={newCourseImage}
                  onChange={(e) => setNewCourseImage(e.target.value)}
                  className="w-full p-3 bg-slate-950 border border-white/10 text-slate-200 text-sm rounded-xl focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 focus:outline-none placeholder-slate-500"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-white/5 text-slate-300 border border-white/10 rounded-xl text-xs font-semibold hover:bg-white/10 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveCourse}
                className="px-5 py-2 bg-gradient-to-r from-amber-500 to-rose-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-amber-500/20 hover:shadow-amber-500/30 transition-all"
              >
                {editingCourseId ? 'Save Changes' : 'Add Course'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default A_Courses;
