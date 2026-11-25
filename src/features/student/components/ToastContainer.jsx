import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  Info,
  Bell,
  X,
  Clock,
  ArrowRight,
  ExternalLink,
  Video,
  BookOpen
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';

// One place that decides how each toast type looks. (This replaces three long
// nested ternaries, and adds the missing "warning" and "info" types.)
const TYPE_STYLES = {
  error: {
    label: 'Error',
    Icon: AlertCircle,
    badge: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30',
    bar: 'bg-gradient-to-r from-rose-500 to-red-600',
    icon: 'bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 border-rose-300 dark:border-rose-500/30'
  },
  success: {
    label: 'Success',
    Icon: CheckCircle2,
    badge: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
    bar: 'bg-gradient-to-r from-emerald-500 to-teal-500',
    icon: 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border-emerald-300 dark:border-emerald-500/30'
  },
  warning: {
    label: 'Heads up',
    Icon: AlertTriangle,
    badge: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
    bar: 'bg-gradient-to-r from-amber-500 to-orange-500',
    icon: 'bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border-amber-300 dark:border-amber-500/30'
  },
  info: {
    label: 'Info',
    Icon: Info,
    badge: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30',
    bar: 'bg-gradient-to-r from-sky-500 to-blue-500',
    icon: 'bg-sky-100 dark:bg-sky-950/60 text-sky-600 dark:text-sky-300 border-sky-300 dark:border-sky-500/30'
  },
  session_starting: {
    label: 'Upcoming Session',
    Icon: Clock,
    pulse: true,
    badge: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
    bar: 'bg-gradient-to-r from-amber-500 to-orange-500',
    icon: 'bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border-amber-300 dark:border-amber-500/30'
  },
  task_reminder: {
    label: 'Study Target',
    Icon: BookOpen,
    badge: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30',
    bar: 'bg-gradient-to-r from-sky-500 to-blue-500',
    icon: 'bg-sky-100 dark:bg-sky-950/60 text-sky-600 dark:text-sky-300 border-sky-300 dark:border-sky-500/30'
  },
  streak: {
    label: 'Consistency',
    Icon: CheckCircle2,
    badge: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
    bar: 'bg-gradient-to-r from-emerald-500 to-teal-500',
    icon: 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border-emerald-300 dark:border-emerald-500/30'
  },
  ai_reply: {
    label: 'Notification',
    Icon: Bell,
    badge: 'bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30',
    bar: 'bg-gradient-to-r from-purple-500 via-indigo-500 to-violet-500',
    icon: 'bg-slate-100 dark:bg-slate-800 text-purple-600 dark:text-purple-400 border-slate-200 dark:border-slate-700'
  },
  default: {
    label: 'Notification',
    Icon: Bell,
    badge: 'bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30',
    bar: 'bg-gradient-to-r from-purple-500 to-indigo-500',
    icon: 'bg-slate-100 dark:bg-slate-800 text-purple-600 dark:text-purple-400 border-slate-200 dark:border-slate-700'
  }
};

