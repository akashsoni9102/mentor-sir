import React, { useEffect, useState } from 'react';
import { Users, CheckCircle2, Flame, BookOpen, Lock } from 'lucide-react';
import { useApp } from '../../student/context/AppContext';
import { motion } from 'motion/react';
import { FieldError } from '../../../shared/FieldError';
import { toLocalISODate } from '../../student/utils/dateUtils';
import { mentorApi } from '../../../services/api/planner';
export const MyStudentsView = () => {
  const { user: _user, addNotification, addToast } = useApp();
  const [mentees, setMentees] = useState([]);
  const [summaries, setSummaries] = useState({});
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [selectedStudentId, setSelectedStudentId] = useState(null);
  const [journalEntries, setJournalEntries] = useState([]);
  const [feedbackNote, setFeedbackNote] = useState('');
  const [newFollowUpTask, setNewFollowUpTask] = useState('');
  const [followUpList, setFollowUpList] = useState([]);
  const [followUpError, setFollowUpError] = useState('');
  const [feedbackSaved, setFeedbackSaved] = useState(false);
  const [sending, setSending] = useState(false);

  // Roster and progress come from the database: only students with an ACTIVE mentorship with this mentor.
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const roster = await mentorApi.listMentees();
        if (!alive) return;
        setMentees(roster);
        const entries = await Promise.all(
          roster.slice(0, 30).map(s => mentorApi.getMenteeSummary(s.id).then(sum => [s.id, sum]).catch(() => [s.id, null]))
        );
        if (alive) setSummaries(Object.fromEntries(entries));
      } catch (err) {
        if (alive) setLoadError(err?.response?.data?.error?.message || 'Could not load your students.');
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const withStats = s => {
    const sum = summaries[s.id];
    const adherence = sum ? Math.round((sum.taskCompletionRate || 0) * 100) : 0;
    const hasTasks = sum && sum.recentTasks.length > 0;
    return {
      ...s,
      avatar: s.avatar || 'https://ui-avatars.com/api/?background=4C3FBF&color=fff&name=' + encodeURIComponent(s.name || 'Student'),
      targetYear: sum?.targetExamYear || s.targetExamYear || '—',
      optional: sum?.optionalSubject || 'Not set',
      streak: sum?.streak?.current || 0,
      hoursToday: sum ? (sum.todayMinutes / 60).toFixed(1) + ' hrs' : '—',
      adherenceRate: adherence,
      status: hasTasks && adherence < 40 ? 'Falling Behind' : 'On Track',
      allowJournalAccess: sum ? sum.allowMentorAccessToJournal : true,
      summary: sum
    };
  };
  const menteeCards = mentees.map(withStats);
  const currentMentee = menteeCards.find(x => x.id === selectedStudentId) || menteeCards[0];
  const currentId = currentMentee?.id;
  const currentAllowsJournal = currentMentee?.allowJournalAccess;

  // The student's shared journal entries (private ones are never sent by the server).
  useEffect(() => {
    setJournalEntries([]);
    if (!currentId || !currentAllowsJournal) return undefined;
    let alive = true;
    mentorApi
      .listMenteeJournal(currentId)
      .then(list => alive && setJournalEntries(list))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [currentId, currentAllowsJournal]);
  const handleAddFollowUp = () => {
    if (!newFollowUpTask.trim()) return;
    setFollowUpList(prev => [...prev, newFollowUpTask.trim()]);
    setNewFollowUpTask('');
    setFollowUpError('');
  };
  const handleSaveMentorFeedback = async e => {
    e.preventDefault();
    if (!currentMentee) return;
    if (followUpList.length === 0) {
      // Inline, next to the field. If something is typed but not added yet, say so.
      setFollowUpError(
        newFollowUpTask.trim()
          ? 'You typed a task but haven\u2019t added it yet. Press \u201C+ Add\u201D first.'
          : 'Add at least one follow-up task. Your observation is attached to each task you prescribe.'
      );
      document.getElementById('follow-up-input')?.focus();
      return;
    }
    setFollowUpError('');
    setSending(true);
    // Prescribe the tasks into the student's planner (saved in the database).
    const results = await Promise.allSettled(
      followUpList.map(title =>
        mentorApi.prescribeTask(currentMentee.id, {
          title,
          subject: 'General Studies 2',
          category: 'mains_gs2',
          priority: 'high',
          type: 'answer_writing',
          date: toLocalISODate(),
          estimatedMinutes: 45,
          notes: feedbackNote || 'Targeted speed & structural drill'
        })
      )
    );
    setSending(false);
    const sent = results.filter(r => r.status === 'fulfilled').length;
    const failed = results.length - sent;
    // Keep the ones that failed so they can be retried.
    setFollowUpList(prev => prev.filter((_, i) => results[i].status === 'rejected'));
    if (sent > 0) {
      setFeedbackSaved(true);
      setFeedbackNote('');
      setTimeout(() => setFeedbackSaved(false), 2500);
      addToast({
        title: 'Follow-ups added to ' + currentMentee.name + "'s planner",
        message: sent + ' task' + (sent === 1 ? '' : 's') + ' prescribed' + (failed ? ', ' + failed + ' failed — try again.' : '.'),
        // Some tasks went through, so a partial failure is a warning, not a red error.
        type: failed ? 'warning' : 'success',
        duration: failed ? 7000 : 4000
      });
      addNotification({
        title: 'Mentor Feedback Dispatched',
        message: 'Prescribed ' + sent + ' action items to ' + currentMentee.name + '.',
        timestamp: 'Just now',
        read: false,
        type: 'mentorship'
      });
    } else {
      addToast({
        title: 'Could not prescribe tasks',
        message: results[0]?.reason?.response?.data?.error?.message || 'Please try again.',
        type: 'error',
        duration: 5000
      });
    }
  };
  if (loading) {
    return <div className="p-8 text-xs text-slate-500 dark:text-slate-400">Loading your students…</div>;
  }
  if (loadError) {
    return <div className="p-8 text-xs text-rose-600 dark:text-rose-400">{loadError}</div>;
  }
  if (mentees.length === 0) {
    return (
      <div className="space-y-6 pb-20 md:pb-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-purple-500/20"
        >
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span>Assigned Mentees & Deep Intelligence</span>
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Review preparation activity, study journal disclosures, and prescribe agreed follow-up tasks.
          </p>
        </motion.div>

        <div className="glass-panel rounded-3xl p-12 text-center border border-slate-200/90 dark:border-purple-500/15 flex flex-col items-center justify-center">
          <Users className="w-12 h-12 text-purple-400 mb-3 opacity-60" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white">No Aspirants Assigned Yet</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm">
            Aspirants appear here once a mentorship with you is active.
          </p>
        </div>
      </div>
    );
  }
  return (
    <div className="space-y-6 pb-20 md:pb-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-purple-500/20"
      >
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <span>Assigned Mentees & Deep Intelligence</span>
        </h1>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
          Review preparation activity, study journal disclosures, and prescribe agreed follow-up tasks.
        </p>
      </motion.div>

      {/* Main Grid: Student Roster vs Deep Profile */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Mentee Roster (1 col) */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
            Your Assigned Aspirants ({menteeCards.length})
          </h3>

          {menteeCards.map(st => {
            const isSelected = st.id === currentMentee.id;
            return (
              <div
                key={st.id}
                onClick={() => setSelectedStudentId(st.id)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-purple-50/90 dark:bg-purple-950/40 border-purple-600 dark:border-purple-500 text-slate-900 dark:text-white shadow-lg shadow-purple-600/15'
                    : 'bg-white/80 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-purple-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-start gap-3">
                  <img
                    src={st.avatar}
                    alt={st.name}
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-purple-500/30 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">{st.name}</h4>
                      <span
                        className={`text-[9px] px-2 py-0.5 rounded-full font-bold ${
                          st.status === 'Falling Behind'
                            ? 'bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300'
                            : 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300'
                        }`}
                      >
                        {st.status}
                      </span>
                    </div>

                    <p className="text-[10px] text-purple-700 dark:text-purple-300 mt-0.5 truncate font-semibold">
                      CSE {st.targetYear} · {st.optional}
                    </p>

                    <div className="flex items-center gap-2 text-[10px] text-slate-500 dark:text-slate-400 mt-2 font-medium">
                      <span className="flex items-center gap-1 text-amber-500 font-bold">
                        <Flame className="w-3 h-3 fill-amber-500/20" /> {st.streak}d streak
                      </span>
                      <span>·</span>
                      <span>{st.adherenceRate}% adherence</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Detailed Student Intelligence Deck (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Student Profile Header Card */}
          <div className="glass-panel rounded-3xl p-6 border border-slate-200/90 dark:border-purple-500/20">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200/80 dark:border-purple-500/15 mb-6">
              <div className="flex items-center gap-4">
                <img
                  src={currentMentee.avatar}
                  alt={currentMentee.name}
                  className="w-14 h-14 rounded-full object-cover ring-4 ring-purple-500/30 shadow-md"
                />
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">{currentMentee.name}</h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    UPSC CSE {currentMentee.targetYear} Aspirant · Optional: {currentMentee.optional}
                  </p>
                  <p className="text-[11px] text-purple-700 dark:text-purple-300 mt-0.5 font-semibold">
                    {currentMentee.optional}
                  </p>
                </div>
              </div>

              <div className="text-left sm:text-right">
                <span className="text-xs font-bold text-amber-500 flex items-center sm:justify-end gap-1">
                  <Flame className="w-4 h-4 fill-amber-500/20" />
                  <span>{currentMentee.streak} Day Active Streak</span>
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 block font-medium">
                  Logged: {currentMentee.hoursToday}
                </span>
              </div>
            </div>

            {/* Preparation Activity Snapshot */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold">Syllabus Completion</p>
                <p className="text-lg font-bold text-slate-900 dark:text-white mt-0.5 font-tabular">
                  {currentMentee.summary ? currentMentee.summary.syllabusPercent + '% Covered' : '—'}
                </p>
                <p className="text-[10px] text-emerald-700 dark:text-emerald-400 font-medium">Topics marked completed</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold">Tasks Logged Today</p>
                <p className="text-lg font-bold text-slate-900 dark:text-white mt-0.5 font-tabular">
                  {currentMentee.summary ? currentMentee.summary.todayTasks + ' Tasks' : '—'}
                </p>
                <p className="text-[10px] text-sky-700 dark:text-sky-400 font-medium">
                  {currentMentee.adherenceRate}% of this week's tasks completed
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold">Study This Week</p>
                <p className="text-lg font-bold text-purple-700 dark:text-purple-300 mt-0.5 font-tabular">
                  {currentMentee.summary ? (currentMentee.summary.weekMinutes / 60).toFixed(1) + ' hrs' : '—'}
                </p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Logged in focus sessions</p>
              </div>
            </div>

            {/* Journal Entries Permitted Under Mentorship Model */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  <span>Student Daily Journal Disclosures</span>
                </h3>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                  {currentMentee.allowJournalAccess ? 'Access Authorized by Student' : 'Journal Access Restricted'}
                </span>
              </div>

              {currentMentee.allowJournalAccess ? (
                <div className="space-y-3">
                  {journalEntries.length === 0 && (
                    <p className="text-xs text-slate-500 dark:text-slate-400">No shared journal entries yet.</p>
                  )}
                  {journalEntries.slice(0, 2).map(j => (
                    <div
                      key={j._id || j.id}
                      className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/40 border border-purple-200 dark:border-purple-500/15 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-purple-700 dark:text-purple-300">
                          {j.date} · Focus: {j.focusRating}/5 · Energy: {j.energyRating}/5
                        </span>
                      </div>
                      <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed italic">
                        "{j.studyReflection}"
                      </p>
                      {j.obstacles && j.obstacles.length > 0 && (
                        <div className="text-[11px] text-amber-700 dark:text-amber-300/90 font-medium">
                          <strong>Reported Obstacle:</strong> {j.obstacles.join(', ')}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 text-center text-xs text-slate-500 dark:text-slate-400 flex items-center justify-center gap-2">
                  <Lock className="w-4 h-4 text-slate-400" />
                  <span>Student has turned off mentor access to their journal.</span>
                </div>
              )}
            </div>

            {/* Mentor Feedback & Follow-up Commitment Prescription */}
            <form
              onSubmit={handleSaveMentorFeedback}
              className="pt-4 border-t border-slate-200/80 dark:border-purple-500/15 space-y-4"
            >
              <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                Prescribe Mentor Observation & Follow-Up Tasks
              </h3>

              <textarea
                rows={3}
                value={feedbackNote}
                onChange={e => setFeedbackNote(e.target.value)}
                placeholder="Add session diagnosis notes, speed calibration advice, or SC case recommendations..."
                className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl p-3 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-purple-500"
              />

              {/* Follow-up tasks list */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Agreed Student Commitments / Follow-Ups
                </label>
                <div className="space-y-2 mb-2">
                  {followUpList.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-xl bg-purple-50/80 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-500/15 flex items-center justify-between text-xs text-slate-800 dark:text-slate-200"
                    >
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400 shrink-0" />
                        <span>{item}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setFollowUpList(prev => prev.filter((_, i) => i !== idx))}
                        className="text-slate-400 hover:text-rose-600 text-[10px] font-bold"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2">
                  <input
                    id="follow-up-input"
                    type="text"
                    placeholder="Add actionable commitment (e.g. Write 1 GS3 15-marker on MSP under 11 mins)..."
                    value={newFollowUpTask}
                    onChange={e => {
                      setNewFollowUpTask(e.target.value);
                      if (followUpError) setFollowUpError('');
                    }}
                    onKeyDown={e => {
                      // Enter adds the task instead of submitting the whole form.
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddFollowUp();
                      }
                    }}
                    aria-invalid={followUpError ? true : undefined}
                    aria-describedby={followUpError ? 'follow-up-error' : undefined}
                    className="flex-1 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-purple-500"
                  />
                  <button
                    type="button"
                    onClick={handleAddFollowUp}
                    className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-purple-700 dark:text-purple-300 rounded-xl text-xs font-bold"
                  >
                    + Add
                  </button>
                </div>
                <FieldError id="follow-up-error" message={followUpError} />
              </div>

              <div className="flex items-center justify-between pt-2">
                {feedbackSaved && (
                  <span className="text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-1 font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Prescribed to student profile!
                  </span>
                )}
                {!feedbackSaved && <span />}

                <motion.button
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  disabled={sending}
                  className="disabled:opacity-60 px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-md shadow-purple-600/30 transition-all"
                >
                  {sending ? 'Sending…' : 'Save & Notify Student'}
                </motion.button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
