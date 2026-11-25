import React, { useState, useEffect, useMemo } from 'react';
import { Clock, CheckCircle2, Flame, PenTool, Info, Loader2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import plannerApi from '../../../services/api/planner';
import { parseLocalDate } from '../utils/dateUtils';
import { motion } from 'motion/react';

const RANGES = [
  { days: 7, label: 'Last 7 days' },
  { days: 30, label: 'Last 30 days' },
  { days: 90, label: 'Last 90 days' }
];
const SUBJECT_COLORS = ['#8257F5', '#5B35D5', '#45B8FF', '#C7B8FF', '#10B981', '#F59E0B', '#EF4444', '#14B8A6'];
const fmtHours = minutes => (minutes / 60).toFixed(1);

export const AnalyticsView = () => {
  const { user, tasks } = useApp();
  const [days, setDays] = useState(7);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError('');
    plannerApi
      .getAnalytics(days)
      .then(res => alive && setData(res))
      .catch(err => {
        if (alive) setError(err?.response?.data?.error?.message || 'Could not load analytics.');
      })
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [days, reloadKey]);

  // Planned minutes per day come from the tasks already loaded in the planner; actual minutes from the server.
  const daily = useMemo(() => {
    if (!data) return [];
    const planned = new Map();
    tasks.forEach(t => planned.set(t.date, (planned.get(t.date) || 0) + (t.estimatedMinutes || 0)));
    return data.daily.map(d => ({
      date: d.date,
      actualMin: d.minutes,
      plannedMin: planned.get(d.date) || 0,
      label: parseLocalDate(d.date).toLocaleDateString('en-US', days <= 7 ? { weekday: 'short' } : { day: 'numeric', month: 'short' })
    }));
  }, [data, tasks, days]);

  const subjects = useMemo(() => {
    if (!data) return [];
    const total = data.bySubject.reduce((n, s) => n + s.minutes, 0);
    return data.bySubject.map((s, i) => ({
      name: s.subject,
      hours: fmtHours(s.minutes),
      percentage: total ? Math.round((s.minutes / total) * 100) : 0,
      color: SUBJECT_COLORS[i % SUBJECT_COLORS.length]
    }));
  }, [data]);

  const completedTasks = data?.tasks.completed || 0;
  const totalTasks = data?.tasks.total || 0;
  const taskCompletionRate = Math.round((data?.tasks.completionRate || 0) * 100);
  const totalMinutes = data?.totalMinutes || 0;
  const plannedMinutes = daily.reduce((n, d) => n + d.plannedMin, 0);
  const answersWritten = useMemo(() => {
    if (!data) return 0;
    return tasks.filter(t => t.type === 'answer_writing' && t.status === 'completed' && t.date >= (data?.range?.from ?? "") && t.date <= (data?.range?.to ?? "")).length;
  }, [tasks, data]);
  const maxMinutes = Math.max(60, ...daily.map(d => Math.max(d.actualMin, d.plannedMin)));
  const hasStudyData = totalMinutes > 0;

  return (
    <div className="space-y-6 pb-20 md:pb-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-purple-500/20 flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            UPSC Performance & Study Intelligence
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 max-w-xl">
            Calculated only from your logged study sessions and tasks. Nothing is estimated or predicted.
          </p>
        </div>
        <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-900/60 rounded-xl border border-slate-200 dark:border-slate-800 self-start md:self-auto">
          {RANGES.map(r => (
            <button
              key={r.days}
              onClick={() => setDays(r.days)}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors ${
                days === r.days
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </motion.div>

      {loading && !data && (
        <div className="glass-panel rounded-3xl p-10 flex items-center justify-center gap-2 text-sm text-slate-500">
          <Loader2 className="w-4 h-4 animate-spin" /> Loading your analyticsâ€¦
        </div>
      )}

      {error && !data && (
        <div className="glass-panel rounded-3xl p-6 text-sm text-red-600 dark:text-red-400 flex items-center justify-between gap-3">
          <span>{error}</span>
          <button onClick={() => setReloadKey(k => k + 1)} className="text-xs font-bold underline">Retry</button>
        </div>
      )}

      {data && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.2 }} className="glass-panel rounded-2xl p-5 border border-slate-200/90 dark:border-purple-500/15">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Total Study Time</span>
                <div className="p-1.5 rounded-lg bg-purple-100 dark:bg-purple-500/15 text-purple-700 dark:text-purple-300">
                  <Clock className="w-4 h-4" />
                </div>
              </div>
              <span className="text-2xl font-black text-slate-900 dark:text-white font-tabular">{fmtHours(totalMinutes)} hrs</span>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                {plannedMinutes > 0 ? `Planned in tasks: ${fmtHours(plannedMinutes)} hrs` : `Last ${days} days`}
              </p>
            </motion.div>

            <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.2 }} className="glass-panel rounded-2xl p-5 border border-slate-200/90 dark:border-purple-500/15">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Task Completion Rate</span>
                <div className="p-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              </div>
              <span className="text-2xl font-black text-slate-900 dark:text-white font-tabular">{taskCompletionRate}%</span>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                {completedTasks} of {totalTasks} tasks completed
              </p>
            </motion.div>

            <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.2 }} className="glass-panel rounded-2xl p-5 border border-slate-200/90 dark:border-purple-500/15">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Study Streak</span>
                <div className="p-1.5 rounded-lg bg-amber-100 dark:bg-amber-500/15 text-amber-600 dark:text-amber-400">
                  <Flame className="w-4 h-4 fill-amber-500/20" />
                </div>
              </div>
              <span className="text-2xl font-black text-slate-900 dark:text-white font-tabular">
                {user.currentStreak} {user.currentStreak === 1 ? 'Day' : 'Days'}
              </span>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Personal best: {data?.streak?.best ?? 0} days</p>
            </motion.div>

            <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.2 }} className="glass-panel rounded-2xl p-5 border border-slate-200/90 dark:border-purple-500/15">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Answer Writing Tasks</span>
                <div className="p-1.5 rounded-lg bg-sky-100 dark:bg-sky-500/15 text-sky-700 dark:text-sky-400">
                  <PenTool className="w-4 h-4" />
                </div>
              </div>
              <span className="text-2xl font-black text-slate-900 dark:text-white font-tabular">{answersWritten}</span>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Completed in the last {days} days</p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 glass-panel rounded-3xl p-6 border border-slate-200/90 dark:border-purple-500/15">
              <div className="flex items-center justify-between mb-6 gap-3 flex-wrap">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">Planned vs. Actual Study Time</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Daily target: {user.dailyTargetHours} hours
                  </p>
                </div>
                <div className="flex items-center gap-4 text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-md bg-purple-200 dark:bg-purple-900/40 border border-purple-400 dark:border-purple-500/40" />
                    <span className="text-slate-600 dark:text-slate-400 font-medium">Planned</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-md bg-gradient-to-t from-[#5B35D5] to-[#8257F5]" />
                    <span className="text-slate-900 dark:text-slate-200 font-bold">Logged</span>
                  </div>
                </div>
              </div>

              {!hasStudyData && plannedMinutes === 0 ? (
                <div className="h-44 flex items-center justify-center text-xs text-slate-500 text-center">
                  No study time logged in this period yet. Complete a focus session to see it here.
                </div>
              ) : (
                <div
                  className="grid gap-1 sm:gap-2 items-end h-56 overflow-x-auto"
                  style={{ gridTemplateColumns: `repeat(${daily.length}, minmax(${days <= 7 ? 28 : 10}px, 1fr))` }}
                >
                  {daily.map((d, i) => (
                    <div key={d.date} className="flex flex-col items-center h-full justify-end">
                      <div className="w-full flex items-end justify-center gap-0.5 h-44">
                        <div
                          style={{ height: `${(d.plannedMin / maxMinutes) * 100}%` }}
                          className="flex-1 max-w-4 rounded-t-md bg-purple-200 dark:bg-purple-900/30 border border-purple-300 dark:border-purple-500/30"
                          title={`Planned: ${fmtHours(d.plannedMin)}h`}
                        />
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: `${(d.actualMin / maxMinutes) * 100}%` }}
                          transition={{ duration: 0.6, ease: 'easeOut' }}
                          className="flex-1 max-w-5 rounded-t-md bg-gradient-to-t from-[#5B35D5] to-[#8257F5]"
                          title={`Logged: ${fmtHours(d.actualMin)}h`}
                        />
                      </div>
                      {(days <= 7 || i % Math.ceil(daily.length / 8) === 0) && (
                        <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300 mt-2 whitespace-nowrap">{d.label}</span>
                      )}
                      {days <= 7 && (
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 font-tabular">{fmtHours(d.actualMin)}h</span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="glass-panel rounded-3xl p-6 border border-slate-200/90 dark:border-purple-500/15 flex flex-col justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">Subject Focus Distribution</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">Where your logged study time actually went.</p>
                {subjects.length === 0 ? (
                  <p className="text-xs text-slate-500">No subject data yet. Log a study session against a subject.</p>
                ) : (
                  <div className="space-y-4">
                    {subjects.map(subj => (
                      <div key={subj.name} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-slate-800 dark:text-slate-200 truncate pr-2">{subj.name}</span>
                          <span className="font-black text-slate-900 dark:text-white font-tabular shrink-0">
                            {subj.hours}h ({subj.percentage}%)
                          </span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800/80 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${subj.percentage}%` }}
                            transition={{ duration: 0.8, ease: 'easeOut' }}
                            style={{ backgroundColor: subj.color }}
                            className="h-full rounded-full"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-purple-500/15">
                <p className="text-[11px] text-slate-600 dark:text-slate-400 flex items-start gap-1.5">
                  <Info className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400 shrink-0 mt-0.5" />
                  <span>
                    Syllabus covered: {data?.syllabus?.completed ?? 0} of {data?.syllabus?.total ?? 0} topics.
                  </span>
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

