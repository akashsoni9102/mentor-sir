import React, { useState, useEffect } from 'react';
import {
  Save,
  Calendar,
  Lock,
  Unlock,
  Sparkles,
  Zap,
  Target,
  AlertTriangle,
  Lightbulb,
  Check,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Play
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { motion } from 'motion/react';
import { triggerTaskCompletedConfetti, triggerMilestoneCelebrationConfetti } from '../utils/confetti';
export const JournalView = () => {
  const {
    selectedDate,
    setSelectedDate,
    getJournalForDate,
    saveJournal,
    user,
    tasks,
    toggleTaskStatus,
    setIsTimerOpen,
    setActiveTimerTask
  } = useApp();
  const todayTasks = tasks.filter(t => t.date === selectedDate);
  const currentJournal = getJournalForDate(selectedDate);
  const [reflection, setReflection] = useState('');
  const [accomplishments, setAccomplishments] = useState('');
  const [obstacles, setObstacles] = useState('');
  const [missedReasons, setMissedReasons] = useState('');
  const [energyRating, setEnergyRating] = useState(4);
  const [focusRating, setFocusRating] = useState(4);
  const [lessonsLearned, setLessonsLearned] = useState('');
  const [tomorrowPriorities, setTomorrowPriorities] = useState('');
  const [isPrivateFromMentor, setIsPrivateFromMentor] = useState(false);
  const [saveStatus, setSaveStatus] = useState('saved');
  // Load entry when selectedDate changes
  useEffect(() => {
    if (currentJournal) {
      setReflection(currentJournal.studyReflection || '');
      setAccomplishments(currentJournal.accomplishments ? currentJournal.accomplishments.join('\n') : '');
      setObstacles(currentJournal.obstacles ? currentJournal.obstacles.join('\n') : '');
      setMissedReasons(currentJournal.missedTargetsReason || '');
      setEnergyRating(currentJournal.energyRating || 4);
      setFocusRating(currentJournal.focusRating || 4);
      setLessonsLearned(currentJournal.lessonsLearned || '');
      setTomorrowPriorities(currentJournal.tomorrowPriorities ? currentJournal.tomorrowPriorities.join('\n') : '');
      setIsPrivateFromMentor(currentJournal.isPrivateFromMentor || false);
    } else {
      setReflection('');
      setAccomplishments('');
      setObstacles('');
      setMissedReasons('');
      setEnergyRating(4);
      setFocusRating(4);
      setLessonsLearned('');
      setTomorrowPriorities('');
      setIsPrivateFromMentor(false);
    }
    setSaveStatus('idle');
  }, [selectedDate, currentJournal]);
  const handleToggleGoal = (e, taskId, currentlyDone) => {
    if (!currentlyDone) {
      const remainingOthers = todayTasks.filter(t => t.status !== 'completed' && t.id !== taskId);
      if (remainingOthers.length === 0 && todayTasks.length > 0) {
        triggerMilestoneCelebrationConfetti();
      } else {
        triggerTaskCompletedConfetti(e);
      }
    }
    toggleTaskStatus(taskId);
  };
  const handleManualSave = async () => {
    setSaveStatus('saving');
    try {
      await saveJournal({
        date: selectedDate,
        studyReflection: reflection,
        accomplishments: accomplishments.split('\n').filter(s => s.trim().length > 0),
        obstacles: obstacles.split('\n').filter(s => s.trim().length > 0),
        missedTargetsReason: missedReasons.trim() || undefined,
        energyRating,
        focusRating,
        lessonsLearned,
        tomorrowPriorities: tomorrowPriorities.split('\n').filter(s => s.trim().length > 0),
        isPrivateFromMentor
      });
      setSaveStatus('saved');
      triggerMilestoneCelebrationConfetti();
    } catch (err) {
      setSaveStatus('error');
      console.error('Journal save failed:', err);
    }
  };
  return (
    <div className="space-y-6 pb-20 md:pb-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-purple-500/20 flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 font-bold px-2 py-0.5 rounded-full border border-purple-200 dark:border-purple-500/30">
              Honest Self-Accountability
            </span>
            {saveStatus === 'saved' && (
              <span className="text-[11px] text-emerald-600 dark:text-emerald-400 flex items-center gap-1 font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" /> Saved
              </span>
            )}
            {saveStatus === 'saving' && (
              <span className="text-[11px] text-purple-600 dark:text-purple-400 flex items-center gap-1 animate-pulse font-semibold">
                <Clock className="w-3.5 h-3.5" /> Saving...
              </span>
            )}
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span>Daily Aspirant Journal & Reflection</span>
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 max-w-xl">
            Reflect honestly on mental resistance, obstacles, deep focus hours, and tomorrow's trajectory.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-900/60 p-1.5 rounded-xl border border-slate-200 dark:border-slate-800">
            <Calendar className="w-4 h-4 text-purple-600 dark:text-purple-400 ml-1.5" />
            <input
              type="date"
              value={selectedDate}
              onChange={e => setSelectedDate(e.target.value)}
              className="bg-transparent border-0 text-xs text-slate-900 dark:text-white focus:outline-none pr-2 font-medium"
            />
          </div>

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleManualSave}
            className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-purple-600/30 transition-all"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Reflection</span>
          </motion.button>
        </div>
      </motion.div>

      {/* Mentor Disclosure Banner & Privacy Switch */}
      <div className="p-4 rounded-2xl bg-purple-50/80 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="w-5 h-5 text-purple-600 dark:text-purple-400 shrink-0" />
          <div>
            <p className="text-xs font-bold text-slate-900 dark:text-slate-200">
              Mentor Accountability Visibility Notice
            </p>
            <p className="text-[11px] text-slate-600 dark:text-slate-400">
              Assigned mentors ({user.assignedMentorName || 'Senior Mentor'}) can review journal entries to diagnose
              preparation plateaus unless marked private.
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsPrivateFromMentor(!isPrivateFromMentor)}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all self-start sm:self-auto ${
            isPrivateFromMentor
              ? 'bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300 border border-rose-300 dark:border-rose-500/30'
              : 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-500/30'
          }`}
        >
          {isPrivateFromMentor ? (
            <>
              <Lock className="w-3.5 h-3.5" />
              <span>Private Entry (Hidden from Mentor)</span>
            </>
          ) : (
            <>
              <Unlock className="w-3.5 h-3.5" />
              <span>Shared with Assigned Mentor</span>
            </>
          )}
        </button>
      </div>

      {/* Ratings Row: Energy & Focus */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="glass-panel rounded-2xl p-4 border border-slate-200/90 dark:border-purple-500/15">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-500 fill-amber-500/20" />
              <span>Energy & Vitality Rating</span>
            </span>
            <span className="text-xs font-bold text-amber-600 dark:text-amber-400">{energyRating} / 5</span>
          </div>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map(val => (
              <button
                key={val}
                onClick={() => setEnergyRating(val)}
                className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  energyRating === val
                    ? 'bg-amber-500 text-white shadow-md shadow-amber-500/25'
                    : 'bg-slate-100 dark:bg-slate-900/60 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                {val}
              </button>
            ))}
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-4 border border-slate-200/90 dark:border-purple-500/15">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Target className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              <span>Deep Focus Rating</span>
            </span>
            <span className="text-xs font-bold text-purple-700 dark:text-purple-400">{focusRating} / 5</span>
          </div>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map(val => (
              <button
                key={val}
                onClick={() => setFocusRating(val)}
                className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  focusRating === val
                    ? 'bg-purple-600 text-white shadow-md shadow-purple-600/25'
                    : 'bg-slate-100 dark:bg-slate-900/60 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                {val}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Daily Goal & Study Session Completion Module */}
      <div className="glass-panel rounded-2xl p-5 border border-purple-200 dark:border-purple-500/20 bg-gradient-to-r from-purple-50/70 via-indigo-50/40 to-white/80 dark:from-purple-950/30 dark:via-indigo-950/20 dark:to-slate-900/40">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-purple-600 text-white shadow-sm">
              <Target className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span>Today's Study Goals & Session Milestones</span>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 font-tabular border border-purple-200 dark:border-purple-500/30">
                  {todayTasks.filter(t => t.status === 'completed').length} of {todayTasks.length} Completed
                </span>
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Click the checkbox to complete a study goal and trigger celebratory confetti.
              </p>
            </div>
          </div>

          {todayTasks.filter(t => t.status === 'completed').length === todayTasks.length && todayTasks.length > 0 && (
            <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 px-2.5 py-1 rounded-xl border border-emerald-200 dark:border-emerald-500/30 flex items-center gap-1 self-start sm:self-auto">
              <Sparkles className="w-3.5 h-3.5" /> All Goals Achieved!
            </span>
          )}
        </div>

        {todayTasks.length === 0 ? (
          <div className="p-4 rounded-xl bg-slate-50/80 dark:bg-slate-900/40 border border-dashed border-slate-200 dark:border-slate-800 text-center">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              No study goals logged for {selectedDate}. Schedule goals in the Planner to track retention.
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {todayTasks.map(task => {
              const isDone = task.status === 'completed';
              return (
                <div
                  key={task.id}
                  className={`p-3 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                    isDone
                      ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/40'
                      : 'bg-white/90 dark:bg-slate-900/60 border-slate-200/90 dark:border-purple-500/15 hover:border-purple-300 shadow-sm'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <button
                      onClick={e => handleToggleGoal(e, task.id, isDone)}
                      className={`w-5 h-5 rounded-lg flex items-center justify-center shrink-0 transition-transform ${
                        isDone
                          ? 'bg-emerald-500 text-white shadow-sm shadow-emerald-500/30'
                          : 'border-2 border-slate-400 dark:border-slate-600 hover:border-purple-500 hover:scale-105 active:scale-95'
                      }`}
                      aria-label={isDone ? 'Mark as incomplete' : 'Mark goal completed'}
                      title={isDone ? 'Goal completed' : 'Mark completed (triggers confetti)'}
                    >
                      {isDone && <Check className="w-3.5 h-3.5" />}
                    </button>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-bold text-purple-700 dark:text-purple-300 uppercase tracking-wider">
                          {task.subject}
                        </span>
                        {task.timeBlock && (
                          <span className="text-[9px] text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded font-medium">
                            {task.timeBlock}
                          </span>
                        )}
                        <span className="text-[9px] px-1.5 py-0.5 rounded font-semibold bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300">
                          {task.estimatedMinutes}m
                        </span>
                      </div>
                      <p
                        className={`text-xs font-semibold truncate mt-0.5 ${isDone ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-900 dark:text-white'}`}
                      >
                        {task.title}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {!isDone && (
                      <button
                        onClick={() => {
                          setActiveTimerTask(task);
                          setIsTimerOpen(true);
                        }}
                        className="p-1.5 rounded-lg text-purple-700 dark:text-purple-300 hover:bg-purple-100 dark:hover:bg-purple-900/40 transition-colors"
                        title="Start focus timer session"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Main Journal Form */}
      <div className="space-y-4">
        {/* Study Reflection */}
        <div className="glass-panel rounded-2xl p-5 border border-slate-200/90 dark:border-purple-500/15">
          <label className="block text-xs font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400" />
            <span>Today's Study Reflection & State of Mind</span>
          </label>
          <textarea
            rows={4}
            value={reflection}
            onChange={e => setReflection(e.target.value)}
            placeholder="How did study go today? Were you engaged with the concepts or merely reading passively? Describe retention and focus quality..."
            className="w-full bg-slate-50/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl p-3 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 focus:bg-white dark:focus:bg-slate-900 leading-relaxed"
          />
        </div>

        {/* Accomplishments & Obstacles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="glass-panel rounded-2xl p-5 border border-slate-200/90 dark:border-purple-500/15">
            <label className="block text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-2 flex items-center gap-1.5">
              <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Concrete Accomplishments (One per line)</span>
            </label>
            <textarea
              rows={4}
              value={accomplishments}
              onChange={e => setAccomplishments(e.target.value)}
              placeholder="e.g.&#10;Finished 2 chapters of Laxmikanth&#10;Solved 25 CSAT questions without negative marks&#10;Wrote 1 Mains GS2 15-marker"
              className="w-full bg-slate-50/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl p-3 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 focus:bg-white dark:focus:bg-slate-900 leading-relaxed font-mono text-[11px]"
            />
          </div>

          <div className="glass-panel rounded-2xl p-5 border border-slate-200/90 dark:border-purple-500/15">
            <label className="block text-xs font-bold text-rose-700 dark:text-rose-400 mb-2 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
              <span>Obstacles & Distractions Encountered</span>
            </label>
            <textarea
              rows={4}
              value={obstacles}
              onChange={e => setObstacles(e.target.value)}
              placeholder="e.g.&#10;Procrastinated on Telegram answer groups for 45 mins&#10;Brain fog during afternoon CSAT session&#10;Struggled with WTO subsidy classification"
              className="w-full bg-slate-50/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl p-3 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 focus:bg-white dark:focus:bg-slate-900 leading-relaxed font-mono text-[11px]"
            />
          </div>
        </div>

        {/* Missed targets reason & Lessons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="glass-panel rounded-2xl p-5 border border-slate-200/90 dark:border-purple-500/15">
            <label className="block text-xs font-bold text-amber-700 dark:text-amber-400 mb-2 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span>Root Cause of Any Missed Targets</span>
            </label>
            <textarea
              rows={3}
              value={missedReasons}
              onChange={e => setMissedReasons(e.target.value)}
              placeholder="Be radically honest: Poor estimation? Over-ambitious plan? Energy crash? Social interruption?"
              className="w-full bg-slate-50/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl p-3 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 focus:bg-white dark:focus:bg-slate-900 leading-relaxed"
            />
          </div>

          <div className="glass-panel rounded-2xl p-5 border border-slate-200/90 dark:border-purple-500/15">
            <label className="block text-xs font-bold text-sky-700 dark:text-sky-400 mb-2 flex items-center gap-1.5">
              <Lightbulb className="w-4 h-4 text-sky-600 dark:text-sky-400" />
              <span>Key Lessons & Strategy Adjustments</span>
            </label>
            <textarea
              rows={3}
              value={lessonsLearned}
              onChange={e => setLessonsLearned(e.target.value)}
              placeholder="What will you do differently tomorrow to safeguard your study target?"
              className="w-full bg-slate-50/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl p-3 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 focus:bg-white dark:focus:bg-slate-900 leading-relaxed"
            />
          </div>
        </div>

        {/* Priorities for tomorrow */}
        <div className="glass-panel rounded-2xl p-5 border border-slate-200/90 dark:border-purple-500/15">
          <label className="block text-xs font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-1.5">
            <Target className="w-4 h-4 text-purple-600 dark:text-purple-400" />
            <span>Tomorrow's 3 Non-Negotiable Priorities</span>
          </label>
          <textarea
            rows={3}
            value={tomorrowPriorities}
            onChange={e => setTomorrowPriorities(e.target.value)}
            placeholder="1. Finish Spectrum Chapter 18 by 11:30 AM&#10;2. Write 2 GS3 Environment 10-markers&#10;3. Complete 45 mins CSAT Number System"
            className="w-full bg-slate-50/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl p-3 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 focus:bg-white dark:focus:bg-slate-900 leading-relaxed font-mono text-[11px]"
          />
        </div>
      </div>
    </div>
  );
};
