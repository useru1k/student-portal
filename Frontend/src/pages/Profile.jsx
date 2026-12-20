import React, { useState, useEffect } from 'react';
import {
  User,
  Mail,
  Fingerprint,
  Edit3,
  Lock,
  GraduationCap,
  ShieldCheck,
  BookOpen,
  Trophy,
  CheckCircle2,
  Settings,
  ArrowRight,
  Flame,
  X,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import webdev from '../assets/img/webdev.png';
import ds from '../assets/img/ds.png';
import cys from '../assets/img/cys.png';
import py from '../assets/img/py.png';

const coursesData = [
  { id: 1, name: 'Web Development', progress: 0, image: webdev, category: 'Frontend & Backend', modules: 12 },
  { id: 2, name: 'Data Science', progress: 40, image: ds, category: 'Analytics & AI', modules: 16 },
  { id: 3, name: 'Cybersecurity', progress: 90, image: cys, category: 'Security & Networks', modules: 14 },
  { id: 4, name: 'Python Programming', progress: 90, image: py, category: 'Core Language', modules: 20 },
  { id: 5, name: 'Machine Learning', progress: 50, image: ds, category: 'AI & Data', modules: 18 },
  { id: 6, name: 'Cloud Computing', progress: 30, image: webdev, category: 'DevOps & Cloud', modules: 10 },
  { id: 7, name: 'Artificial Intelligence', progress: 100, image: cys, category: 'Advanced AI', modules: 22 },
  { id: 8, name: 'Mobile App Development', progress: 60, image: py, category: 'Cross-Platform', modules: 15 },
];

const Profile = () => {
  const initialStudent = {
    name: 'Bharathi A K',
    id: '001',
    rollNumber: '22CY0008',
    email: 'bharathi@siet.ac.in',
    department: 'Cyber Security',
    batch: '2022 - 2026',
    semester: '6th Semester',
    streak: 7,
  };

  const [student, setStudent] = useState(() => {
    const saved = localStorage.getItem('studentData');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return initialStudent;
      }
    }
    const portalUser = localStorage.getItem('portalUser');
    if (portalUser) {
      try {
        const u = JSON.parse(portalUser);
        return {
          ...initialStudent,
          name: u.name || initialStudent.name,
          id: u.id || initialStudent.id,
          email: u.email || initialStudent.email,
        };
      } catch (e) {
        return initialStudent;
      }
    }
    return initialStudent;
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editedStudent, setEditedStudent] = useState(student);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [passwordStatus, setPasswordStatus] = useState('');
  const navigate = useNavigate();

  const handleEditClick = () => {
    setEditedStudent(student);
    setIsModalOpen(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditedStudent({ ...editedStudent, [name]: value });
  };

  const handleSaveChanges = (e) => {
    e.preventDefault();
    setStudent(editedStudent);
    setIsModalOpen(false);
    localStorage.setItem('studentData', JSON.stringify(editedStudent));
  };

  const handleCourseClick = (courseId) => {
    navigate(`/dashboard/courses/modules/${courseId}`);
  };

  const completedCourses = coursesData.filter((c) => c.progress === 100).length;
  const inProgressCourses = coursesData.filter((c) => c.progress > 0 && c.progress < 100).length;
  const avgProgress = Math.round(
    coursesData.reduce((acc, c) => acc + c.progress, 0) / coursesData.length
  );

  return (
    <div className="space-y-6">
      {/* Student Passport Card */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-950/40 via-slate-900 to-slate-900 p-6 md:p-8 border border-white/10 shadow-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            {/* Avatar Glowing Ring */}
            <div className="relative flex-shrink-0">
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-gradient-to-tr from-sky-500 via-indigo-500 to-purple-500 p-0.5 shadow-xl shadow-sky-500/20">
                <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-2xl md:text-3xl font-extrabold text-sky-400">
                  {student.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')
                    .slice(0, 2)
                    .toUpperCase()}
                </div>
              </div>
              <div className="absolute -bottom-1.5 -right-1.5 p-1 rounded-lg bg-slate-900 border border-white/10 text-emerald-400">
                <ShieldCheck className="w-4 h-4" />
              </div>
            </div>

            {/* Info */}
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl md:text-3xl font-extrabold text-white">
                  {student.name}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-500/10 text-sky-400 border border-sky-500/20">
                  Verified Student
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-slate-400">
                <span className="flex items-center gap-1">
                  <Fingerprint className="w-3.5 h-3.5 text-sky-400" />
                  Roll ID: <strong className="text-slate-200">{student.id}</strong>
                </span>
                <span className="flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-indigo-400" />
                  {student.email}
                </span>
                <span className="flex items-center gap-1">
                  <GraduationCap className="w-3.5 h-3.5 text-purple-400" />
                  {student.department} • {student.batch}
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2.5 self-start md:self-auto">
            <button
              onClick={handleEditClick}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 text-xs font-semibold flex items-center gap-1.5 transition-all"
            >
              <Edit3 className="w-3.5 h-3.5" /> Edit Profile
            </button>
            <button
              onClick={() => setIsPasswordModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 border border-sky-500/20 text-xs font-semibold flex items-center gap-1.5 transition-all"
            >
              <Lock className="w-3.5 h-3.5" /> Password
            </button>
          </div>
        </div>
      </div>

      {/* Academic Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/10">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Overall Progress</span>
            <BookOpen className="w-4 h-4 text-sky-400" />
          </div>
          <div className="text-2xl font-black text-white">{avgProgress}%</div>
          <div className="w-full bg-slate-950 h-1.5 rounded-full mt-2 overflow-hidden">
            <div className="bg-sky-500 h-full rounded-full" style={{ width: `${avgProgress}%` }} />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/10">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Completed</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-emerald-400">{completedCourses} Courses</div>
          <div className="text-xs text-slate-500 mt-1">100% finished</div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/10">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>In Progress</span>
            <Trophy className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-2xl font-black text-indigo-400">{inProgressCourses} Courses</div>
          <div className="text-xs text-slate-500 mt-1">Active assessments</div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/10">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Coding Streak</span>
            <Flame className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-black text-amber-400">{student.streak || 7} Days</div>
          <div className="text-xs text-slate-500 mt-1">Active continuous solver</div>
        </div>
      </div>

      {/* Enrolled Courses Section */}
      <div className="rounded-2xl bg-slate-900/80 border border-white/10 p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white">Enrolled Learning Modules</h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Click any module to continue tests and view progress.
            </p>
          </div>
          <span className="text-xs px-3 py-1 rounded-full bg-white/5 text-slate-400 border border-white/10">
            {coursesData.length} Registered
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {coursesData.map((course) => (
            <div
              key={course.id}
              onClick={() => handleCourseClick(course.id)}
              className="group p-4 rounded-xl bg-slate-950/70 border border-white/10 hover:border-sky-500/50 transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="relative h-28 rounded-lg overflow-hidden mb-3 bg-slate-900">
                  <img
                    src={course.image}
                    alt={course.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
                  <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded text-[10px] font-semibold bg-sky-500/30 text-sky-300 backdrop-blur-md">
                    {course.modules} Modules
                  </span>
                </div>

                <h4 className="text-sm font-bold text-white group-hover:text-sky-400 transition-colors line-clamp-1">
                  {course.name}
                </h4>
                <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{course.category}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-20 bg-slate-900 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="h-full bg-sky-500 rounded-full"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                  <span className="text-xs font-bold text-slate-300">{course.progress}%</span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-sky-400 transition-colors" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Edit Profile Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="relative w-full max-w-md rounded-2xl bg-slate-900 border border-white/10 p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="text-lg font-bold text-white">Edit Student Details</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveChanges} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={editedStudent.name}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-white/10 rounded-xl text-sm text-slate-200 focus:outline-none focus:border-sky-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Student Roll ID</label>
                <input
                  type="text"
                  name="id"
                  value={editedStudent.id}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-white/10 rounded-xl text-sm text-slate-200 focus:outline-none focus:border-sky-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={editedStudent.email}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-white/10 rounded-xl text-sm text-slate-200 focus:outline-none focus:border-sky-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Department</label>
                <input
                  type="text"
                  name="department"
                  value={editedStudent.department || ''}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-white/10 rounded-xl text-sm text-slate-200 focus:outline-none focus:border-sky-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white text-xs font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-white text-xs font-semibold shadow-lg shadow-sky-500/20 transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Change Password Modal */}
      {isPasswordModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="relative w-full max-w-md rounded-2xl bg-slate-900 border border-white/10 p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="text-lg font-bold text-white">Change Account Password</h3>
              <button
                onClick={() => setIsPasswordModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setPasswordStatus('Password updated successfully!');
                setTimeout(() => {
                  setPasswordStatus('');
                  setIsPasswordModalOpen(false);
                }, 1200);
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Old Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-white/10 rounded-xl text-sm text-slate-200 focus:outline-none focus:border-sky-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">New Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-white/10 rounded-xl text-sm text-slate-200 focus:outline-none focus:border-sky-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Confirm New Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-white/10 rounded-xl text-sm text-slate-200 focus:outline-none focus:border-sky-500"
                  required
                />
              </div>

              {passwordStatus && (
                <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium text-center">
                  {passwordStatus}
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsPasswordModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white text-xs font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-white text-xs font-semibold shadow-lg shadow-sky-500/20 transition-colors"
                >
                  Update Password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
