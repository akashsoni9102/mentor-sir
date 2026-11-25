import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import React, { useState, useEffect, useRef } from 'react';
import { X, Play, Pause, RotateCcw, CheckCircle2, Clock } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
export const FocusTimer = () => {
  const { isTimerOpen, setIsTimerOpen, activeTimerTask, tasks, recordStudySession, addNotification, addToast, theme } =
    useApp();
  const [mode, setMode] = useState('focus');
  const [secondsRemaining, setSecondsRemaining] = useState(25 * 60);
  const [totalSeconds, setTotalSeconds] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState('');
  const timerRef = useRef(null);
  useEffect(() => {
    if (activeTimerTask) {
      setSelectedTaskId(activeTimerTask.id);
    }
  }, [activeTimerTask]);
  const handleModeChange = newMode => {
    setMode(newMode);
    setIsRunning(false);
    let sec = 25 * 60;
    if (newMode === 'short_break') sec = 5 * 60;
    if (newMode === 'long_break') sec = 15 * 60;
    setTotalSeconds(sec);
    setSecondsRemaining(sec);
  };
  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setSecondsRemaining(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            handleCompleteSession(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning, totalSeconds, selectedTaskId]);
  // `finishedNaturally`: the countdown reached 00:00. The interval callback holds an
  // old copy of `secondsRemaining` (still the full length), which made every
  // completed session log as "1 min" — so a natural finish uses the full length.
  const handleCompleteSession = (finishedNaturally = false) => {
    setIsRunning(false);
    const elapsedSeconds = finishedNaturally ? totalSeconds : totalSeconds - secondsRemaining;
    const durationMinutes = Math.max(1, Math.round(elapsedSeconds / 60));
    const minutesLabel = `${durationMinutes} ${durationMinutes === 1 ? 'min' : 'mins'}`;
    const targetTask = tasks.find(t => t.id === selectedTaskId) || activeTimerTask;
    recordStudySession({
      taskId: targetTask?.id,
      taskTitle: targetTask?.title || 'General Focus Session',
      subject: targetTask?.subject || 'UPSC General Studies',
      startedAt: new Date(Date.now() - durationMinutes * 60 * 1000).toISOString(),
      endedAt: new Date().toISOString(),
      durationMinutes,
      type: 'pomodoro',
      notes: `Completed ${mode} session.`
    });
    try {
      if (mode === 'focus') {
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.6 }
        });
      }
    } catch {
      // safe fallback
    }
    if (mode === 'focus') {
      addNotification({
        title: 'Focus Session Completed!',
        message: `Great job! Logged ${minutesLabel} towards ${targetTask?.subject || 'study goals'}.`,
        timestamp: 'Just now',
        read: false,
        type: 'task_reminder'
      });
      addToast({
        title: 'Focus Session Completed!',
        message: `Logged ${minutesLabel} towards ${targetTask?.subject || 'study goals'}.`,
        type: 'task_reminder',
        duration: 6000,
        action: {
          label: 'View Analytics',
          tab: 'analytics'
        }
      });
    } else {
      // A finished break is not "a focus session"; don't congratulate or confetti it.
      addToast({
        title: 'Break finished',
        message: 'Ready for the next focus session?',
        type: 'info',
        duration: 5000
      });
    }
  };
  const handleReset = () => {
    setIsRunning(false);
    setSecondsRemaining(totalSeconds);
  };
  const handleClose = () => {
    setIsRunning(false);
    setIsTimerOpen(false);
  };
  if (!isTimerOpen) return null;
  const minutes = Math.floor(secondsRemaining / 60);
  const seconds = secondsRemaining % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 16 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel w-full max-w-md rounded-3xl p-6 sm:p-8 relative shadow-2xl border border-slate-200/90 dark:border-purple-500/20 overflow-hidden bg-white/95 dark:bg-[#0E1630]/95"
        >
          {/* Ambient glow decorative circles */}
          <div className="absolute -top-20 -left-20 w-48 h-48 bg-purple-500/20 dark:bg-purple-600/30 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -right-20 w-48 h-48 bg-sky-400/20 dark:bg-sky-500/20 rounded-full blur-3xl pointer-events-none" />

          {/* Header */}
          <div className="flex items-center justify-between mb-6 relative z-10">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-purple-500/15 dark:bg-purple-500/20 flex items-center justify-center text-purple-700 dark:text-purple-300">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">Study Focus Timer</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Pomodoro Deep Accountability</p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="p-1.5 rounded-xl text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Mode Selector */}
          <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-900/60 rounded-xl mb-6 relative z-10 border border-slate-200 dark:border-slate-800">
            {['focus', 'short_break', 'long_break'].map(m => {
              const label =
                m === 'focus' ? 'Focus (25m)' : m === 'short_break' ? 'Short Break (5m)' : 'Long Break (15m)';
              const isActive = mode === m;
              return (
                <button
                  key={m}
                  onClick={() => handleModeChange(m)}
                  className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-sm font-bold'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Select Task Association */}
          <div className="mb-6 relative z-10">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              Link Focus Session to Task
            </label>
            <select
              value={selectedTaskId}
              onChange={e => setSelectedTaskId(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-purple-500/20 text-slate-900 dark:text-slate-200 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-purple-500 transition-colors"
            >
              <option value="">General UPSC Session (No specific task)</option>
              {tasks
                .filter(t => t.status !== 'completed')
                .map(t => (
                  <option key={t.id} value={t.id}>
                    {t.subject}: {t.title}
                  </option>
                ))}
            </select>
          </div>

          {/* Giant Timer Display with Motion Graphics */}
          <div className="relative flex flex-col items-center justify-center my-6 z-10">
            <motion.div
              animate={{
                scale: isRunning ? [1, 1.02, 1] : 1
              }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-52 h-52 flex items-center justify-center"
            >
              {/* Circular Progress Ring */}
              <div className="w-full h-full relative">
                <CircularProgressbar
                  value={(secondsRemaining / totalSeconds) * 100}
                  strokeWidth={4}
                  styles={buildStyles({
                    pathColor: theme === 'dark' ? '#8257F5' : '#7C3AED',
                    trailColor: theme === 'dark' ? 'rgba(199,184,255,0.12)' : 'rgba(124,58,237,0.12)',
                    strokeLinecap: 'round',
                    pathTransitionDuration: 0.3,
                  })}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-5xl font-black tracking-tight text-slate-900 dark:text-white font-tabular">
                    {formattedTime}
                  </span>
                  <span className="text-[11px] font-bold text-purple-700 dark:text-purple-300 mt-1 uppercase tracking-wider">
                    {isRunning ? 'Focus In Progress' : 'Paused / Ready'}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 relative z-10">
            <button
              onClick={handleReset}
              className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800/60 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
              title="Reset"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsRunning(!isRunning)}
              className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-[#8257F5] to-[#5B35D5] hover:from-[#7343ea] hover:to-[#4f2cc2] text-white font-bold flex items-center gap-2 shadow-lg shadow-purple-600/30 transition-all"
            >
              {isRunning ? (
                <>
                  <Pause className="w-5 h-5" /> Pause
                </>
              ) : (
                <>
                  <Play className="w-5 h-5 fill-current" /> Start Focus
                </>
              )}
            </motion.button>
            <button
              onClick={() => handleCompleteSession(false)}
              aria-label="Mark session as completed"
              className="p-3 rounded-2xl bg-emerald-100 dark:bg-emerald-500/20 hover:bg-emerald-200 dark:hover:bg-emerald-500/30 text-emerald-800 dark:text-emerald-300 transition-colors"
              title="Mark as Completed"
            >
              <CheckCircle2 className="w-5 h-5" />
            </button>
          </div>

          {/* Micro quote */}
          <p className="text-center text-[11px] text-slate-500 dark:text-slate-400 mt-6 relative z-10 italic">
            "Consistency is the currency of UPSC Civil Services."
          </p>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
