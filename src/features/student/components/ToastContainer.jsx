import React, { useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle, X, Clock, ArrowRight, ExternalLink, Video, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
export const ToastContainer = ({ toasts, onDismiss, onActionClick }) => {
  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="fixed bottom-4 sm:bottom-6 right-3 sm:right-6 z-50 flex flex-col gap-2.5 max-w-sm sm:max-w-md w-full pointer-events-none px-2 sm:px-0"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map(toast => (
          <ToastCard
            key={toast.id}
            toast={toast}
            onDismiss={() => onDismiss(toast.id)}
            onActionClick={() => onActionClick && onActionClick(toast)}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};
const ToastCard = ({ toast, onDismiss, onActionClick }) => {
  const { setActiveTab } = useApp();
  const [progress, setProgress] = useState(100);
  const [isPaused, setIsPaused] = useState(false);
  const duration = toast.duration || 6500;
  const onDismissRef = React.useRef(onDismiss);
  useEffect(() => {
    onDismissRef.current = onDismiss;
  }, [onDismiss]);
  // Auto-dismiss after duration when not paused
  useEffect(() => {
    if (isPaused) return;
    const timeout = setTimeout(() => {
      onDismissRef.current();
    }, duration);
    return () => clearTimeout(timeout);
  }, [duration, isPaused]);
  // Smooth progress bar countdown
  useEffect(() => {
    if (isPaused) return;
    const intervalTime = 50;
    const step = (intervalTime / duration) * 100;
    const timer = setInterval(() => {
      setProgress(prev => Math.max(0, prev - step));
    }, intervalTime);
    return () => clearInterval(timer);
  }, [duration, isPaused]);
  const handleAction = () => {
    if (toast.action?.onClick) {
      toast.action.onClick();
    } else if (toast.action?.tab) {
      setActiveTab(toast.action.tab);
    }
    onDismiss();
  };
  // Determine accent styling based on type
  const isSessionAlert = toast.type === 'session_starting';
  const isAIReply = toast.type === 'ai_reply';
  const isTaskReminder = toast.type === 'task_reminder';
  const isStreak = toast.type === 'streak';
  const isError = toast.type === 'error';
  const isSuccess = toast.type === 'success';
  const badgeColor = isError
    ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30'
    : isSuccess
      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
      : isSessionAlert
        ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30'
        : isAIReply
          ? 'bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30'
          : isTaskReminder
            ? 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30'
            : isStreak
              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
              : 'bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30';
  const progressBg = isError
    ? 'bg-gradient-to-r from-rose-500 to-red-600'
    : isSuccess
      ? 'bg-gradient-to-r from-emerald-500 to-teal-500'
      : isSessionAlert
        ? 'bg-gradient-to-r from-amber-500 to-orange-500'
        : isAIReply
          ? 'bg-gradient-to-r from-purple-500 via-indigo-500 to-violet-500'
          : isTaskReminder
            ? 'bg-gradient-to-r from-sky-500 to-blue-500'
            : isStreak
              ? 'bg-gradient-to-r from-emerald-500 to-teal-500'
              : 'bg-gradient-to-r from-purple-500 to-indigo-500';
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30, scale: 0.95, filter: 'blur(4px)' }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, x: 60, scale: 0.9, filter: 'blur(4px)', transition: { duration: 0.22 } }}
      transition={{ type: 'spring', damping: 24, stiffness: 260 }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="pointer-events-auto relative w-full overflow-hidden rounded-2xl glass-panel border border-slate-200/90 dark:border-purple-500/25 bg-white/95 dark:bg-[#0E1430]/95 shadow-2xl backdrop-blur-2xl"
      role="alert"
    >
      {/* Top accent glow line */}
      <div className={`h-1 w-full ${progressBg} opacity-80`} />

      <div className="p-3.5 sm:p-4">
        <div className="flex items-start gap-3">
          {/* Avatar or Icon Badge */}
          {toast.metadata?.mentorAvatar ? (
            <div className="relative shrink-0 mt-0.5">
              <img
                src={toast.metadata.mentorAvatar}
                alt={toast.metadata.mentorName || 'Mentor'}
                className="w-10 h-10 rounded-full object-cover ring-2 ring-purple-500/40 shadow-sm"
              />
              <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white dark:border-[#0E1430] flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
              </span>
            </div>
          ) : (
            <div
              className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 border shadow-sm ${
                isError
                  ? 'bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 border-rose-300 dark:border-rose-500/30'
                  : isSuccess
                    ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border-emerald-300 dark:border-emerald-500/30'
                    : isSessionAlert
                      ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border-amber-300 dark:border-amber-500/30'
                      : isTaskReminder
                        ? 'bg-sky-100 dark:bg-sky-950/60 text-sky-600 dark:text-sky-300 border-sky-300 dark:border-sky-500/30'
                        : 'bg-slate-100 dark:bg-slate-800 text-purple-600 dark:text-purple-400 border-slate-200 dark:border-slate-700'
              }`}
            >
              {isError && <AlertCircle className="w-5 h-5 text-rose-500" />}
              {isSuccess && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
              {isSessionAlert && <Clock className="w-5 h-5 animate-pulse" />}
              {isTaskReminder && <BookOpen className="w-5 h-5" />}
              {isStreak && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
              {!isError && !isSuccess && !isSessionAlert && !isTaskReminder && !isStreak && (
                <AlertCircle className="w-5 h-5" />
              )}
            </div>
          )}

          {/* Content */}
          <div className="flex-1 min-w-0 pr-1">
            <div className="flex items-center gap-1.5 mb-0.5">
              <span
                className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${badgeColor}`}
              >
                {isError && 'Security Alert'}
                {isSuccess && 'Success'}
                {isSessionAlert && 'Upcoming Session'}
                {isTaskReminder && 'Study Target'}
                {isStreak && 'Consistency'}
                {!isError && !isSuccess && !isSessionAlert && !isTaskReminder && !isStreak && 'Notification'}
              </span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">{toast.timestamp}</span>
            </div>

            <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-tight truncate">
              {toast.title}
            </h4>

            <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed line-clamp-2">
              {toast.message}
            </p>

            {/* Time Slot / Meet Link Info for Session */}
            {toast.metadata?.timeSlot && (
              <div className="mt-1.5 flex items-center gap-2 text-[10px] font-medium text-amber-700 dark:text-amber-300">
                <Clock className="w-3 h-3 shrink-0" />
                <span>Starts in ~10 mins · {toast.metadata.timeSlot}</span>
              </div>
            )}

            {/* Action buttons */}
            <div className="mt-2.5 flex items-center gap-2 pt-1 border-t border-slate-100 dark:border-purple-500/10">
              {toast.action && (
                <button
                  onClick={handleAction}
                  className="px-3 py-1 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-[11px] font-semibold flex items-center gap-1 shadow-sm shadow-purple-600/20 transition-all cursor-pointer"
                >
                  {isSessionAlert && <Video className="w-3 h-3 shrink-0" />}
                  <span>{toast.action.label}</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              )}

              {toast.metadata?.meetLink && (
                <a
                  href={toast.metadata.meetLink}
                  target="_blank"
                  rel="noreferrer"
                  onClick={onDismiss}
                  className="px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-[11px] font-medium flex items-center gap-1 transition-colors"
                >
                  <ExternalLink className="w-3 h-3" />
                  <span>Meet Link</span>
                </a>
              )}
            </div>
          </div>

          {/* Dismiss button */}
          <button
            onClick={onDismiss}
            aria-label="Dismiss toast"
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Shrinking progress bar indicator */}
      <div className="h-0.5 w-full bg-slate-100 dark:bg-slate-800/80 overflow-hidden">
        <div
          className={`h-full transition-all duration-75 ease-linear ${progressBg}`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </motion.div>
  );
};
