import React from 'react';
import { motion } from 'motion/react';
import { Flame, Sparkles, ShieldCheck, Zap, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { toLocalISODate, addDays } from '../utils/dateUtils';
export function getStreakMotivation(streak) {
  if (streak <= 0) {
    return {
      tier: 'Day 1 Spark',
      title: 'Ignite Your Journey Today',
      message:
        'Every future IAS officer starts from Day 1. Complete a focused study block today to light your streak flame!',
      badgeBg: 'bg-slate-100 dark:bg-slate-800/80',
      badgeText: 'text-slate-700 dark:text-slate-300',
      badgeBorder: 'border-slate-200 dark:border-slate-700',
      glowColor: '#94A3B8',
      flameGradient: ['#94A3B8', '#64748B'],
      quote: 'A journey of a thousand miles begins with a single step.'
    };
  }
  if (streak <= 2) {
    return {
      tier: 'Ignition Phase',
      title: 'The Spark Is Caught',
      message:
        'Consistency is taking root! Showing up consecutive days is where discipline triumphs over fleeting motivation.',
      badgeBg: 'bg-amber-100 dark:bg-amber-950/50',
      badgeText: 'text-amber-800 dark:text-amber-300',
      badgeBorder: 'border-amber-200 dark:border-amber-500/30',
      glowColor: '#F59E0B',
      flameGradient: ['#F59E0B', '#EF4444'],
      quote: 'Small disciplines repeated every day lead to great achievements.'
    };
  }
  if (streak <= 6) {
    return {
      tier: 'Momentum Builder',
      title: 'Building Unstoppable Rhythm',
      message: `${streak} days in a row! You're forming deep focus habits. Keep this inertia going to reach your 7-day milestone!`,
      badgeBg: 'bg-orange-100 dark:bg-orange-950/50',
      badgeText: 'text-orange-800 dark:text-orange-300',
      badgeBorder: 'border-orange-200 dark:border-orange-500/30',
      glowColor: '#F97316',
      flameGradient: ['#FB923C', '#EA580C'],
      quote: 'Discipline is choosing between what you want now and what you want most.'
    };
  }
  if (streak <= 13) {
    return {
      tier: '1-Week Champion',
      title: 'Discipline Over Moods',
      message: `${streak} consecutive days of commitment! The UPSC syllabus yields to steady, unbroken daily dedication.`,
      badgeBg: 'bg-purple-100 dark:bg-purple-950/50',
      badgeText: 'text-purple-800 dark:text-purple-300',
      badgeBorder: 'border-purple-200 dark:border-purple-500/30',
      glowColor: '#8257F5',
      flameGradient: ['#A855F7', '#6366F1'],
      quote: 'We don’t rise to the level of our hopes, we fall to the level of our training.'
    };
  }
  if (streak <= 20) {
    return {
      tier: 'Officer Fortitude',
      title: 'Fortitude of a Top Ranker',
      message: `${streak} unbroken days! Two full weeks of relentless dedication. You have established serious examination stamina.`,
      badgeBg: 'bg-indigo-100 dark:bg-indigo-950/50',
      badgeText: 'text-indigo-800 dark:text-indigo-300',
      badgeBorder: 'border-indigo-200 dark:border-indigo-500/30',
      glowColor: '#6366F1',
      flameGradient: ['#6366F1', '#EC4899'],
      quote: 'Consistency is the true DNA of civil service mastery.'
    };
  }
  if (streak <= 29) {
    return {
      tier: 'Habit Master',
      title: 'Second-Nature Focus',
      message: `${streak} days! Cognitive psychology shows habits become automatic past 21 days. Studying is now your core identity.`,
      badgeBg: 'bg-emerald-100 dark:bg-emerald-950/50',
      badgeText: 'text-emerald-800 dark:text-emerald-300',
      badgeBorder: 'border-emerald-200 dark:border-emerald-500/30',
      glowColor: '#10B981',
      flameGradient: ['#34D399', '#059669'],
      quote: 'First we make our habits, then our habits make us.'
    };
  }
  return {
    tier: 'LBSNAA Caliber',
    title: 'Legendary Dedication',
    message: `${streak} days unbroken streak! Over a month of peak consistency. You are demonstrating Rank 1 caliber determination!`,
    badgeBg: 'bg-amber-100 dark:bg-amber-950/50',
    badgeText: 'text-amber-800 dark:text-amber-300',
    badgeBorder: 'border-amber-300 dark:border-amber-500/40',
    glowColor: '#F59E0B',
    flameGradient: ['#F59E0B', '#EF4444'],
    quote: 'Victory belongs to the most persevering.'
  };
}
/**
 * Calculates the next milestone and percentage for the progress circle.
 */
function getStreakMilestoneTarget(streak) {
  const milestones = [7, 14, 21, 30, 50, 75, 100, 150, 200, 365];
  const next = milestones.find(m => m > streak) || streak + 30;
  const prevIndex = milestones.findIndex(m => m > streak) - 1;
  const prev = prevIndex >= 0 ? milestones[prevIndex] : 0;
  const range = next - prev;
  const completedInRange = Math.max(0, streak - prev);
  const progressPercent = Math.min(100, Math.max(0, Math.round((completedInRange / range) * 100)));
  return {
    nextMilestone: next,
    prevMilestone: prev,
    progressPercent: streak === 0 ? 0 : Math.max(8, progressPercent)
  };
}
export const StudyStreakTracker = ({
  streak: propStreak,
  bestStreak: propBestStreak,
  className = '',
  onLaunchTimer
}) => {
  const { user, tasks, studySessions, setIsTimerOpen, theme } = useApp();
  const currentStreak = propStreak !== undefined ? propStreak : user.currentStreak;
  const bestStreak = propBestStreak !== undefined ? propBestStreak : user.bestStreak;
  const motivation = getStreakMotivation(currentStreak);
  const { nextMilestone, progressPercent } = getStreakMilestoneTarget(currentStreak);
  // SVG circle dimensions
  const size = 150;
  const strokeWidth = 11;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progressPercent / 100) * circumference;
  // Day indicators for the current week / rolling 7 days
  const dayNames = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const todayStr = toLocalISODate();
  const todayIndex = (new Date().getDay() + 6) % 7; // 0 = Mon, 6 = Sun
  const mondayStr = addDays(todayStr, -todayIndex);
  // A day counts as active only if real work was recorded: a completed task or logged study time.
  const activeDates = React.useMemo(() => {
    const set = new Set();
    (tasks || []).forEach(t => {
      if (t.status === 'completed' || (t.actualMinutesSpent || 0) > 0) set.add(t.date);
    });
    (studySessions || []).forEach(s => {
      if ((s.durationMinutes || 0) > 0 && s.date) set.add(s.date);
    });
    return set;
  }, [tasks, studySessions]);
  const weekDates = dayNames.map((_, i) => addDays(mondayStr, i));
  const isTodayStudied = activeDates.has(todayStr);
  return (
    <div
      className={`glass-panel rounded-3xl p-6 border border-slate-200/90 dark:border-purple-500/20 shadow-md relative overflow-hidden ${className}`}
    >
      {/* Ambient background glow matching streak theme */}
      <div
        className="absolute -top-12 -right-12 w-44 h-44 rounded-full blur-3xl pointer-events-none opacity-20 dark:opacity-25"
        style={{ backgroundColor: motivation.glowColor }}
      />

      {/* Header */}
      <div className="flex items-center justify-between gap-2 mb-4 relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-amber-500/15 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center border border-amber-500/20">
            <Flame className="w-4 h-4 fill-amber-500 dark:fill-amber-400" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">Study Streak Tracker</h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Consecutive days of deep work</p>
          </div>
        </div>

        <span
          className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${motivation.badgeBg} ${motivation.badgeText} ${motivation.badgeBorder} flex items-center gap-1 shrink-0`}
        >
          <Sparkles className="w-3 h-3" />
          {motivation.tier}
        </span>
      </div>

      {/* Main Circular Visualizer */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-5 my-3 relative z-10">
        <div className="relative inline-flex items-center justify-center shrink-0">
          <svg width={size} height={size} className="transform -rotate-90 overflow-visible">
            <defs>
              <linearGradient id="streak_gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={motivation.flameGradient[0]} />
                <stop offset="100%" stopColor={motivation.flameGradient[1]} />
              </linearGradient>

              <filter id="streak_glow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow
                  dx="0"
                  dy="0"
                  stdDeviation="3.5"
                  floodColor={motivation.glowColor}
                  floodOpacity={theme === 'dark' ? '0.45' : '0.3'}
                />
              </filter>
            </defs>

            {/* Background Track */}
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke={theme === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)'}
              strokeWidth={strokeWidth}
              fill="transparent"
              strokeLinecap="round"
            />

            {/* Subtle milestone notch marks */}
            {[0, 90, 180, 270].map(deg => {
              const rad = (deg * Math.PI) / 180;
              const x = size / 2 + (radius + 0.5) * Math.cos(rad);
              const y = size / 2 + (radius + 0.5) * Math.sin(rad);
              return (
                <circle
                  key={deg}
                  cx={x}
                  cy={y}
                  r="1.75"
                  fill={theme === 'dark' ? 'rgba(255,255,255,0.25)' : 'rgba(0,0,0,0.15)'}
                />
              );
            })}

            {/* Animated SVG Progress Arc */}
            <motion.circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke="url(#streak_gradient)"
              strokeWidth={strokeWidth}
              fill="transparent"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              strokeLinecap="round"
              filter="url(#streak_glow)"
            />
          </svg>

          {/* Center Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-2">
            <motion.div
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
              className="text-amber-500 mb-0.5"
            >
              <Flame className="w-5 h-5 fill-amber-500 filter drop-shadow-sm" />
            </motion.div>
            <span className="text-2xl font-black text-slate-900 dark:text-white tracking-tight leading-none font-tabular">
              {currentStreak}
            </span>
            <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-0.5">
              Days Streak
            </span>
          </div>
        </div>

        {/* Milestone & Target Details */}
        <div className="flex-1 w-full space-y-3 text-left">
          <div className="p-3 rounded-2xl bg-slate-50/80 dark:bg-slate-900/50 border border-slate-200/80 dark:border-purple-500/15">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-slate-500 dark:text-slate-400 font-medium">Next Milestone</span>
              <span className="font-bold text-purple-700 dark:text-purple-300">{nextMilestone} Days</span>
            </div>
            {/* Progress bar to milestone */}
            <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="h-full rounded-full bg-gradient-to-r from-amber-500 to-purple-600"
              />
            </div>
            <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400 mt-1.5 font-medium">
              <span>{Math.max(0, nextMilestone - currentStreak)} days to target</span>
              <span>
                Personal Best: <strong className="text-slate-800 dark:text-slate-200">{bestStreak}d</strong>
              </span>
            </div>
          </div>

          {/* Rolling Week Habit Dots */}
          <div className="space-y-1">
            <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">Weekly Rhythm</span>
            <div className="grid grid-cols-7 gap-1">
              {dayNames.map((d, i) => {
                const isCurrent = i === todayIndex;
                const isActive = activeDates.has(weekDates[i]);
                return (
                  <div
                    key={i}
                    className={`flex flex-col items-center py-1.5 rounded-lg border text-[10px] font-bold transition-all ${
                      isActive
                        ? 'bg-amber-50 dark:bg-amber-500/10 border-amber-300 dark:border-amber-500/30 text-amber-700 dark:text-amber-400'
                        : isCurrent
                          ? 'bg-purple-50 dark:bg-purple-500/10 border-purple-300 dark:border-purple-500/30 text-purple-600 dark:text-purple-300'
                          : 'bg-slate-50 dark:bg-slate-900/30 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-600'
                    }`}
                  >
                    <span>{d}</span>
                    <span className="mt-0.5">
                      {isActive ? (
                        <Flame className="w-2.5 h-2.5 fill-current" />
                      ) : (
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700 block" />
                      )}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Motivational Message Block based on streak */}
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="mt-4 p-3.5 rounded-2xl bg-gradient-to-r from-purple-50/70 via-indigo-50/60 to-purple-50/50 dark:from-purple-950/30 dark:via-indigo-950/20 dark:to-slate-900/40 border border-purple-200/80 dark:border-purple-500/20"
      >
        <div className="flex items-start gap-2.5">
          <Zap className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0 mt-0.5" />
          <div className="flex-1">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white leading-tight">{motivation.title}</h4>
            <p className="text-[11px] text-slate-700 dark:text-slate-300 mt-1 leading-relaxed">{motivation.message}</p>
            <p className="text-[10px] text-purple-700 dark:text-purple-400 italic mt-1.5 font-medium">
              "{motivation.quote}"
            </p>
          </div>
        </div>
      </motion.div>

      {/* Status & CTA Bar */}
      <div className="mt-4 pt-3 border-t border-slate-200/90 dark:border-purple-500/15 flex items-center justify-between text-xs">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          <span className="text-[11px] text-slate-600 dark:text-slate-400 font-medium">
            {isTodayStudied ? (
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">Streak secured for today! <Flame size={13} className="text-orange-500" /></span>
            ) : (
              <span>Study 1 task or session to protect streak</span>
            )}
          </span>
        </div>

        <button
          onClick={() => {
            if (onLaunchTimer) {
              onLaunchTimer();
            } else {
              setIsTimerOpen(true);
            }
          }}
          className="text-[11px] font-bold text-purple-700 dark:text-purple-300 hover:text-purple-900 dark:hover:text-white flex items-center gap-1 group transition-colors"
        >
          <span>Focus Session</span>
          <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </div>
  );
};
