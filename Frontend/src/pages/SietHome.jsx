import React, { useState } from 'react';
import {
  GraduationCap,
  Mail,
  Building2,
  Users,
  Search,
  ExternalLink,
  PhoneCall,
  Sparkles,
  MapPin,
} from 'lucide-react';

const staffData = [
  {
    courseId: 1,
    courseName: 'Web Development & Full-Stack Systems',
    department: 'Computer Science & Engineering',
    staff: [
      { name: 'Mrs. Dhivya', role: 'Associate Professor', email: 'dhivyacse@siet.ac.in', room: 'CSE Block 302', officeHours: '02:00 PM - 04:00 PM' },
      { name: 'Mrs. Banu', role: 'Assistant Professor', email: 'banucse@siet.ac.in', room: 'CSE Block 305', officeHours: '10:00 AM - 12:00 PM' },
    ],
  },
  {
    courseId: 2,
    courseName: 'Data Science & Big Data Engineering',
    department: 'Artificial Intelligence & Data Science',
    staff: [
      { name: 'Mr. Dinakaran', role: 'Lead Instructor & Assistant Professor', email: 'dinakarancse@siet.ac.in', room: 'AIDS Lab 101', officeHours: '01:00 PM - 03:00 PM' },
    ],
  },
  {
    courseId: 3,
    courseName: 'Cyber Security & Network Defense',
    department: 'Cyber Security Department',
    staff: [
      { name: 'Mr. Karthiban R', role: 'Head of Lab & Assistant Professor', email: 'karthibanrcse@siet.ac.in', room: 'CYS Center of Excellence', officeHours: '09:00 AM - 11:00 AM' },
      { name: 'Mr. Yaswanthraj', role: 'Assistant Professor & Security Specialist', email: 'yaswanthrajcys@siet.ac.in', room: 'CYS Block 204', officeHours: '02:00 PM - 04:00 PM' },
    ],
  },
];

const SietHome = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredStaffData = staffData.filter((course) => {
    const matchesCourse = course.courseName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStaff = course.staff.some(
      (s) =>
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return matchesCourse || matchesStaff;
  });

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-950/40 via-slate-900 to-slate-900 p-6 md:p-8 border border-white/10 shadow-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Building2 className="w-3.5 h-3.5" />
              Academic Department Directory
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white">
              Course In-Charge & Faculty Mentors
            </h1>
            <p className="text-slate-400 text-sm mt-1 max-w-xl">
              Connect with professors, coordinators, and course in-charges for academic guidance and test reviews.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-center min-w-[120px]">
            <div className="text-xs text-slate-400 font-medium">Departments</div>
            <div className="text-xl font-bold text-white mt-0.5">{staffData.length} Tracks</div>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative w-full max-w-md">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
        <input
          type="text"
          placeholder="Search by faculty name, subject, or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-slate-900/80 border border-white/10 rounded-xl text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-sky-500"
        />
      </div>

      {/* Faculty Cards Grid */}
      <div className="space-y-5">
        {filteredStaffData.map((course) => (
          <div
            key={course.courseId}
            className="rounded-2xl bg-slate-900/80 border border-white/10 p-6 shadow-xl space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/5">
              <div>
                <span className="text-xs font-semibold text-sky-400 uppercase tracking-wider">
                  {course.department}
                </span>
                <h3 className="text-lg font-bold text-white mt-0.5">{course.courseName}</h3>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-slate-300 border border-white/10 self-start sm:self-auto">
                {course.staff.length} Faculty Member{course.staff.length > 1 ? 's' : ''}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {course.staff.map((member, index) => (
                <div
                  key={index}
                  className="p-4 rounded-xl bg-slate-950/70 border border-white/10 hover:border-sky-500/40 transition-all flex flex-col justify-between"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="text-base font-bold text-white">{member.name}</h4>
                      <p className="text-xs text-slate-400 mt-0.5">{member.role}</p>
                    </div>
                    <div className="p-2 rounded-lg bg-sky-500/10 text-sky-400 border border-sky-500/20">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/5 space-y-1.5 text-xs text-slate-400">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                      <span>{member.room}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-3.5 h-3.5 text-amber-400" />
                      <span>Hours: {member.officeHours}</span>
                    </div>
                  </div>

                  <div className="mt-4 pt-2">
                    <a
                      href={`mailto:${member.email}`}
                      className="w-full py-2 px-3 rounded-lg bg-white/5 hover:bg-sky-500 text-slate-300 hover:text-white border border-white/10 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
                    >
                      <Mail className="w-3.5 h-3.5" /> Email: {member.email}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SietHome;
