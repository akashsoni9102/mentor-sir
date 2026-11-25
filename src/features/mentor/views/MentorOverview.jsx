import React, { useEffect, useState } from 'react';
import { Users2, CalendarClock, AlertTriangle, CheckCircle2, ArrowRight, Video } from 'lucide-react';
import { useApp } from '../../student/context/AppContext';
import { motion } from 'motion/react';
import { mentorApi } from '../../../services/api/planner';
export const MentorOverview = () => {
  const { user, sessions, setActiveTab } = useApp();
  // Assigned students come from the database (ACTIVE mentorships), not from this browser's bookings.
  const [mentees, setMentees] = useState([]);
  useEffect(() => {
    let alive = true;
    mentorApi
      .listMentees()
      .then(list => alive && setMentees(list))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);
  // Paid sessions: the API returns only this mentor's bookings. Students pay at booking, so there is nothing to approve.
  const upcomingConfirmed = sessions
    .filter(b => b.status === 'CONFIRMED')
    .sort((a, b) => new Date(a.startAt) - new Date(b.startAt));
  const completedCount = sessions.filter(b => ['COMPLETED', 'CLOSED'].includes(b.status)).length;
  // Dynamically resolve real assigned students
  const assignedStudents = mentees;
  const studentAlerts = assignedStudents.map(st => ({
    id: st.id,
    name: st.name,
    avatar: st.avatar || 'https://ui-avatars.com/api/?background=4C3FBF&color=fff&name=' + encodeURIComponent(st.name || 'Student'),
    status: 'Active',
    streak: 0,
    lastActive: 'Active mentorship',
    focusArea: st.targetExamYear ? `UPSC CSE ${st.targetExamYear}` : 'UPSC CSE',
    needsAttention: !!(st && (st.adherenceRate != null ? st.adherenceRate < 40 : st.streak === 0))
  }));
  return (
    <div className="space-y-6 pb-20 md:pb-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-purple-500/20 bg-gradient-to-r from-purple-100/90 via-indigo-50/80 to-purple-50/70 dark:from-[#111A3A]/90 dark:via-[#192452]/70 dark:to-[#251754]/80 shadow-xl"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 font-bold px-2 py-0.5 rounded-full border border-purple-200 dark:border-purple-500/30">
                Mentor Command Desk
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                Faculty Mentor: {user.name}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Student Accountability & Diagnostics
            </h1>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 max-w-xl">
              Monitor preparation momentum, run your paid sessions, and set agreed follow-up commitments for
              your assigned aspirants.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab('mentor_requests')}
              className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold shadow-md transition-all flex items-center gap-1.5"
            >
              <CalendarClock className="w-4 h-4" />
              <span>My Sessions ({upcomingConfirmed.length})</span>
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* KPI Triage Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          whileHover={{ y: -3 }}
          className="glass-panel rounded-2xl p-5 border border-slate-200/90 dark:border-purple-500/15"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Assigned Aspirants</span>
            <Users2 className="w-4 h-4 text-purple-600 dark:text-purple-400" />
          </div>
          <span className="text-2xl font-black text-slate-900 dark:text-white font-tabular">
            {assignedStudents.length} Students
          </span>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">UPSC CSE 2026/2027 Cohort</p>
        </motion.div>

        <motion.div
          whileHover={{ y: -3 }}
          className="glass-panel rounded-2xl p-5 border border-slate-200/90 dark:border-purple-500/15"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Completed Sessions</span>
            <CalendarClock className="w-4 h-4 text-amber-500" />
          </div>
          <span className="text-2xl font-black text-amber-600 dark:text-amber-400 font-tabular">
            {completedCount} Done
          </span>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">Sessions you have finished</p>
        </motion.div>

        <motion.div
          whileHover={{ y: -3 }}
          className="glass-panel rounded-2xl p-5 border border-slate-200/90 dark:border-purple-500/15"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Confirmed Sessions</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400 font-tabular">
            {upcomingConfirmed.length} Active
          </span>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">Paid and booked</p>
        </motion.div>

        <motion.div
          whileHover={{ y: -3 }}
          className="glass-panel rounded-2xl p-5 border border-slate-200/90 dark:border-purple-500/15"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Students Needing Attention</span>
            <AlertTriangle className="w-4 h-4 text-rose-500" />
          </div>
          <span className="text-2xl font-black text-rose-600 dark:text-rose-400 font-tabular">
            {studentAlerts.filter(s => s.needsAttention).length} Attention
          </span>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">Consistency dropping &gt; 25%</p>
        </motion.div>
      </div>

      {/* Main Grid: Attention Queue & Upcoming Sessions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (2 cols): Student Accountability Triage */}
        <div className="lg:col-span-2 space-y-4">
          <div className="glass-panel rounded-3xl p-6 border border-slate-200/90 dark:border-purple-500/15">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Aspirant Momentum & Attention Board
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Track who is staying on track and who requires an check-in.
                </p>
              </div>

              <button
                onClick={() => setActiveTab('mentor_students')}
                className="text-xs text-purple-700 dark:text-purple-300 hover:text-purple-900 dark:hover:text-white font-bold flex items-center gap-1"
              >
                <span>All Students</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3">
              {studentAlerts.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    No aspirants yet. Students appear here once a mentorship with you is active.
                  </p>
                </div>
              ) : (
                studentAlerts.map(st => (
                  <div
                    key={st.id}
                    className="p-4 rounded-2xl bg-white/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={st.avatar}
                        alt={st.name}
                        className="w-11 h-11 rounded-full object-cover ring-2 ring-purple-500/20"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-slate-900 dark:text-white">{st.name}</h4>
                          <span
                            className={`text-[9px] px-2 py-0.5 rounded-full font-bold ${
                              st.needsAttention
                                ? 'bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300'
                                : 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300'
                            }`}
                          >
                            {st.status}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                          {st.focusArea} ·{' '}
                          <span className="text-purple-700 dark:text-purple-300 font-semibold">{st.lastActive}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-auto">
                      <button
                        onClick={() => setActiveTab('mentor_students')}
                        className="px-3.5 py-1.5 rounded-xl bg-purple-100 dark:bg-purple-600/20 hover:bg-purple-200 dark:hover:bg-purple-600/40 text-purple-700 dark:text-purple-300 hover:text-purple-900 dark:hover:text-white text-xs font-bold transition-colors"
                      >
                        Deep Dive Profile
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Next Immediate Appointments */}
        <div className="space-y-4">
          <div className="glass-panel rounded-3xl p-6 border border-slate-200/90 dark:border-purple-500/15">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-3">Immediate Schedule</h3>

            {upcomingConfirmed.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">No upcoming sessions.</p>
            ) : (
              <div className="space-y-3">
                {upcomingConfirmed.map(bk => (
                  <div
                    key={bk.id}
                    className="p-4 rounded-2xl bg-purple-50/80 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-500/20 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900 dark:text-white">{bk.student?.name || bk.studentName || "Student"}</span>
                      <span className="text-[10px] text-purple-700 dark:text-purple-300 font-bold bg-purple-100 dark:bg-purple-900/50 px-2 py-0.5 rounded">
                        {bk.sessionDate} · {bk.startTime}
                      </span>
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 line-clamp-2">
                      Topic: {bk.topic}
                    </p>
                    {bk.meetLink && (
                      <a
                        href={bk.meetLink}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 mt-2 transition-all shadow-sm"
                      >
                        <Video className="w-3.5 h-3.5" />
                        <span>Launch Session Room</span>
                      </a>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