export const ToastContainer = ({ toasts, onDismiss, _onActionClick }) => {
  return (
    // No aria-live here: each card announces itself (role="alert" for errors,
    // role="status" for the rest), so screen readers don't read everything twice.
    <div
      role="region"
      aria-label="Notifications"
      className="fixed bottom-4 sm:bottom-6 right-3 sm:right-6 z-50 flex flex-col gap-2.5 max-w-sm sm:max-w-md w-full pointer-events-none px-2 sm:px-0"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map(toast => (
          <ToastCard
            key={toast.id}
            toast={toast}
            onDismiss={() => onDismiss(toast.id)}
            _onActionClick={() => _onActionClick && _onActionClick(toast)}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

const ToastCard = ({ toast, onDismiss }) => {
  const { setActiveTab } = useApp();
  const [progress, setProgress] = useState(100);
  const [isPaused, setIsPaused] = useState(false);
  const isError = toast.type === 'error';
  // Persistent toasts stay until the user acts or dismisses them (use for
  // payment problems, an expired slot reservation, a session about to start...).
  const persistent = Boolean(toast.persistent) || toast.duration === 0;
  const duration = toast.duration || (isError ? 7000 : 6500);
  const onDismissRef = React.useRef(onDismiss);
  useEffect(() => {
    onDismissRef.current = onDismiss;
  }, [onDismiss]);
  // Auto-dismiss after duration when not paused
  useEffect(() => {
    if (isPaused || persistent) return;
    const timeout = setTimeout(() => {
      onDismissRef.current();
    }, duration);
    return () => clearTimeout(timeout);
  }, [duration, isPaused, persistent]);
  // Smooth progress bar countdown
  useEffect(() => {
    if (isPaused || persistent) return;
    const intervalTime = 50;
    const step = (intervalTime / duration) * 100;
    const timer = setInterval(() => {
      setProgress(prev => Math.max(0, prev - step));
    }, intervalTime);
    return () => clearInterval(timer);
  }, [duration, isPaused, persistent]);
  const handleAction = () => {
    if (toast.action?.onClick) {
      toast.action.onClick();
    } else if (toast.action?.tab) {
      setActiveTab(toast.action.tab);
    }
    onDismiss();
  };

  const style = TYPE_STYLES[toast.type] || TYPE_STYLES.default;
  const { Icon } = style;
  const isSessionAlert = toast.type === 'session_starting';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30, scale: 0.95, filter: 'blur(4px)' }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, x: 60, scale: 0.9, filter: 'blur(4px)', transition: { duration: 0.22 } }}
      transition={{ type: 'spring', damping: 24, stiffness: 260 }}
      // Pause the countdown on hover AND on keyboard focus.
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="pointer-events-auto relative w-full overflow-hidden rounded-2xl glass-panel border border-slate-200/90 dark:border-purple-500/25 bg-white/95 dark:bg-[#0E1430]/95 shadow-2xl backdrop-blur-2xl"
      role={isError ? 'alert' : 'status'}
    >
      {/* Top accent glow line */}
      <div className={`h-1 w-full ${style.bar} opacity-80`} />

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
              className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 border shadow-sm ${style.icon}`}
            >
              <Icon className={`w-5 h-5 ${style.pulse ? 'animate-pulse' : ''}`} aria-hidden="true" />
            </div>
          )}

          {/* Content */}
          <div className="flex-1 min-w-0 pr-1">
            <div className="flex items-center gap-1.5 mb-0.5">
              <span
                className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${style.badge}`}
              >
                {style.label}
              </span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">{toast.timestamp}</span>
            </div>

            {/* Titles wrap instead of being cut off with "…" */}
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-tight break-words">
              {toast.title}
            </h4>

            {/* Up to 4 lines: payment / error explanations were being cut at 2. */}
            {toast.message && (
              <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed line-clamp-4">
                {toast.message}
              </p>
            )}

            {/* Time Slot / Meet Link Info for Session */}
            {toast.metadata?.timeSlot && (
              <div className="mt-1.5 flex items-center gap-2 text-[10px] font-medium text-amber-700 dark:text-amber-300">
                <Clock className="w-3 h-3 shrink-0" />
                <span>Starts in ~10 mins · {toast.metadata.timeSlot}</span>
              </div>
            )}

            {/* Action buttons (Retry / View / Join ...) */}
            {(toast.action || toast.metadata?.meetLink) && (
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
            )}
          </div>

          {/* Dismiss button */}
          <button
            onClick={onDismiss}
            aria-label="Dismiss notification"
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Shrinking progress bar (hidden for persistent toasts) */}
      {!persistent && (
        <div className="h-0.5 w-full bg-slate-100 dark:bg-slate-800/80 overflow-hidden">
          <div
            className={`h-full transition-all duration-75 ease-linear ${style.bar}`}
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
    </motion.div>
  );
};
