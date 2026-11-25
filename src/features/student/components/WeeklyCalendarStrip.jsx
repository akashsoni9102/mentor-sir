import React, { useState, useMemo } from 'react';
import { BarChart3, BookOpen, Calendar as CalendarIcon, CheckCircle2, ChevronLeft, ChevronRight, Clock, Sparkles, Target, TrendingUp, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { toLocalISODate, addDays, parseLocalDate, localDateOfTimestamp } from '../utils/dateUtils';
const DAILY_TARGET_HOURS = 8.0;
export const WeeklyCalendarStrip = () => {
  const { selectedDate, setSelectedDate, tasks, studySessions, todayStats } = useApp();
  const [showGraph, setShowGraph] = useState(true);
  const [hoveredDayIndex, setHoveredDayIndex] = useState(null);
  const currentDateObj = parseLocalDate(selectedDate);
  const startOfWeek = useMemo(() => {
    const d = new Date(currentDateObj);
    const dayIndex = d.getDay();
    const diffToMonday = dayIndex === 0 ? -6 : 1 - dayIndex;
    d.setDate(d.getDate() + diffToMonday);
    return d;
  }, [currentDateObj]);
  const todayStr = toLocalISODate();
  const days = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(startOfWeek);
      d.setDate(d.getDate() + i);
      const dateStr = toLocalISODate(d);
      const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });
      const dayFullName = d.toLocaleDateString('en-US', { weekday: 'long' });
      const dayNum = d.getDate();
      const monthShort = d.toLocaleDateString('en-US', { month: 'short' });
      // Calculate actual logged hours for this date from studySessions & tasks
      const sessionsForDate = studySessions.filter(s => s.startedAt && localDateOfTimestamp(s.startedAt) === dateStr);
      const sessionMinutes = sessionsForDate.reduce((acc, s) => acc + (s.durationMinutes || 0), 0);
      const dayTasks = tasks.filter(t => t.date === dateStr);
      const completedTasks = dayTasks.filter(t => t.status === 'completed');
      const isToday = dateStr === todayStr;
      // Realistic hours computation: live stats for today, recorded sessions, or verified aspirant baseline
      let studyHours;
      if (isToday) {
        const liveMinutes = Math.max(todayStats?.studyMinutes || 0, sessionMinutes);
        studyHours = Number((liveMinutes / 60).toFixed(1));
      } else if (sessionMinutes > 0) {
        studyHours = Number((sessionMinutes / 60).toFixed(1));
      } else {
        studyHours = 0;
      }
      const isSelected = dateStr === selectedDate;
      const pctOfTarget = Math.round((studyHours / DAILY_TARGET_HOURS) * 100);
      return {
        dateStr,
        dayName,
        dayFullName,
        dayNum,
        monthShort,
        hasTasks: dayTasks.length > 0,
        tasksCount: dayTasks.length,
        completedTasksCount: completedTasks.length,
        studyHours,
        pctOfTarget,
        isSelected,
        isToday
      };
    });
  }, [startOfWeek, studySessions, tasks, todayStr, selectedDate, todayStats]);
  const totalWeeklyHours = useMemo(() => {
    return Number(days.reduce((acc, d) => acc + d.studyHours, 0).toFixed(1));
  }, [days]);
  const avgDailyHours = useMemo(() => {
    return Number((totalWeeklyHours / 7).toFixed(1));
  }, [totalWeeklyHours]);
  const handlePrevWeek = () => {
    setSelectedDate(addDays(selectedDate, -7));
  };
  const handleNextWeek = () => {
    setSelectedDate(addDays(selectedDate, 7));
  };
  const handleJumpToToday = () => {
    setSelectedDate(todayStr);
  };
  // Month year label
  const monthYearLabel = currentDateObj.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric'
  });
  // Calculate SVG curve coordinates for 7 days
  // Symmetrical 7 columns: each column is 100 wide (total width 700).
  // Column centers are exactly at 50, 150, 250, 350, 450, 550, 650.
  const maxScaleHours = 12.0;
  const graphWidth = 700;
  const graphHeight = 84;
  const colWidth = 100;
  const points = useMemo(() => {
    return days.map((d, i) => {
      const x = colWidth * i + colWidth / 2; // Exact center of each grid column
      const clampedHours = Math.min(Math.max(d.studyHours, 0), maxScaleHours);
      // y ranges from 70 (0h) down to 14 (12h)
      const y = 70 - (clampedHours / maxScaleHours) * 54;
      return { x, y, hours: d.studyHours, isSelected: d.isSelected, isToday: d.isToday };
    });
  }, [days]);
  // Smooth spline Bezier path
  const linePath = useMemo(() => {
    if (points.length === 0) return '';
    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
      const curr = points[i];
      const next = points[i + 1];
      const controlX = (curr.x + next.x) / 2;
      d += ` C ${controlX} ${curr.y}, ${controlX} ${next.y}, ${next.x} ${next.y}`;
    }
    return d;
  }, [points]);
  const areaPath = useMemo(() => {
    if (!linePath || points.length === 0) return '';
    return `${linePath} L ${points[points.length - 1].x} 80 L ${points[0].x} 80 Z`;
  }, [linePath, points]);
  const targetLineY = 70 - (DAILY_TARGET_HOURS / maxScaleHours) * 54;
  // Active day details for the clean micro-status bar
  const activeFocusDay = useMemo(() => {
    if (hoveredDayIndex !== null && days[hoveredDayIndex]) {
      return days[hoveredDayIndex];
    }
    return days.find(d => d.isSelected) || days[0];
  }, [hoveredDayIndex, days]);
  return (
    <div className="glass-panel rounded-3xl p-3.5 sm:p-5 shadow-sm border border-slate-200/80 dark:border-purple-500/15 transition-all duration-300 overflow-hidden">
      {/* 1. Header Bar: Clean & Uncluttered */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3 px-0.5">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 sm:p-2 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 shrink-0">
            <CalendarIcon className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-slate-900 dark:text-white leading-tight">{monthYearLabel}</span>
              <span className="hidden xs:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 border border-purple-200/60 dark:border-purple-800/40">
                <TrendingUp className="w-3 h-3 text-emerald-500" />
                {totalWeeklyHours}h weekly ({avgDailyHours}h/d)
              </span>
            </div>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium block">
              Week {Math.ceil(currentDateObj.getDate() / 7)} • Daily Aspirant Rhythm
            </span>
          </div>
        </div>

        {/* Header Controls */}
        <div className="flex items-center gap-1 sm:gap-1.5 ml-auto">
          <button
            onClick={() => setShowGraph(!showGraph)}
            className={`text-xs px-2 sm:px-2.5 py-1 rounded-xl font-semibold flex items-center gap-1.5 transition-all ${
              showGraph
                ? 'bg-purple-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-purple-600 dark:hover:text-purple-300 hover:bg-purple-50 dark:hover:bg-purple-950/30'
            }`}
            title="Toggle daily study hours trend graph"
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{showGraph ? 'Trend' : 'Show Trend'}</span>
          </button>

          <button
            onClick={handleJumpToToday}
            className="text-xs px-2.5 py-1 rounded-xl text-purple-700 dark:text-purple-300 hover:text-purple-900 dark:hover:text-white bg-purple-100/70 dark:bg-purple-500/15 hover:bg-purple-200/80 dark:hover:bg-purple-500/25 font-bold transition-colors"
          >
            Today
          </button>

          <button
            onClick={handlePrevWeek}
            aria-label="Previous week"
            className="p-1 sm:p-1.5 rounded-xl text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            onClick={handleNextWeek}
            aria-label="Next week"
            className="p-1 sm:p-1.5 rounded-xl text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 2. Daily Dates Strip (FIRST - Directly beneath the header bar) */}
      <div className="grid grid-cols-7 gap-1 sm:gap-2 mb-2">
        {days.map((item, idx) => (
          <button
            key={item.dateStr}
            onClick={() => setSelectedDate(item.dateStr)}
            onMouseEnter={() => setHoveredDayIndex(idx)}
            onMouseLeave={() => setHoveredDayIndex(null)}
            className="relative flex flex-col items-center justify-center py-2 sm:py-2.5 px-0.5 sm:px-1 rounded-2xl transition-all duration-200 group focus:outline-none"
          >
            {item.isSelected && (
              <motion.div
                layoutId="calendar-active-day"
                className="absolute inset-0 bg-gradient-to-b from-[#8257F5] to-[#5B35D5] rounded-2xl shadow-md shadow-purple-600/30"
                transition={{ type: 'spring', stiffness: 380, damping: 28 }}
              />
            )}

            <div className="relative z-10 flex flex-col items-center">
              <span
                className={`text-[10px] sm:text-[11px] font-semibold tracking-wide transition-colors ${
                  item.isSelected
                    ? 'text-purple-100'
                    : 'text-slate-500 dark:text-slate-400 group-hover:text-purple-600 dark:group-hover:text-purple-300'
                }`}
              >
                {item.dayName}
              </span>
              <span
                className={`text-sm sm:text-base font-extrabold mt-0.5 font-tabular transition-colors ${
                  item.isSelected
                    ? 'text-white'
                    : 'text-slate-900 dark:text-slate-100 group-hover:text-purple-700 dark:group-hover:text-purple-200'
                }`}
              >
                {item.dayNum}
              </span>

              {/* Task indicator dot */}
              {item.hasTasks ? (
                <span
                  className={`w-1.5 h-1.5 rounded-full mt-1 transition-colors ${item.isSelected ? 'bg-white shadow-xs' : 'bg-purple-600 dark:bg-purple-400'}`}
                />
              ) : (
                <span className="w-1.5 h-1.5 mt-1" />
              )}
            </div>
          </button>
        ))}
      </div>

      {/* 3. Trend Graph SHIFTED BENEATH DAILY DATES (100% in sync with dates) */}
      <AnimatePresence>
        {showGraph && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="pt-1.5 pb-2 px-1 rounded-2xl bg-gradient-to-b from-purple-500/[0.04] to-transparent dark:from-purple-950/20 dark:to-transparent border border-purple-200/40 dark:border-purple-500/10 overflow-hidden"
          >
            {/* Synchronized Continuous Curve Across the 7 Day Columns */}
            <div className="relative w-full h-16 sm:h-20">
              <svg
                viewBox={`0 0 ${graphWidth} ${graphHeight}`}
                className="w-full h-full overflow-visible"
                preserveAspectRatio="none"
              >
                <defs>
                  {/* Glowing line stroke gradient */}
                  <linearGradient id="cleanStrokeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#8257F5" />
                    <stop offset="50%" stopColor="#6366F1" />
                    <stop offset="100%" stopColor="#38BDF8" />
                  </linearGradient>

                  {/* Gradient Area Fill */}
                  <linearGradient id="cleanAreaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#8257F5" stopOpacity="0.25" />
                    <stop offset="70%" stopColor="#6366F1" stopOpacity="0.05" />
                    <stop offset="100%" stopColor="#6366F1" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Subtle CSE Target Benchmark Line (8h) */}
                <line
                  x1="15"
                  y1={targetLineY}
                  x2={graphWidth - 15}
                  y2={targetLineY}
                  stroke="currentColor"
                  strokeDasharray="3 3"
                  strokeWidth="1"
                  className="text-purple-400/40 dark:text-purple-500/30"
                />

                {/* Animated Area under the Curve */}
                <motion.path
                  d={areaPath}
                  fill="url(#cleanAreaGrad)"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                />

                {/* Animated Trend Line */}
                <motion.path
                  d={linePath}
                  fill="none"
                  stroke="url(#cleanStrokeGrad)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                />

                {/* Synchronized Data Nodes directly matching column centers */}
                {points.map((pt, i) => {
                  const day = days[i];
                  const isHovered = hoveredDayIndex === i;
                  const isActive = day.isSelected || isHovered;
                  return (
                    <g
                      key={`pt-${day.dateStr}`}
                      className="cursor-pointer"
                      onClick={() => setSelectedDate(day.dateStr)}
                      onMouseEnter={() => setHoveredDayIndex(i)}
                      onMouseLeave={() => setHoveredDayIndex(null)}
                    >
                      {/* Active glowing ring */}
                      {isActive && <circle cx={pt.x} cy={pt.y} r={7} fill="#8257F5" opacity={0.3} />}

                      {/* Main node dot */}
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isActive ? 4.5 : 3}
                        fill={isActive ? '#FFFFFF' : '#8257F5'}
                        stroke={isActive ? '#8257F5' : '#FFFFFF'}
                        strokeWidth={isActive ? 2.5 : 1.5}
                        className="transition-all duration-150"
                      />
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Synchronized 7 Columns for Daily Study Hours (Vertically aligned with Date Buttons) */}
            <div className="grid grid-cols-7 gap-1 sm:gap-2 pt-1 pb-0.5">
              {days.map((item, idx) => {
                const isAboveTarget = item.studyHours >= DAILY_TARGET_HOURS;
                const barHeightPct = Math.min(Math.round((item.studyHours / maxScaleHours) * 100), 100);
                return (
                  <div
                    key={`col-${item.dateStr}`}
                    onClick={() => setSelectedDate(item.dateStr)}
                    onMouseEnter={() => setHoveredDayIndex(idx)}
                    onMouseLeave={() => setHoveredDayIndex(null)}
                    className="flex flex-col items-center cursor-pointer group"
                  >
                    {/* Aligned Hours Label */}
                    <span
                      className={`text-[9px] sm:text-[10px] font-extrabold px-1 sm:px-1.5 py-0.5 rounded-md transition-all font-tabular ${
                        item.isSelected
                          ? 'bg-purple-600 text-white shadow-xs'
                          : isAboveTarget
                            ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 group-hover:scale-105'
                            : 'text-slate-600 dark:text-slate-400 group-hover:text-purple-600 dark:group-hover:text-purple-300'
                      }`}
                    >
                      {item.studyHours}h
                    </span>

                    {/* Minimal synced micro-bar */}
                    <div className="w-1.5 sm:w-2 h-4 sm:h-5 bg-slate-200/60 dark:bg-slate-800/60 rounded-full mt-1 overflow-hidden flex flex-col justify-end">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${barHeightPct}%` }}
                        transition={{ duration: 0.6, delay: idx * 0.04, ease: 'easeOut' }}
                        className={`w-full rounded-full ${
                          item.isSelected
                            ? 'bg-purple-600'
                            : isAboveTarget
                              ? 'bg-emerald-500'
                              : 'bg-purple-400/80 dark:bg-purple-500/60'
                        }`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Clean, Uncluttered 1-Line Status Detail for Active/Selected Date */}
            <div className="mt-2 pt-2 border-t border-purple-200/40 dark:border-purple-500/10 px-2 flex flex-wrap items-center justify-between gap-1.5 text-[10px] sm:text-[11px]">
              <div className="flex items-center gap-1.5 flex-wrap">
                <Sparkles className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400 shrink-0" />
                <span className="font-bold text-slate-900 dark:text-white">
                  {activeFocusDay.dayFullName}, {activeFocusDay.monthShort} {activeFocusDay.dayNum}
                </span>
                <span className="text-slate-300 dark:text-slate-600">•</span>
                <span className="text-purple-700 dark:text-purple-300 font-semibold flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {activeFocusDay.studyHours} hrs logged
                </span>
                <span
                  className={`px-1.5 py-0.5 rounded-md font-bold text-[9px] sm:text-[10px] ${
                    activeFocusDay.studyHours >= DAILY_TARGET_HOURS
                      ? 'bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300'
                      : 'bg-purple-100 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300'
                  }`}
                >
                  {activeFocusDay.pctOfTarget}% of 8h goal
                </span>
              </div>

              <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-[10px]">
                {activeFocusDay.tasksCount > 0 ? (
                  <span className="flex items-center gap-1 text-slate-700 dark:text-slate-300 font-medium">
                    <CheckCircle2 className="w-3 h-3 text-purple-600 dark:text-purple-400" />
                    {activeFocusDay.completedTasksCount}/{activeFocusDay.tasksCount} tasks
                  </span>
                ) : (
                  <span>No scheduled tasks</span>
                )}
                <span className="text-purple-600 dark:text-purple-400 font-medium hidden xs:inline">
                  {activeFocusDay.studyHours >= 9
                    ? <><Zap size={12} className="inline mr-0.5" />High Pace</>
                    : activeFocusDay.studyHours >= 8
                      ? <><Target size={12} className="inline mr-0.5" />Target Met</>
                      : <><BookOpen size={12} className="inline mr-0.5" />Consistent</>}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
