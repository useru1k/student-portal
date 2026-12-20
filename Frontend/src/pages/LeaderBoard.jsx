import React, { useState } from 'react';
import {
  Trophy,
  Flame,
  Search,
  Filter,
  Users,
  Award,
  TrendingUp,
  Sparkles,
  Crown,
} from 'lucide-react';

const leaderboardData = [
  { rank: 1, id: 1, name: 'Yuvan Krishna', score: 95, streak: 5, department: 'Computer Science', studentId: 'CS001', year: '1st Year' },
  { rank: 2, id: 2, name: 'Nivash', score: 90, streak: 3, department: 'Mechanical', studentId: 'ME002', year: '2nd Year' },
  { rank: 3, id: 3, name: 'Bharathi', score: 85, streak: 7, department: 'EEE', studentId: 'EE003', year: '3rd Year' },
  { rank: 4, id: 4, name: 'Deepika', score: 80, streak: 2, department: 'Civil', studentId: 'CE004', year: '4th Year' },
  { rank: 5, id: 5, name: 'Abinaya', score: 75, streak: 4, department: 'ECE', studentId: 'ECE005', year: '1st Year' },
  { rank: 6, id: 6, name: 'Yazhini', score: 70, streak: 1, department: 'Bio-Medical', studentId: 'BME006', year: '2nd Year' },
  { rank: 7, id: 7, name: 'Ajay Kumar', score: 65, streak: 4, department: 'Computer Science(CS)', studentId: 'CYS008', year: '2nd Year' },
  { rank: 8, id: 8, name: 'Chandhiya', score: 65, streak: 4, department: 'AIML', studentId: 'ML006', year: '3rd Year' },
  { rank: 9, id: 9, name: 'Sowbarnika', score: 65, streak: 4, department: 'Bio-Technology', studentId: 'BT007', year: '3rd Year' },
  { rank: 10, id: 10, name: 'Madhu', score: 65, streak: 4, department: 'AIML', studentId: 'ML007', year: '3rd Year' },
  { rank: 11, id: 11, name: 'Nivetha', score: 65, streak: 4, department: 'Information Technology', studentId: 'IT010', year: '3rd Year' },
  { rank: 12, id: 12, name: 'Hari', score: 65, streak: 4, department: 'AIDS', studentId: 'DS007', year: '2nd Year' },
  { rank: 13, id: 13, name: 'Deepa', score: 65, streak: 4, department: 'Agricultural Engineering', studentId: 'AE007', year: '3rd Year' },
  { rank: 14, id: 14, name: 'Sam Britto', score: 65, streak: 4, department: 'Computer Science(CS)', studentId: 'CYS007', year: '2nd Year' },
  { rank: 15, id: 15, name: 'Sree Aswath', score: 65, streak: 4, department: 'Information Technology', studentId: 'IT007', year: '2nd Year' },
  { rank: 16, id: 16, name: 'Subashini', score: 65, streak: 4, department: 'ECE(VLSI)', studentId: 'VLSI007', year: '3rd Year' },
  { rank: 17, id: 17, name: 'Harshini', score: 65, streak: 4, department: 'Food Technology', studentId: 'FT007', year: '4th Year' },
];

const departments = ['All Departments', ...new Set(leaderboardData.map((s) => s.department))];
const years = ['All Years', '1st Year', '2nd Year', '3rd Year', '4th Year'];

