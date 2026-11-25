import React, { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import { motion } from 'motion/react';

export const STATUS_STYLE = {
  LOCKED: { label: 'Awaiting payment', cls: 'bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300' },
  CONFIRMED: { label: 'Confirmed', cls: 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300' },
  COMPLETED: { label: 'Completed', cls: 'bg-sky-100 dark:bg-sky-500/20 text-sky-800 dark:text-sky-300' },
  CLOSED: { label: 'Closed', cls: 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300' },
  EXPIRED: { label: 'Expired', cls: 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400' },
  CANCELLED: { label: 'Cancelled', cls: 'bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300' }
};

export const StatusBadge = ({ status }) => {
  const s = STATUS_STYLE[status] || STATUS_STYLE.CLOSED;
  return <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${s.cls}`}>{s.label}</span>;
};

export const rupees = n => '₹' + Number(n || 0).toLocaleString('en-IN');

export const avatarOf = (name, url) =>
  url || `https://ui-avatars.com/api/?background=4C3FBF&color=fff&name=${encodeURIComponent(name || 'User')}`;

// "12 Nov 2026 · 18:30 - 19:15 IST"
export const whenLabel = b => {
  if (!b.sessionDate && !b.startAt) return 'Date TBD';
  if (b.sessionDate) {
    const [y, m, d] = b.sessionDate.split('-').map(Number);
    const day = new Date(y, m - 1, d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    return `${day} · ${b.startTime} - ${b.endTime} IST`;
  }
  // Fallback: parse from ISO startAt timestamp (paid sessions)
  const dt = new Date(b.startAt);
  const day = dt.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  const st = dt.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false });
  const et = b.endAt ? new Date(b.endAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false }) : '';
  return `${day} · ${st}${et ? ' - ' + et : ''} IST`;
};

/** Seconds left until an ISO time, ticking every second. 0 when passed or no time. */
export const useCountdown = iso => {
  const calc = () => (iso ? Math.max(0, Math.floor((new Date(iso).getTime() - Date.now()) / 1000)) : 0);
  const [left, setLeft] = useState(calc);
  useEffect(() => {
    setLeft(calc());
    if (!iso) return undefined;
    const t = setInterval(() => setLeft(calc()), 1000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [iso]);
  return left;
};

export const fmtClock = secs => `${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`;

export const LockCountdown = ({ lockExpiresAt, onExpire }) => {
  const left = useCountdown(lockExpiresAt);
  useEffect(() => {
    if (lockExpiresAt && left === 0) onExpire?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left === 0]);
  return (
    <span className={`font-tabular font-bold ${left < 120 ? 'text-rose-600 dark:text-rose-400' : 'text-amber-700 dark:text-amber-300'}`}>
      {fmtClock(left)}
    </span>
  );
};

/** The join button is only active from 10 minutes before the start until 15 minutes after the end. */
export const canJoinNow = b => {
  if (b.status !== 'CONFIRMED') return false;
  const now = Date.now();
  return now >= new Date(b.startAt).getTime() - 10 * 60000 && now <= new Date(b.endAt).getTime() + 15 * 60000;
};

export const StarPicker = ({ value, onChange }) => (
  <div className="flex gap-1">
    {[1, 2, 3, 4, 5].map(n => (
      <button key={n} type="button" onClick={() => onChange(n)} aria-label={`${n} star${n > 1 ? 's' : ''}`}>
        <Star className={`w-6 h-6 ${n <= value ? 'fill-amber-400 text-amber-400' : 'text-slate-300 dark:text-slate-600'}`} />
      </button>
    ))}
  </div>
);

export const Modal = ({ children, onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md" onClick={onClose}>
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      onClick={e => e.stopPropagation()}
      className="glass-panel w-full max-w-md rounded-3xl p-6 bg-white dark:bg-[#0E1630] border border-slate-200 dark:border-purple-500/25"
    >
      {children}
    </motion.div>
  </div>
);
