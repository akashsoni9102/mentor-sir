import React, { useState } from 'react';
import {
  Flame,
  CheckCircle2,
  Clock,
  BookOpen,
  ArrowRight,
  Calendar,
  AlertCircle,
  Plus,
  Play,
  Check
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DailyQuoteWidget } from '../components/DailyQuoteWidget';
import { WeeklyCalendarStrip } from '../components/WeeklyCalendarStrip';
import { motion, AnimatePresence } from 'motion/react';
import { triggerTaskCompletedConfetti, triggerMilestoneCelebrationConfetti } from '../utils/confetti';
export const StudentOverview = () => {
  const {
    user,
    selectedDate,
    tasks,
    toggleTaskStatus,
    setIsTimerOpen,
    setActiveTimerTask,
    setActiveTab,
    todayStats,
    sessions,
    syllabus,
    addTask
  } = useApp();
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskSubject, setNewTaskSubject] = useState('Indian Polity & Constitution');
  const [newTaskCategory, setNewTaskCategory] = useState('prelims_gs');
  const [newTaskPriority, _setNewTaskPriority] = useState('high');
  const [newTaskMinutes, setNewTaskMinutes] = useState(60);
  const [quickAddOpen, setQuickAddOpen] = useState(false);
  // Filter tasks for active selected date
  const todayTasks = tasks.filter(t => t.date === selectedDate);
  const completedTodayTasks = todayTasks.filter(t => t.status === 'completed');
  const incompleteTodayTasks = todayTasks.filter(t => t.status !== 'completed');
  const nextUpTask = incompleteTodayTasks[0];
  const upcomingConfirmedBooking = sessions
    .filter(b => b.status === 'CONFIRMED' && new Date(b.endAt) > new Date())
    .sort((a, b) => new Date(a.startAt) - new Date(b.startAt))[0];
  const needsRevisionTopic = syllabus.find(s => s.status === 'needs_revision');
  // Friendly contextual greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };
  const formattedDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric'
  });
  const handleQuickAddTask = e => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    addTask({
      title: newTaskTitle.trim(),
      subject: newTaskSubject,
      category: newTaskCategory,
      priority: newTaskPriority,
      status: 'todo',
      type: 'reading',
      date: selectedDate,
      estimatedMinutes: Number(newTaskMinutes) || 60,
      actualMinutesSpent: 0
    });
    setNewTaskTitle('');
    setQuickAddOpen(false);
  };
  const handleStartTimerForTask = task => {
    setActiveTimerTask(task);
    setIsTimerOpen(true);
  };
  const handleToggleTask = (e, taskId, currentlyDone) => {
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
  // Study hours progress percentage
  const dailyTargetHours = user.dailyTargetHours || 8;
  const loggedStudyHours = todayStats.studyMinutes / 60;
  const hoursPct = Math.min(100, Math.round((loggedStudyHours / dailyTargetHours) * 100));
  return (
    <div className="space-y-6 pb-20 md:pb-10 max-w-7xl mx-auto">
      {/* 1. Compact iOS Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pt-1"
      >
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-medium tracking-tight">
            <span>{formattedDate}</span>
            <span aria-hidden="true">Â·</span>
            <span>UPSC CSE {user.targetExamYear}</span>
            {user.optionalSubject && (
              <>
                <span aria-hidden="true">Â·</span>
                <span>{user.optionalSubject}</span>
              </>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-0.5">
            {getGreeting()}, {user.name.split(' ')[0]}
          </h1>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={() => setQuickAddOpen(!quickAddOpen)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold shadow-sm transition-all cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Study Task</span>
          </motion.button>
        </div>
      </motion.div>

      {/* 2. Prominent Contextual Hero Card ("Continue Studying / Start Studying / Plan Your Day") */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-3xl p-6 sm:p-7 bg-white/80 dark:bg-[#121933]/80 backdrop-blur-xl border border-slate-200/90 dark:border-purple-500/20 shadow-sm"
      >
        {/* Subtle background glow */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-purple-500/10 dark:bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-60 h-60 bg-indigo-500/5 dark:bg-indigo-600/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10">
          {todayTasks.length === 0 ? (
            /* Context A: Zero tasks scheduled for today */
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300">
                  Daily Blueprint
                </span>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">Plan Your Day</h2>
                <p className="text-xs text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
                  No syllabus topics scheduled for today yet. Establish your target hours and break your preparation
                  into high-retention Pomodoro sessions.
                </p>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setQuickAddOpen(true)}
                  className="px-4 py-2.5 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold flex items-center gap-2 shadow-sm transition-all cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Schedule First Task</span>
                </motion.button>
                <button
                  onClick={() => setActiveTab('planner')}
                  className="px-3.5 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold transition-all cursor-pointer"
                >
                  Open Study Planner
                </button>
              </div>
            </div>
          ) : incompleteTodayTasks.length === 0 ? (
            /* Context B: All today's tasks completed */
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Daily Milestones Achieved</span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">Outstanding Work Today!</h2>
                <p className="text-xs text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
                  You conquered all {todayTasks.length} planned items and logged {loggedStudyHours.toFixed(1)} hours of
                  focused study. Capture your takeaways in the daily journal before winding down.
                </p>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setActiveTab('journal')}
                  className="px-4 py-2.5 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold flex items-center gap-2 shadow-sm transition-all cursor-pointer"
                >
                  <span>Write Daily Journal</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
                <button
                  onClick={() => setActiveTab('planner')}
                  className="px-3.5 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold transition-all cursor-pointer"
                >
                  Plan Tomorrow
                </button>
              </div>
            </div>
          ) : (
            /* Context C: Incomplete tasks exist -> Primary Focus */
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-purple-700 dark:text-purple-300">
                  <span className="w-2 h-2 rounded-full bg-purple-600 animate-pulse" />
                  <span className="uppercase tracking-wider text-[11px] font-bold">
                    {loggedStudyHours > 0 ? 'Continue Studying' : 'Start Studying'}
                  </span>
                  <span className="text-slate-400">Â·</span>
                  <span className="text-slate-500 dark:text-slate-400 font-normal">Next Priority</span>
                </div>

                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white line-clamp-1">
                    {nextUpTask?.title}
                  </h2>
                  <div className="flex items-center gap-2 mt-1 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-medium text-slate-700 dark:text-slate-300">{nextUpTask?.subject}</span>
                    <span aria-hidden="true">Â·</span>
                    <span>{nextUpTask?.estimatedMinutes || 60}m focus block</span>
                    {nextUpTask?.timeBlock && (
                      <>
                        <span aria-hidden="true">Â·</span>
                        <span>{nextUpTask.timeBlock}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => nextUpTask && handleStartTimerForTask(nextUpTask)}
                  className="px-5 py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center gap-2 shadow-md shadow-purple-600/20 transition-all cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Start Focus Timer</span>
                </motion.button>
                <button
                  onClick={() => setActiveTab('planner')}
                  className="px-3.5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold transition-all cursor-pointer"
                >
                  View All ({incompleteTodayTasks.length})
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* 3. Concise Daily Statistics (3 Apple Widget Style Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        {/* Metric 1: Study Time */}
        <motion.div
          whileHover={{ y: -2 }}
          transition={{ duration: 0.18 }}
          className="rounded-2xl p-4 bg-white/80 dark:bg-slate-900/60 backdrop-blur-md border border-slate-200/90 dark:border-purple-500/15 shadow-xs"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Studied Today</span>
            <div className="w-7 h-7 rounded-lg bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 flex items-center justify-center">
              <Clock className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="mt-2.5 flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-slate-900 dark:text-white tabular-nums tracking-tight">
              {loggedStudyHours.toFixed(1)}h
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">/ {dailyTargetHours}h target</span>
          </div>
          {/* Progress bar */}
          <div className="mt-3 w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <motion.div
              className="bg-purple-600 h-full rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${hoursPct}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </div>
        </motion.div>

        {/* Metric 2: Tasks Completed */}
        <motion.div
          whileHover={{ y: -2 }}
          transition={{ duration: 0.18 }}
          className="rounded-2xl p-4 bg-white/80 dark:bg-slate-900/60 backdrop-blur-md border border-slate-200/90 dark:border-purple-500/15 shadow-xs"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Tasks Completed</span>
            <div className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <CheckCircle2 className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="mt-2.5 flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-slate-900 dark:text-white tabular-nums tracking-tight">
              {completedTodayTasks.length} / {todayTasks.length}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              ({incompleteTodayTasks.length} left)
            </span>
          </div>
          {/* Progress bar */}
          <div className="mt-3 w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <motion.div
              className="bg-emerald-500 h-full rounded-full"
              initial={{ width: 0 }}
              animate={{
                width: `${todayTasks.length > 0 ? (completedTodayTasks.length / todayTasks.length) * 100 : 0}%`
              }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </div>
        </motion.div>

        {/* Metric 3: Study Streak */}
        <motion.div
          whileHover={{ y: -2 }}
          transition={{ duration: 0.18 }}
          className="rounded-2xl p-4 bg-white/80 dark:bg-slate-900/60 backdrop-blur-md border border-slate-200/90 dark:border-purple-500/15 shadow-xs"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Current Streak</span>
            <div className="w-7 h-7 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-500 dark:text-amber-400 flex items-center justify-center">
              <Flame className="w-3.5 h-3.5 fill-current" />
            </div>
          </div>
          <div className="mt-2.5 flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-slate-900 dark:text-white tabular-nums tracking-tight">
              {user.currentStreak}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Days in a row</span>
          </div>
          {/* Subtext */}
          <div className="mt-3 text-[11px] text-slate-500 dark:text-slate-400 flex items-center justify-between">
            <span>Personal Best:</span>
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              {Math.max(user.currentStreak, user.bestStreak || 0)} Days
            </span>
          </div>
        </motion.div>
      </div>

      {/* 4. Date Scroller */}
      <WeeklyCalendarStrip />

      {/* 5. Main Content Grid (Two columns on Desktop, Single column on Mobile) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (2 Spans): Today's Schedule & Tasks */}
        <div className="lg:col-span-2 space-y-6">
          {/* Quick-Add Sheet Drawer */}
          <AnimatePresence>
            {quickAddOpen && (
              <motion.form
                initial={{ opacity: 0, height: 0, y: -8 }}
                animate={{ opacity: 1, height: 'auto', y: 0 }}
                exit={{ opacity: 0, height: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                onSubmit={handleQuickAddTask}
                className="p-5 rounded-3xl bg-white/95 dark:bg-slate-900/90 backdrop-blur-xl border border-purple-200 dark:border-purple-500/30 shadow-md space-y-3.5"
              >
                <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Plus className="w-3.5 h-3.5 text-purple-600" />
                    <span>Quick Schedule Task</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuickAddOpen(false)}
                    className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>

                <div className="space-y-3">
                  <input
                    type="text"
                    required
                    placeholder="Task title (e.g. Laxmikanth Ch 17: President & Ordinance Powers)..."
                    value={newTaskTitle}
                    onChange={e => setNewTaskTitle(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    autoFocus
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <select
                      value={newTaskSubject}
                      onChange={e => setNewTaskSubject(e.target.value)}
                      className="bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    >
                      <option value="Indian Polity & Constitution">Indian Polity & Constitution</option>
                      <option value="Modern Indian History">Modern Indian History</option>
                      <option value="Indian Economy & Macro">Indian Economy & Macro</option>
                      <option value="Geography & Environment">Geography & Environment</option>
                      <option value="Ethics GS4 & Case Studies">Ethics GS4 & Case Studies</option>
                      <option value="CSAT Aptitude & Comprehension">CSAT Aptitude & Comprehension</option>
                      <option value={user.optionalSubject || 'Optional Subject'}>
                        {user.optionalSubject || 'Optional Subject'}
                      </option>
                    </select>

                    <select
                      value={newTaskCategory}
                      onChange={e => setNewTaskCategory(e.target.value)}
                      className="bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    >
                      <option value="prelims_gs">Prelims GS 1</option>
                      <option value="csat">CSAT Paper 2</option>
                      <option value="mains_gs1">Mains GS 1</option>
                      <option value="mains_gs2">Mains GS 2</option>
                      <option value="mains_gs3">Mains GS 3</option>
                      <option value="mains_gs4">Mains GS 4</option>
                      <option value="optional_subject">Optional</option>
                    </select>

                    <div className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2">
                      <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <input
                        type="number"
                        min="15"
                        max="240"
                        step="15"
                        value={newTaskMinutes}
                        onChange={e => setNewTaskMinutes(Number(e.target.value))}
                        className="w-full bg-transparent border-0 text-xs text-slate-900 dark:text-white focus:outline-none font-semibold"
                      />
                      <span className="text-[11px] text-slate-400 shrink-0">min</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-1">
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold shadow-sm transition-all cursor-pointer"
                  >
                    Save to Schedule
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          {/* Today's Schedule Card (iOS Grouped Table View) */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span>Today's Schedule</span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  ({completedTodayTasks.length}/{todayTasks.length} Done)
                </span>
              </h2>

              <button
                onClick={() => setActiveTab('planner')}
                className="text-xs text-purple-700 dark:text-purple-300 hover:underline font-semibold cursor-pointer"
              >
                Open Full Planner â†’
              </button>
            </div>

            {todayTasks.length === 0 ? (
              <div className="rounded-3xl p-8 bg-white/70 dark:bg-slate-900/50 backdrop-blur-md border border-slate-200/90 dark:border-purple-500/15 text-center">
                <BookOpen className="w-8 h-8 text-slate-400 dark:text-slate-500 mx-auto mb-2" />
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">No tasks on this date</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
                  Add reading goals, answer evaluations, or mock tests to begin tracking your study momentum.
                </p>
                <button
                  onClick={() => setQuickAddOpen(true)}
                  className="mt-4 px-4 py-2 rounded-xl bg-purple-50 dark:bg-purple-950/40 hover:bg-purple-100 dark:hover:bg-purple-900/40 text-purple-700 dark:text-purple-300 text-xs font-semibold border border-purple-200 dark:border-purple-500/20 cursor-pointer"
                >
                  + Add First Task
                </button>
              </div>
            ) : (
              /* Grouped iOS List */
              <div className="rounded-3xl bg-white/80 dark:bg-slate-900/60 backdrop-blur-md border border-slate-200/90 dark:border-purple-500/15 overflow-hidden shadow-xs divide-y divide-slate-100 dark:divide-slate-800/80">
                {todayTasks.map(task => {
                  const isDone = task.status === 'completed';
                  return (
                    <motion.div
                      key={task.id}
                      layout
                      className={`p-4 flex items-center gap-3.5 transition-colors ${isDone ? 'bg-slate-50/60 dark:bg-slate-900/30' : 'hover:bg-purple-50/30 dark:hover:bg-slate-800/30'}`}
                    >
                      {/* iOS Style Circular Tap-to-Complete Checkbox */}
                      <button
                        onClick={e => handleToggleTask(e, task.id, isDone)}
                        aria-label={isDone ? 'Mark incomplete' : 'Mark completed'}
                        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-all cursor-pointer ${
                          isDone
                            ? 'bg-purple-600 text-white shadow-xs'
                            : 'border-2 border-slate-300 dark:border-slate-600 hover:border-purple-600 dark:hover:border-purple-400'
                        }`}
                      >
                        {isDone && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </button>

                      {/* Task Body */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400 mb-0.5">
                          <span className="font-semibold text-purple-700 dark:text-purple-300 truncate">
                            {task.subject}
                          </span>
                          <span aria-hidden="true">Â·</span>
                          <span>{task.estimatedMinutes}m</span>
                          {task.timeBlock && (
                            <>
                              <span aria-hidden="true">Â·</span>
                              <span>{task.timeBlock}</span>
                            </>
                          )}
                          {task.priority === 'high' && (
                            <>
                              <span aria-hidden="true">Â·</span>
                              <span className="text-rose-600 dark:text-rose-400 font-semibold">High Priority</span>
                            </>
                          )}
                        </div>

                        <p
                          className={`text-xs sm:text-sm font-semibold truncate ${
                            isDone
                              ? 'line-through text-slate-400 dark:text-slate-500'
                              : 'text-slate-900 dark:text-slate-100'
                          }`}
                        >
                          {task.title}
                        </p>
                      </div>

                      {/* Right Action: Launch Timer */}
                      <div className="shrink-0 flex items-center gap-1.5">
                        <button
                          onClick={() => handleStartTimerForTask(task)}
                          className="p-2 rounded-xl bg-purple-50 hover:bg-purple-100 dark:bg-purple-950/40 dark:hover:bg-purple-900/50 text-purple-700 dark:text-purple-300 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                          title="Start focus timer for this task"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span className="hidden sm:inline text-[11px]">Timer</span>
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right Column (1 Span): Category Progress & Mentor Updates */}
        <div className="space-y-6">
          {/* Syllabus Progress Card */}
          <div className="rounded-3xl p-5 bg-white/80 dark:bg-slate-900/60 backdrop-blur-md border border-slate-200/90 dark:border-purple-500/15 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                <span>Syllabus Coverage</span>
              </span>
              <button
                onClick={() => setActiveTab('syllabus')}
                className="text-[11px] text-purple-700 dark:text-purple-300 hover:underline font-semibold cursor-pointer"
              >
                View All â†’
              </button>
            </div>

            <div className="space-y-2.5">
              {[
                { label: 'Prelims GS Paper I', cat: 'prelims_gs', color: '#8257F5' },
                { label: 'CSAT Paper II', cat: 'csat', color: '#0284C7' },
                { label: 'Mains GS 1 (Heritage & Geo)', cat: 'mains_gs1', color: '#E11D48' },
                { label: 'Mains GS 2 (Polity & Governance)', cat: 'mains_gs2', color: '#2563EB' },
                { label: 'Mains GS 3 (Economy & Environment)', cat: 'mains_gs3', color: '#059669' },
                { label: 'Mains GS 4 (Ethics & Integrity)', cat: 'mains_gs4', color: '#D97706' },
                { label: user.optionalSubject || 'Optional Subject', cat: 'optional_subject', color: '#9333EA' }
              ].map(item => {
                const catTopics = syllabus.filter(t => t.category === item.cat);
                const doneCount = catTopics.filter(t => t.status === 'completed').length;
                const pct = catTopics.length > 0 ? Math.round((doneCount / catTopics.length) * 100) : 0;
                return (
                  <div key={item.cat} className="space-y-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-slate-600 dark:text-slate-300 font-medium truncate max-w-[160px]">
                        {item.label}
                      </span>
                      <span className="font-semibold text-slate-900 dark:text-white tabular-nums">{pct}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: item.color }}
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.8 }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Relevant Mentorship Card */}
          <div className="rounded-3xl p-5 bg-white/80 dark:bg-slate-900/60 backdrop-blur-md border border-slate-200/90 dark:border-purple-500/15 shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                <span>Next Mentorship</span>
              </span>
              <button
                onClick={() => setActiveTab('mentorship')}
                className="text-[11px] text-purple-700 dark:text-purple-300 hover:underline font-semibold cursor-pointer"
              >
                Find Mentors â†’
              </button>
            </div>

            {upcomingConfirmedBooking ? (
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80 space-y-2">
                <div className="flex items-center gap-2.5">
                  <img
                    src={upcomingConfirmedBooking.mentor?.avatar || `https://ui-avatars.com/api/?background=4C3FBF&color=fff&name=${encodeURIComponent(upcomingConfirmedBooking.mentor?.name || "Mentor")}`}
                    alt={upcomingConfirmedBooking.mentor?.name || "Mentor"}
                    className="w-9 h-9 rounded-full object-cover ring-2 ring-purple-500/20"
                  />
                  <div className="min-w-0 flex-1">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                      {upcomingConfirmedBooking.mentor?.name || "Mentor"}
                    </h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {upcomingConfirmedBooking.sessionDate} Â· {upcomingConfirmedBooking.startTime} - {upcomingConfirmedBooking.endTime} IST
                    </p>
                  </div>
                </div>
                <p className="text-xs text-purple-700 dark:text-purple-300 font-semibold line-clamp-1">
                  {upcomingConfirmedBooking.topic}
                </p>
                <div className="pt-1 flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">Confirmed</span>
                  <button
                    onClick={() => setActiveTab('mentorship')}
                    className="text-purple-700 dark:text-purple-300 hover:underline font-semibold cursor-pointer"
                  >
                    Join / manage
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-4 px-2 space-y-2">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  No 1-on-1 sessions scheduled. Connect with an assigned ranker mentor to review answer writing.
                </p>
                <button
                  onClick={() => setActiveTab('mentorship')}
                  className="px-3.5 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 hover:bg-purple-100 text-xs font-semibold border border-purple-200 dark:border-purple-500/20 cursor-pointer"
                >
                  Book Session
                </button>
              </div>
            )}
          </div>

          {/* Attention alert if syllabus topic needs revision */}
          {needsRevisionTopic && (
            <div className="rounded-3xl p-4 bg-amber-50/80 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-500/20 space-y-2">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-amber-900 dark:text-amber-200">
                    Needs Revision: {needsRevisionTopic.title}
                  </h4>
                  <p className="text-[11px] text-amber-800/90 dark:text-slate-300 mt-0.5">
                    {needsRevisionTopic.subject} hasn't been revised recently.
                  </p>
                  <button
                    onClick={() => setActiveTab('syllabus')}
                    className="text-[11px] font-semibold text-amber-700 dark:text-amber-300 hover:underline mt-1.5 block cursor-pointer"
                  >
                    Review Notes â†’
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 6. Daily Aspirant Wisdom (Motivational Quote) */}
      <DailyQuoteWidget />
    </div>
  );
};