const LeaderBoard = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('All Departments');
  const [selectedYear, setSelectedYear] = useState('All Years');

  const totalParticipants = leaderboardData.length;
  const averageScore =
    leaderboardData.reduce((sum, student) => sum + student.score, 0) / totalParticipants;
  const topPerformer = leaderboardData[0]?.name || 'N/A';

  const filteredParticipants = leaderboardData.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.studentId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = selectedDept === 'All Departments' || student.department === selectedDept;
    const matchesYear = selectedYear === 'All Years' || student.year === selectedYear;
    return matchesSearch && matchesDept && matchesYear;
  });

  const top3 = leaderboardData.slice(0, 3);

  const getRankPill = (rank) => {
    if (rank === 1) {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold shadow-lg shadow-amber-500/10">
          <Crown className="w-3.5 h-3.5 text-amber-400" /> #1 Gold
        </span>
      );
    }
    if (rank === 2) {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-300/20 text-slate-200 border border-slate-300/40 text-xs font-bold">
          <Award className="w-3.5 h-3.5 text-slate-300" /> #2 Silver
        </span>
      );
    }
    if (rank === 3) {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-700/20 text-amber-400 border border-amber-700/40 text-xs font-bold">
          <Award className="w-3.5 h-3.5 text-amber-600" /> #3 Bronze
        </span>
      );
    }
    return (
      <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-white/5 text-slate-400 text-xs font-semibold border border-white/5">
        #{rank}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-amber-950/40 via-slate-900 to-slate-900 p-6 md:p-8 border border-white/10 shadow-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Trophy className="w-3.5 h-3.5" />
              Global Engineering Arena
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white">
              Student Leaderboard & Standings
            </h1>
            <p className="text-slate-400 text-sm mt-1 max-w-xl">
              Track top coders, continuous problem-solving streaks, and departmental rankings in real time.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-center min-w-[100px]">
              <div className="text-xs text-slate-400 font-medium">Rankings</div>
              <div className="text-xl font-bold text-white mt-0.5">{totalParticipants}</div>
            </div>
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-center min-w-[100px]">
              <div className="text-xs text-emerald-400 font-medium">Avg Score</div>
              <div className="text-xl font-bold text-emerald-300 mt-0.5">{averageScore.toFixed(1)}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Top 3 Podium Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {top3.map((student, idx) => {
          const colors = [
            { border: 'border-amber-500/40', glow: 'shadow-amber-500/10', title: 'Champion', icon: Crown, iconColor: 'text-amber-400' },
            { border: 'border-slate-300/30', glow: 'shadow-slate-400/10', title: 'Runner Up', icon: Award, iconColor: 'text-slate-300' },
            { border: 'border-amber-700/30', glow: 'shadow-amber-700/10', title: '3rd Place', icon: Award, iconColor: 'text-amber-500' },
          ][idx];

          return (
            <div
              key={student.id}
              className={`relative overflow-hidden rounded-2xl bg-slate-900/80 p-5 border ${colors.border} shadow-xl ${colors.glow} flex flex-col justify-between`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    {colors.title}
                  </span>
                  <h3 className="text-lg font-bold text-white mt-1">{student.name}</h3>
                  <p className="text-xs text-slate-400">{student.department} • {student.year}</p>
                </div>
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                  <colors.icon className={`w-6 h-6 ${colors.iconColor}`} />
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-500">Total Score</div>
                  <div className="text-2xl font-black text-sky-400">{student.score} pts</div>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold">
                  <Flame className="w-4 h-4 fill-current" />
                  {student.streak} Day Streak
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row items-center gap-3 p-4 rounded-xl bg-slate-900/80 border border-white/10 shadow-lg">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search by student name or roll ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-950/70 border border-white/10 rounded-xl text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-sky-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <select
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            className="w-full md:w-auto px-3.5 py-2 bg-slate-950/70 border border-white/10 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-sky-500"
          >
            {departments.map((dept, index) => (
              <option key={index} value={dept} className="bg-slate-900 text-slate-200">
                {dept}
              </option>
            ))}
          </select>

          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="w-full md:w-auto px-3.5 py-2 bg-slate-950/70 border border-white/10 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-sky-500"
          >
            {years.map((year, index) => (
              <option key={index} value={year} className="bg-slate-900 text-slate-200">
                {year}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Leaderboard Table */}
      <div className="rounded-2xl bg-slate-900/80 border border-white/10 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-300">
            <thead className="bg-slate-950/80 text-slate-400 uppercase text-[11px] font-bold tracking-wider border-b border-white/10">
              <tr>
                <th className="py-3.5 px-4">Rank</th>
                <th className="py-3.5 px-4">Student</th>
                <th className="py-3.5 px-4">Roll ID</th>
                <th className="py-3.5 px-4">Department</th>
                <th className="py-3.5 px-4">Academic Year</th>
                <th className="py-3.5 px-4">Score</th>
                <th className="py-3.5 px-4 text-right">Activity Streak</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredParticipants.map((student) => (
                <tr key={student.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3.5 px-4">{getRankPill(student.rank)}</td>
                  <td className="py-3.5 px-4 font-semibold text-white">
                    {student.name}
                  </td>
                  <td className="py-3.5 px-4 text-slate-400 font-mono text-xs">
                    {student.studentId}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-1 rounded-md text-xs bg-white/5 text-slate-300 border border-white/5">
                      {student.department}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-400 text-xs">{student.year}</td>
                  <td className="py-3.5 px-4">
                    <span className="font-extrabold text-sky-400 text-base">{student.score}</span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-bold">
                      <Flame className="w-3.5 h-3.5 fill-current" />
                      {student.streak} Days
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default LeaderBoard;
