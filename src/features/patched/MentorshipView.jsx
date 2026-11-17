import React, { useEffect, useMemo, useState } from 'react';
import { Calendar, Clock, Star, Video, MessageSquare, Loader2, ShieldCheck, Timer, IndianRupee } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { motion } from 'motion/react';
import { toLocalISODate, addDays } from '../utils/dateUtils';
import { sessionsApi } from '../../../services/api/bookings';
import { MentorCategoryFilter } from '../components/MentorCategoryFilter';
import { useFilteredMentors } from '../hooks/useFilteredMentors';
import { getCategoryFilter, setCategoryFilter, peekBookingTarget, clearBookingTarget, setProfileTarget } from '../utils/mentorNav';
import {
  StatusBadge, LockCountdown, Modal, StarPicker, avatarOf, rupees, whenLabel, canJoinNow
} from '../components/SessionParts';

const field =
  'w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500';

export const MentorshipView = () => {
  const {
    mentors, sessions, sessionsLoaded, reloadSessions, lockSession, paySession, cancelSession, reviewSession,
    joinSession, addToast, setActiveTab
  } = useApp();

  // Category filter (server-side). With no filter the list is exactly what it was before: `mentors` from context.
  const [catKeys, setCatKeys] = useState(getCategoryFilter);
  const changeCats = keys => {
    setCatKeys(keys);
    setCategoryFilter(keys);
  };
  const filtered = useFilteredMentors(catKeys);
  const listed = catKeys.length ? filtered.items : mentors;

  // "Book now" on a mentor's public profile opens this screen with that mentor selected.
  const [bookingTarget] = useState(peekBookingTarget);
  useEffect(() => {
    if (bookingTarget) clearBookingTarget();
  }, [bookingTarget]);

  const [mentorId, setMentorId] = useState(bookingTarget?.userId || null); // mentor USER id
  const pool = [...listed, ...mentors, ...(bookingTarget ? [bookingTarget] : [])];
  const mentor = pool.find(m => m.userId === mentorId) || listed[0] || mentors[0];
  useEffect(() => {
    if (!mentorId && listed[0]) setMentorId(listed[0].userId);
  }, [listed, mentorId]);

  // 1. what the mentor offers
  const [options, setOptions] = useState(null);
  const [optionsLoading, setOptionsLoading] = useState(false);
  const [duration, setDuration] = useState(null);
  useEffect(() => {
    if (!mentor) return undefined;
    let alive = true;
    setOptions(null);
    setDuration(null);
    setOptionsLoading(true);
    sessionsApi
      .getOptions(mentor.userId)
      .then(o => {
        if (!alive) return;
        setOptions(o);
        if (o?.durations?.length) setDuration(o.durations[0].durationMinutes);
      })
      .catch(() => alive && setOptions({ bookable: false, durations: [] }))
      .finally(() => alive && setOptionsLoading(false));
    return () => {
      alive = false;
    };
  }, [mentor?.userId]); // eslint-disable-line react-hooks/exhaustive-deps

  // 2. date and time
  const today = toLocalISODate();
  const [date, setDate] = useState(() => addDays(toLocalISODate(), 1));
  const [slots, setSlots] = useState([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [slotError, setSlotError] = useState('');
  const [startTime, setStartTime] = useState('');
  useEffect(() => {
    if (!mentor || !duration || !date) return undefined;
    let alive = true;
    setSlotsLoading(true);
    setSlotError('');
    setStartTime('');
    sessionsApi
      .getSlots(mentor.userId, date, duration)
      .then(list => alive && setSlots(Array.isArray(list) ? list : []))
      .catch(err => {
        if (!alive) return;
        setSlots([]);
        setSlotError(err?.response?.data?.error?.message || 'Could not load time slots.');
      })
      .finally(() => alive && setSlotsLoading(false));
    return () => {
      alive = false;
    };
  }, [mentor?.userId, duration, date]); // eslint-disable-line react-hooks/exhaustive-deps

  const [topic, setTopic] = useState('');
  const [notes, setNotes] = useState('');
  const [reserving, setReserving] = useState(false);

  // 3. summary + payment (a LOCKED booking held for 10 minutes)
  const [held, setHeld] = useState(null);
  const [paying, setPaying] = useState(false);
  const liveHeld = held && sessions.find(s => s.id === held.id) || held;

  const price = options?.durations?.find(d => d.durationMinutes === duration)?.price;

  const reserve = async e => {
    e.preventDefault();
    if (!mentor || !duration || !startTime || !topic.trim() || reserving) return;
    setReserving(true);
    const booking = await lockSession({
      mentorId: mentor.userId,
      durationMinutes: duration,
      date,
      startTime,
      topic: topic.trim(),
      ...(notes.trim() ? { studentNotes: notes.trim() } : {})
    });
    setReserving(false);
    if (booking) setHeld(booking);
    else {
      // The slot was probably taken a moment ago: refresh the list.
      sessionsApi.getSlots(mentor.userId, date, duration).then(setSlots).catch(() => {});
    }
  };

  const pay = async () => {
    if (!liveHeld || paying) return;
    setPaying(true);
    const result = await paySession(liveHeld);
    setPaying(false);
    if (result === 'paid') {
      setHeld(null);
      setTopic('');
      setNotes('');
      setStartTime('');
    }
    if (result === 'expired') setHeld(null);
  };

  const release = async () => {
    if (!liveHeld) return;
    await cancelSession(liveHeld.id);
    setHeld(null);
  };

  const onLockExpired = () => {
    if (!held) return;
    setHeld(null);
    addToast({ title: 'Reservation expired', message: 'The 10 minutes ran out. Please pick the slot again.', type: 'error', duration: 5000 });
    reloadSessions();
  };

  // sessions list
  const [busyId, setBusyId] = useState(null);
  const [reviewing, setReviewing] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const act = async (id, fn) => {
    setBusyId(id);
    await fn();
    setBusyId(null);
  };
  const join = id => act(id, async () => {
    const link = await joinSession(id);
    if (link) window.open(link, '_blank', 'noopener');
  });
  const submitReview = async () => {
    const ok = await reviewSession(reviewing.id, rating, comment.trim() || undefined);
    if (ok) {
      setReviewing(null);
      setRating(5);
      setComment('');
    }
  };

  const upcoming = useMemo(
    () => sessions.filter(s => s.status === 'CONFIRMED' || s.status === 'LOCKED'),
    [sessions]
  );
  const past = useMemo(
    () => sessions.filter(s => !['CONFIRMED', 'LOCKED'].includes(s.status)),
    [sessions]
  );

  const maxDate = addDays(today, 90);
  const bookable = options?.bookable;

  const SessionRow = ({ b }) => {
    const busy = busyId === b.id;
    return (
      <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-2.5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <img src={avatarOf(b.mentor.name, b.mentor.avatar)} alt={b.mentor.name} className="w-10 h-10 rounded-full object-cover shrink-0" />
            <div className="min-w-0">
              <h4 className="text-xs font-bold text-slate-900 dark:text-white">{b.mentor.name}</h4>
              <p className="text-[11px] text-purple-700 dark:text-purple-300 font-semibold truncate">{b.topic}</p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">
                {whenLabel(b)} · {b.durationMinutes} min · {rupees(b.price)}
              </p>
            </div>
          </div>
          <StatusBadge status={b.status} />
        </div>

        {b.status === 'LOCKED' && (
          <div className="flex items-center justify-between gap-2 text-[11px]">
            <span className="text-slate-600 dark:text-slate-400 flex items-center gap-1">
              <Timer className="w-3.5 h-3.5" /> Held for <LockCountdown lockExpiresAt={b.lockExpiresAt} onExpire={reloadSessions} />
            </span>
            <div className="flex gap-2">
              <button
                disabled={busy}
                onClick={() => act(b.id, async () => { await paySession(b); })}
                className="px-3 py-1 rounded-lg bg-purple-600 hover:bg-purple-500 disabled:opacity-60 text-white font-bold"
              >
                Pay {rupees(b.price)}
              </button>
              <button disabled={busy} onClick={() => act(b.id, () => cancelSession(b.id))} className="px-3 py-1 rounded-lg text-rose-600 dark:text-rose-400 font-semibold disabled:opacity-60">
                Release
              </button>
            </div>
          </div>
        )}

        {b.status === 'CONFIRMED' && (
          <div className="flex items-center gap-2 flex-wrap">
            {b.meetLinkPending ? (
              <span className="text-[11px] text-slate-500">Your meeting link is being prepared.</span>
            ) : canJoinNow(b) ? (
              <button disabled={busy} onClick={() => join(b.id)} className="px-3 py-1 rounded-lg bg-purple-600 hover:bg-purple-500 disabled:opacity-60 text-white text-[11px] font-bold flex items-center gap-1">
                <Video className="w-3 h-3" /> Join session
              </button>
            ) : (
              <span className="text-[11px] text-slate-500">The join button opens 10 minutes before the start.</span>
            )}
            <button
              disabled={busy}
              onClick={() => {
                if (window.confirm('Cancel this session? Cancellations less than 24 hours before the start are not refunded.')) {
                  act(b.id, () => cancelSession(b.id));
                }
              }}
              className="px-3 py-1 rounded-lg text-[11px] font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 disabled:opacity-60"
            >
              Cancel
            </button>
          </div>
        )}

        {b.status === 'CANCELLED' && (
          <p className="text-[11px] text-rose-600 dark:text-rose-400">
            Cancelled by {b.cancelledBy === 'MENTOR' ? 'the mentor' : 'you'}
            {b.cancelReason ? `: ${b.cancelReason}` : ''}. Any eligible refund goes back to your original payment method.
          </p>
        )}

        {b.mentorNotes && (
          <p className="text-[11px] text-slate-600 dark:text-slate-400 italic">Mentor notes: {b.mentorNotes}</p>
        )}

        {['COMPLETED', 'CLOSED'].includes(b.status) &&
          (b.review ? (
            <p className="text-[11px] text-slate-600 dark:text-slate-400 flex items-center gap-1">
              Your rating: <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> {b.review.rating}/5
            </p>
          ) : (
            <button onClick={() => setReviewing(b)} className="px-3 py-1 rounded-lg bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 text-[11px] font-bold">
              Rate this session
            </button>
          ))}
      </div>
    );
  };

  return (
    <div className="space-y-6 pb-20 md:pb-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-purple-500/20 flex flex-col md:flex-row md:items-center justify-between gap-6"
      >
        <div>
          <span className="text-xs bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 font-bold px-2 py-0.5 rounded-full border border-purple-200 dark:border-purple-500/30">
            1-on-1 Human Accountability
          </span>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">UPSC Mentorship Desk & Bookings</h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 max-w-xl">
            Pick a mentor, a session length and a time. Pay securely and your session is confirmed instantly, with a Google Meet link.
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-purple-50/80 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-500/30 shrink-0 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold tracking-wider text-purple-700 dark:text-purple-300">How it works</p>
            <p className="text-xs font-bold text-slate-900 dark:text-white mt-0.5">Slot held 10 min while you pay</p>
            <p className="text-[10px] text-slate-500 dark:text-slate-400">Full refund if cancelled 24h+ before</p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Mentors */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-200">Choose a Mentor</h3>
          <MentorCategoryFilter value={catKeys} onChange={changeCats} total={filtered.total} loading={filtered.loading} />
          {!catKeys.length && mentors.length === 0 && <p className="text-xs text-slate-500">No mentors are available yet.</p>}
          {catKeys.length > 0 && filtered.loading && <p className="text-xs text-slate-500 flex items-center gap-2"><Loader2 className="w-3.5 h-3.5 animate-spin" /> Finding mentors…</p>}
          {catKeys.length > 0 && !filtered.loading && !filtered.error && listed.length === 0 && (
            <div className="p-6 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 text-center space-y-2">
              <p className="text-xs text-slate-600 dark:text-slate-400">No mentors match these categories yet.</p>
              <button type="button" onClick={() => changeCats([])} className="text-xs font-bold text-purple-700 dark:text-purple-300">Reset filters</button>
            </div>
          )}
          {catKeys.length > 0 && filtered.error && <p className="text-xs text-rose-600 dark:text-rose-400">{filtered.error}</p>}
          <div className="space-y-3">
            {listed.map(m => {
              const isSelected = mentor && m.userId === mentor.userId;
              return (
                <div
                  key={m.userId}
                  onClick={() => !held && setMentorId(m.userId)}
                  className={`p-4 rounded-2xl border transition-all ${held ? 'cursor-not-allowed opacity-70' : 'cursor-pointer'} ${
                    isSelected
                      ? 'bg-purple-50/90 dark:bg-purple-950/40 border-purple-600 dark:border-purple-500 shadow-lg shadow-purple-600/15'
                      : 'bg-white/80 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 hover:border-purple-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <img src={m.avatar} alt={m.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-purple-500/30" />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs sm:text-sm font-bold truncate text-slate-900 dark:text-white">{m.name}</h4>
                      <p className="text-[11px] text-purple-700 dark:text-purple-300 font-semibold truncate">
                        {m.title} {m.rankOrService && `· ${m.rankOrService}`}
                      </p>
                      <div className="flex items-center gap-2 mt-1 text-[10px] text-slate-500 dark:text-slate-400">
                        <span className="flex items-center gap-0.5 text-amber-500 font-bold">
                          <Star className="w-3 h-3 fill-amber-500" /> {m.rating}
                        </span>
                        <span>·</span>
                        <span>{m.totalSessionsConducted}+ sessions</span>
                        <span>·</span>
                        <button
                          type="button"
                          onClick={e => {
                            e.stopPropagation();
                            if (held) return;
                            setProfileTarget(m.userId, m);
                            setActiveTab('mentor_profile');
                          }}
                          className="font-bold text-purple-700 dark:text-purple-300 hover:underline"
                        >
                          View profile
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          {catKeys.length > 0 && filtered.hasMore && (
            <button type="button" onClick={filtered.loadMore} disabled={filtered.loadingMore} className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 disabled:opacity-60">
              {filtered.loadingMore ? 'Loading…' : 'Load more mentors'}
            </button>
          )}
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-purple-500/15">
            {mentor && (
              <div className="flex items-center gap-4 pb-6 border-b border-slate-200/80 dark:border-slate-800 mb-6">
                <img src={mentor.avatar} alt={mentor.name} className="w-16 h-16 rounded-2xl object-cover ring-2 ring-purple-500/30 shadow-md" />
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">{mentor.name}</h3>
                  <p className="text-xs text-purple-700 dark:text-purple-300 font-bold">
                    {mentor.title} {mentor.rankOrService && `· ${mentor.rankOrService}`} · {mentor.subjects?.join(', ') || 'General Studies'}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 max-w-lg leading-relaxed">{mentor.bio}</p>
                </div>
              </div>
            )}

            {optionsLoading ? (
              <p className="text-xs text-slate-500 flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin" /> Loading session options…</p>
            ) : !bookable ? (
              <p className="text-xs text-slate-600 dark:text-slate-400">
                This mentor is not taking paid bookings yet (prices or the meeting calendar are not set up). Please choose another mentor.
              </p>
            ) : liveHeld && liveHeld.status === 'LOCKED' ? (
              /* Booking summary + pay */
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">Booking summary</h3>
                  <span className="text-[11px] text-slate-600 dark:text-slate-400 flex items-center gap-1">
                    <Timer className="w-3.5 h-3.5" /> Slot held for <LockCountdown lockExpiresAt={liveHeld.lockExpiresAt} onExpire={onLockExpired} />
                  </span>
                </div>
                <dl className="grid grid-cols-2 gap-3 text-xs">
                  {[
                    ['Mentor', liveHeld.mentor.name],
                    ['Duration', `${liveHeld.durationMinutes} minutes`],
                    ['When', whenLabel(liveHeld)],
                    ['Topic', liveHeld.topic]
                  ].map(([k, v]) => (
                    <div key={k} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
                      <dt className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">{k}</dt>
                      <dd className="font-bold text-slate-900 dark:text-white mt-0.5 break-words">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="flex items-center justify-between p-3 rounded-xl bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-500/20">
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Total payable</span>
                  <span className="text-lg font-black text-slate-900 dark:text-white font-tabular">{rupees(liveHeld.price)}</span>
                </div>
                <div className="flex gap-2">
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={pay}
                    disabled={paying}
                    className="flex-1 disabled:opacity-60 py-3 rounded-2xl bg-gradient-to-r from-[#8257F5] to-[#5B35D5] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-purple-600/30"
                  >
                    {paying ? <Loader2 className="w-4 h-4 animate-spin" /> : <IndianRupee className="w-4 h-4" />}
                    <span>{paying ? 'Processing…' : `Pay ${rupees(liveHeld.price)} securely`}</span>
                  </motion.button>
                  <button onClick={release} disabled={paying} className="px-4 rounded-2xl text-xs font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 disabled:opacity-60">
                    Change slot
                  </button>
                </div>
              </div>
            ) : (
              /* Choose duration, date, time */
              <form onSubmit={reserve} className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-2 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" /> Session length
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {options.durations.map(d => (
                      <button
                        type="button"
                        key={d.durationMinutes}
                        onClick={() => setDuration(d.durationMinutes)}
                        className={`p-3 rounded-xl border text-left transition-all ${
                          duration === d.durationMinutes
                            ? 'bg-purple-600 border-purple-500 text-white shadow-md shadow-purple-600/30'
                            : 'bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-purple-400'
                        }`}
                      >
                        <span className="block text-sm font-black">{d.durationMinutes} min</span>
                        <span className="block text-[11px] font-semibold opacity-90">{rupees(d.price)}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1.5 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" /> Date
                  </label>
                  <input type="date" value={date} min={today} max={maxDate} onChange={e => setDate(e.target.value)} className={field} required />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-2">Available times (IST)</label>
                  {slotsLoading ? (
                    <p className="text-xs text-slate-500 flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin" /> Checking availability…</p>
                  ) : slotError ? (
                    <p className="text-xs text-rose-600 dark:text-rose-400">{slotError}</p>
                  ) : slots.length === 0 ? (
                    <p className="text-xs text-slate-500 dark:text-slate-400">No free {duration}-minute slots on this date. Try another day or a shorter session.</p>
                  ) : (
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {slots.map(s => (
                        <button
                          type="button"
                          key={s.startTime}
                          onClick={() => setStartTime(s.startTime)}
                          className={`py-2 rounded-xl border text-xs font-bold transition-all ${
                            startTime === s.startTime
                              ? 'bg-purple-600 border-purple-500 text-white shadow-md shadow-purple-600/30'
                              : 'bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-purple-400'
                          }`}
                        >
                          {s.startTime}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1.5 flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" /> Primary discussion topic
                  </label>
                  <input
                    type="text"
                    value={topic}
                    maxLength={200}
                    onChange={e => setTopic(e.target.value)}
                    placeholder="e.g. GS3 Economy answer evaluation & timetable calibration"
                    className={field}
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1.5">Questions / blockers (optional)</label>
                  <textarea
                    rows={3}
                    value={notes}
                    maxLength={2000}
                    onChange={e => setNotes(e.target.value)}
                    placeholder="1. How do I improve introductions in 10-markers?"
                    className={`${field} p-3 leading-relaxed`}
                  />
                </div>

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={reserving || !startTime || !topic.trim()}
                  className="w-full disabled:opacity-60 disabled:cursor-not-allowed py-3 rounded-2xl bg-gradient-to-r from-[#8257F5] to-[#5B35D5] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-purple-600/30"
                >
                  {reserving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Video className="w-4 h-4" />}
                  <span>{reserving ? 'Reserving…' : `Reserve slot${price != null ? ` · ${rupees(price)}` : ''}`}</span>
                </motion.button>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 text-center">
                  We hold the slot for 10 minutes while you pay. Nothing is charged until you confirm payment.
                </p>
              </form>
            )}
          </div>

          <div className="glass-panel rounded-3xl p-6 border border-slate-200/90 dark:border-purple-500/15 space-y-5">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Upcoming sessions</h3>
            {!sessionsLoaded ? (
              <p className="text-xs text-slate-500">Loading…</p>
            ) : upcoming.length === 0 ? (
              <p className="text-xs text-slate-500">No upcoming sessions.</p>
            ) : (
              <div className="space-y-3">{upcoming.map(b => <SessionRow key={b.id} b={b} />)}</div>
            )}

            <h3 className="text-sm font-bold text-slate-900 dark:text-white pt-2">Past sessions</h3>
            {past.length === 0 ? (
              <p className="text-xs text-slate-500">Nothing here yet.</p>
            ) : (
              <div className="space-y-3">{past.map(b => <SessionRow key={b.id} b={b} />)}</div>
            )}
          </div>
        </div>
      </div>

      {reviewing && (
        <Modal onClose={() => setReviewing(null)}>
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">Rate your session</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">with {reviewing.mentor.name} · {whenLabel(reviewing)}</p>
          <StarPicker value={rating} onChange={setRating} />
          <textarea
            rows={3}
            value={comment}
            maxLength={2000}
            onChange={e => setComment(e.target.value)}
            placeholder="What went well? (optional)"
            className={`${field} p-3 mt-4`}
          />
          <div className="flex justify-end gap-2 mt-4">
            <button onClick={() => setReviewing(null)} className="px-4 py-2 text-xs font-medium text-slate-500">Cancel</button>
            <button onClick={submitReview} className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold">
              Submit review
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
};
