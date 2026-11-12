import React, { useMemo, useState } from 'react';
import { CalendarClock, Video, Star, StickyNote } from 'lucide-react';
import { useApp } from '../../student/context/AppContext';
import { motion } from 'motion/react';
import { StatusBadge, Modal, avatarOf, rupees, whenLabel, canJoinNow } from '../../student/components/SessionParts';

// Paid sessions booked by students. Bookings are confirmed automatically when the student pays, so there is
// nothing to approve: the mentor joins, cancels if needed, marks the session complete and writes notes.
export const SessionRequestsView = () => {
  const { sessions, sessionsLoaded, cancelSession, completeSession, saveSessionNotes, joinSession } = useApp();
  const [busyId, setBusyId] = useState(null);
  const [notesFor, setNotesFor] = useState(null);
  const [notesText, setNotesText] = useState('');
  const [notesShared, setNotesShared] = useState(true);
  const [saving, setSaving] = useState(false);

  const run = async (id, fn) => {
    setBusyId(id);
    await fn();
    setBusyId(null);
  };

  const upcoming = useMemo(
    () => sessions.filter(s => s.status === 'CONFIRMED').sort((a, b) => new Date(a.startAt) - new Date(b.startAt)),
    [sessions]
  );
  const past = useMemo(() => sessions.filter(s => !['CONFIRMED', 'LOCKED'].includes(s.status)), [sessions]);

  const join = id =>
    run(id, async () => {
      const link = await joinSession(id);
      if (link) window.open(link, '_blank', 'noopener');
    });

  const cancel = b => {
    const reason = window.prompt('Reason for cancelling (the student sees this and is refunded in full):');
    if (reason === null) return;
    run(b.id, () => cancelSession(b.id, reason.trim() || undefined));
  };

  const complete = b => {
    if (!window.confirm('Mark this session as completed?')) return;
    run(b.id, () => completeSession(b.id));
  };

  const openNotes = b => {
    setNotesFor(b);
    setNotesText(b.mentorNotes || '');
    setNotesShared(b.mentorNotesShared ?? true);
  };
  const saveNotes = async () => {
    if (!notesText.trim()) return;
    setSaving(true);
    const ok = await saveSessionNotes(notesFor.id, notesText.trim(), notesShared);
    setSaving(false);
    if (ok) setNotesFor(null);
  };

  const Row = ({ b }) => {
    const busy = busyId === b.id;
    return (
      <div className="glass-panel rounded-2xl p-4 border border-slate-200 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/40 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <img src={avatarOf(b.student.name, b.student.avatar)} alt={b.student.name} className="w-11 h-11 rounded-full object-cover ring-2 ring-purple-500/30 shrink-0" />
            <div className="space-y-0.5 min-w-0">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">{b.student.name}</h4>
              <p className="text-[11px] text-purple-700 dark:text-purple-300 font-bold">
                {whenLabel(b)} · {b.durationMinutes} min · {rupees(b.price)}
              </p>
              <p className="text-xs text-slate-800 dark:text-slate-200 font-semibold">Agenda: {b.topic}</p>
              {b.studentNotes && <p className="text-[11px] text-slate-600 dark:text-slate-400 italic whitespace-pre-line">"{b.studentNotes}"</p>}
            </div>
          </div>
          <StatusBadge status={b.status} />
        </div>

        {b.status === 'CONFIRMED' && (
          <div className="flex items-center gap-2 flex-wrap">
            {canJoinNow(b) && !b.meetLinkPending ? (
              <button disabled={busy} onClick={() => join(b.id)} className="px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-60 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-purple-600/30">
                <Video className="w-4 h-4" /> Join session
              </button>
            ) : (
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                {b.meetLinkPending ? 'Meet link is being created.' : 'Join opens 10 minutes before the start.'}
              </span>
            )}
            <button disabled={busy} onClick={() => complete(b)} className="px-3 py-2 bg-emerald-100 dark:bg-emerald-600/30 hover:bg-emerald-200 dark:hover:bg-emerald-600/50 disabled:opacity-60 text-emerald-800 dark:text-emerald-300 rounded-xl text-xs font-bold">
              Mark Completed
            </button>
            <button disabled={busy} onClick={() => cancel(b)} className="px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 disabled:opacity-60">
              Cancel &amp; refund
            </button>
          </div>
        )}

        {['COMPLETED', 'CLOSED'].includes(b.status) && (
          <div className="space-y-2">
            {b.review && (
              <p className="text-[11px] text-slate-600 dark:text-slate-400 flex items-center gap-1">
                Student rated <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> {b.review.rating}/5{b.review.comment ? ` — "${b.review.comment}"` : ''}
              </p>
            )}
            {b.mentorNotes && (
              <p className="text-[11px] text-slate-600 dark:text-slate-400 italic whitespace-pre-line">
                Your notes ({b.mentorNotesShared ? 'shared with student' : 'private'}): {b.mentorNotes}
              </p>
            )}
            {b.status === 'COMPLETED' || b.status === 'CLOSED' ? (
              <button onClick={() => openNotes(b)} className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold flex items-center gap-1.5">
                <StickyNote className="w-3.5 h-3.5" /> {b.mentorNotes ? 'Edit session notes' : 'Add session notes'}
              </button>
            ) : null}
          </div>
        )}

        {b.status === 'CANCELLED' && (
          <p className="text-[11px] text-rose-600 dark:text-rose-400">
            Cancelled by {b.cancelledBy === 'MENTOR' ? 'you' : 'the student'}{b.cancelReason ? `: ${b.cancelReason}` : ''}.
          </p>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6 pb-20 md:pb-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-purple-500/20"
      >
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">Sessions &amp; Schedule</h1>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
          Students pay when they book, so every session here is already confirmed. Join from here when it starts, then add notes afterwards.
        </p>
      </motion.div>

      <div className="space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-200 flex items-center gap-2">
          <CalendarClock className="w-4 h-4 text-purple-600 dark:text-purple-400" />
          <span>Upcoming sessions ({upcoming.length})</span>
        </h3>
        {!sessionsLoaded ? (
          <div className="glass-panel rounded-2xl p-8 text-center text-xs text-slate-500">Loading sessions…</div>
        ) : upcoming.length === 0 ? (
          <div className="glass-panel rounded-2xl p-8 text-center text-xs text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-800">
            No upcoming sessions. Make sure your prices, availability and Google account are set up on the Availability page.
          </div>
        ) : (
          <div className="space-y-3">{upcoming.map(b => <Row key={b.id} b={b} />)}</div>
        )}
      </div>

      <div className="space-y-4 pt-2">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-200">Past &amp; cancelled ({past.length})</h3>
        {past.length === 0 ? <p className="text-xs text-slate-500">Nothing here yet.</p> : <div className="space-y-3">{past.map(b => <Row key={b.id} b={b} />)}</div>}
      </div>

      {notesFor && (
        <Modal onClose={() => setNotesFor(null)}>
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">Session notes</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 mb-3">{notesFor.student.name} · {whenLabel(notesFor)}</p>
          <textarea
            rows={6}
            value={notesText}
            maxLength={5000}
            onChange={e => setNotesText(e.target.value)}
            placeholder="Key observations, advice and follow-ups…"
            className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
          />
          <label className="flex items-center gap-2 mt-3 text-xs text-slate-700 dark:text-slate-300">
            <input type="checkbox" checked={notesShared} onChange={e => setNotesShared(e.target.checked)} className="accent-purple-600" />
            Share these notes with the student
          </label>
          <div className="flex justify-end gap-2 mt-4">
            <button onClick={() => setNotesFor(null)} className="px-4 py-2 text-xs font-medium text-slate-500">Cancel</button>
            <button onClick={saveNotes} disabled={saving || !notesText.trim()} className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-60 text-white text-xs font-bold">
              {saving ? 'Saving…' : 'Save notes'}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
};
