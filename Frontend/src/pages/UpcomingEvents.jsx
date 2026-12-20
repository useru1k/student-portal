import React, { useState } from 'react';
import {
  CalendarDays,
  Clock,
  Sparkles,
  MapPin,
  Tag,
  ArrowRight,
  Bell,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

const eventsData = [
  {
    id: 1,
    title: 'Web Development Assessment - I',
    date: 'October 20, 2026',
    time: '10:00 AM - 02:00 PM',
    type: 'Semester Exam',
    status: 'Upcoming',
    venue: 'Online Lab A',
    instructor: 'Mrs. Dhivya',
    duration: '4 Hours',
  },
  {
    id: 2,
    title: 'Data Science Exit Test - II',
    date: 'October 25, 2026',
    time: '03:00 PM - 04:30 PM',
    type: 'Exit Evaluation',
    status: 'Upcoming',
    venue: 'Online Lab B',
    instructor: 'Mr. Dinakaran',
    duration: '1.5 Hours',
  },
  {
    id: 3,
    title: 'National College CTF 2026',
    date: 'November 01, 2026',
    time: '11:00 AM - 01:00 PM',
    type: 'Hackathon / Contest',
    status: 'Live Registration',
    venue: 'Cyber Security Lab',
    instructor: 'Mr. Karthiban R',
    duration: '2 Hours',
  },
  {
    id: 4,
    title: 'Algorithms & Dynamic Programming Blitz',
    date: 'November 08, 2026',
    time: '02:00 PM - 04:00 PM',
    type: 'Coding Contest',
    status: 'Upcoming',
    venue: 'Virtual Arena',
    instructor: 'Mr. Yaswanthraj',
    duration: '2 Hours',
  },
  {
    id: 5,
    title: 'Cloud Architecture & DevOps Quiz',
    date: 'November 15, 2026',
    time: '10:00 AM - 11:30 AM',
    type: 'Module Test',
    status: 'Upcoming',
    venue: 'Cloud Lab 1',
    instructor: 'Mrs. Banu',
    duration: '1.5 Hours',
  },
];

const UpcomingEvents = () => {
  const [filter, setFilter] = useState('all');

  const filterTabs = [
    { id: 'all', label: 'All Events' },
    { id: 'Semester Exam', label: 'Semester Exams' },
    { id: 'Exit Evaluation', label: 'Exit Tests' },
    { id: 'Hackathon / Contest', label: 'Contests & CTFs' },
    { id: 'Module Test', label: 'Module Tests' },
  ];

  const filteredEvents = eventsData.filter((evt) => {
    if (filter === 'all') return true;
    return evt.type === filter;
  });

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-950/50 via-slate-900 to-slate-900 p-6 md:p-8 border border-white/10 shadow-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <CalendarDays className="w-3.5 h-3.5" />
              Academic Assessment Calendar
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white">
              Upcoming Assessments & Contests
            </h1>
            <p className="text-slate-400 text-sm mt-1 max-w-xl">
              Stay ahead of your exam schedule, campus hackathons, and certifications.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-center">
              <div className="text-xs font-semibold text-slate-400 uppercase">Scheduled</div>
              <div className="text-xl font-bold text-white">{eventsData.length}</div>
            </div>
            <div className="px-4 py-3 rounded-xl bg-sky-500/10 border border-sky-500/20 text-center">
              <div className="text-xs font-semibold text-sky-400 uppercase">This Month</div>
              <div className="text-xl font-bold text-sky-300">3</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 custom-scroll p-2 rounded-xl bg-slate-900/80 border border-white/10">
        {filterTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`px-4 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
              filter === tab.id
                ? 'bg-sky-500 text-white font-bold shadow-lg shadow-sky-500/25'
                : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-slate-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredEvents.map((event) => (
          <div
            key={event.id}
            className="group relative flex flex-col justify-between rounded-2xl bg-slate-900/80 p-6 border border-white/10 hover:border-sky-500/50 hover:shadow-xl hover:shadow-sky-500/10 transition-all duration-300 hover:-translate-y-1"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  {event.type}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-emerald-400 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {event.status}
                </span>
              </div>

              <h3 className="text-lg font-bold text-white group-hover:text-sky-400 transition-colors mb-3 line-clamp-2">
                {event.title}
              </h3>

              <div className="space-y-2 text-xs text-slate-400 py-3 my-2 border-y border-white/5">
                <div className="flex items-center gap-2.5">
                  <CalendarDays className="w-4 h-4 text-sky-400 flex-shrink-0" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                  <span>{event.time} ({event.duration})</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span>{event.venue} • {event.instructor}</span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-2">
              <button className="w-full py-2.5 px-4 rounded-xl bg-white/5 hover:bg-sky-500/10 text-slate-300 hover:text-sky-400 border border-white/10 hover:border-sky-500/30 text-xs font-semibold flex items-center justify-center gap-2 transition-all">
                <Bell className="w-3.5 h-3.5" /> Set Reminder
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UpcomingEvents;
