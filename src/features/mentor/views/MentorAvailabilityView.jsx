import React, { useEffect, useState } from 'react';
import { Clock, Trash2, CheckCircle2, Video, IndianRupee, Loader2, AlertTriangle } from 'lucide-react';
import { sessionsApi, googleApi } from '../../../services/api/bookings';
import { useApp } from '../../student/context/AppContext';
import { motion } from 'motion/react';
import { notify } from '../../../shared/notify';
import { FieldError, FormAlert } from '../../../shared/FieldError';
const DURATIONS = [30, 45, 60, 90];
const apiErr = (err, fallback) => err?.response?.data?.error?.message || fallback;

/** Connect the mentor's Google account: Meet links for paid sessions are created on it. */
const GoogleCard = () => {
  const { addToast } = useApp();
  const [status, setStatus] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = () => googleApi.status().then(setStatus).catch(() => setStatus({ connected: false }));
  useEffect(() => {
    load();
    // Google sends the mentor back here as /mentor/availability?google=connected|denied|error
    const result = new URLSearchParams(window.location.search).get('google');
    if (result) {
      addToast({
        title: result === 'connected' ? 'Google account connected' : 'Google was not connected',
        message: result === 'connected' ? 'Meet links will be created for your paid sessions.' : result === 'denied' ? 'You declined access.' : 'Something went wrong. Please try again.',
        // Declining is the user's own choice, so it is a warning, not a red error.
        type: result === 'connected' ? 'success' : result === 'denied' ? 'warning' : 'error',
        duration: 5000
      });
      window.history.replaceState({}, '', window.location.pathname);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const connect = async () => {
    setBusy(true);
    try {
      const url = await googleApi.connectUrl();
      if (url) {
        window.location.assign(url);
      } else {
        setBusy(false);
        addToast({ title: 'Connection failed', message: 'No authorization URL returned.', type: 'error' });
      }
    } catch (err) {
      addToast({ title: 'Could not start Google sign-in', message: apiErr(err, 'Please try again.'), type: 'error', duration: 5000 });
      setBusy(false);
    }
  };
  const disconnect = async () => {
    const confirmed = await notify.confirm({
      title: 'Disconnect Google?',
      text: 'Students will not be able to book you until you reconnect.',
      confirmText: 'Yes, disconnect',
      danger: true
    });
    if (!confirmed) return;
    setBusy(true);
    try {
      await googleApi.disconnect();
      addToast({ title: 'Google disconnected', message: 'Meet integration disabled.', type: 'success', duration: 4000 });
      await load();
    } catch (err) {
      addToast({ title: 'Could not disconnect', message: apiErr(err, 'Please try again.'), type: 'error', duration: 5000 });
    }
    setBusy(false);
  };

  const ok = status?.connected && !status?.needsReconnect;
  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-purple-500/15 space-y-3">
      <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
        <Video className="w-4 h-4 text-purple-600 dark:text-purple-400" /> Google Meet calendar
      </h2>
      {!status ? (
        <p className="text-xs text-slate-500">Checking…</p>
      ) : ok ? (
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <p className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" /> Connected{status.googleEmail ? ` as ${status.googleEmail}` : ''}
          </p>
          <button onClick={disconnect} disabled={busy} className="text-xs font-semibold text-rose-600 dark:text-rose-400 disabled:opacity-60">Disconnect</button>
        </div>
      ) : (
        <div className="space-y-3">
          <p className="text-xs text-amber-700 dark:text-amber-300 flex items-start gap-1.5">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            {status.needsReconnect
              ? 'Your Google connection expired. Reconnect to keep receiving bookings.'
              : 'Connect your Google account so Meet links can be created for paid sessions. Students cannot book you until this is done.'}
          </p>
          <button onClick={connect} disabled={busy} className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-60 text-white text-xs font-bold shadow-md shadow-purple-600/30">
            {busy ? 'Opening Google…' : status.needsReconnect ? 'Reconnect Google' : 'Connect Google'}
          </button>
        </div>
      )}
    </div>
  );
};

/** Price per session length. The mentor chooses which lengths to offer. */
const PricingCard = () => {
  const { addToast } = useApp();
  const [rows, setRows] = useState(null);
  const [saving, setSaving] = useState(false);
  // `formError`: nothing switched on. `rowErrors`: a switched-on length with no price.
  const [formError, setFormError] = useState('');
  const [rowErrors, setRowErrors] = useState({});

  useEffect(() => {
    sessionsApi
      .getMyPricing()
      .then(res =>
        setRows(
          DURATIONS.map(d => {
            const r = res?.durations?.find(x => x.durationMinutes === d);
            return { durationMinutes: d, price: r?.price ?? '', isActive: !!r?.isActive };
          })
        )
      )
      .catch(() => setRows(DURATIONS.map(d => ({ durationMinutes: d, price: '', isActive: false }))));
  }, []);

  const update = (d, patch) => {
    setRows(list => list.map(r => (r.durationMinutes === d ? { ...r, ...patch } : r)));
    setRowErrors(prev => (prev[d] ? { ...prev, [d]: undefined } : prev));
    setFormError('');
  };

  const save = async e => {
    e.preventDefault();
    const active = rows.filter(r => r.isActive);
    setFormError('');
    setRowErrors({});
    if (active.length === 0) {
      setFormError('Switch on at least one session length and set its price.');
      return;
    }
    const missing = active.filter(r => !(Number(r.price) > 0));
    if (missing.length) {
      setRowErrors(Object.fromEntries(missing.map(r => [r.durationMinutes, 'Enter a price above ₹0.'])));
      document.getElementById(`price-${missing[0].durationMinutes}`)?.focus();
      return;
    }
    setSaving(true);
    try {
      await sessionsApi.saveMyPricing(rows.map(r => ({ durationMinutes: r.durationMinutes, price: Number(r.price) || 0, isActive: !!r.isActive })));
      addToast({ title: 'Prices saved', message: 'Students will see your updated prices.', type: 'success', duration: 3000 });
    } catch (err) {
      addToast({ title: 'Could not save prices', message: apiErr(err, 'Please try again.'), type: 'error', duration: 5000 });
    }
    setSaving(false);
  };

  return (
    <form onSubmit={save} className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-purple-500/15 space-y-4">
      <div>
        <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <IndianRupee className="w-4 h-4 text-purple-600 dark:text-purple-400" /> Session prices
        </h2>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Choose which lengths you offer and set a price for each.</p>
      </div>
      {!rows ? (
        <p className="text-xs text-slate-500 flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin" /> Loading…</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {rows.map(r => (
            <div key={r.durationMinutes}>
            <div className={`p-3.5 rounded-2xl border flex items-center gap-3 ${rowErrors[r.durationMinutes] ? 'border-rose-400' : r.isActive ? 'border-purple-400 bg-purple-50/70 dark:bg-purple-950/30' : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40'}`}>
              <input type="checkbox" checked={r.isActive} onChange={e => update(r.durationMinutes, { isActive: e.target.checked })} className="w-4 h-4 accent-purple-600" aria-label={`Offer ${r.durationMinutes} minutes`} />
              <span className="text-xs font-bold text-slate-900 dark:text-white w-16">{r.durationMinutes} min</span>
              <span className="text-xs font-bold text-purple-600 dark:text-purple-400">₹</span>
              <input
                id={`price-${r.durationMinutes}`}
                type="number"
                min="1"
                step="1"
                aria-invalid={rowErrors[r.durationMinutes] ? true : undefined}
                aria-describedby={rowErrors[r.durationMinutes] ? `price-${r.durationMinutes}-error` : undefined}
                disabled={!r.isActive}
                value={r.price}
                onChange={e => update(r.durationMinutes, { price: e.target.value })}
                placeholder="Price"
                className="w-full bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500 disabled:opacity-50 font-bold"
              />
            </div>
            <FieldError id={`price-${r.durationMinutes}-error`} message={rowErrors[r.durationMinutes]} />
            </div>
          ))}
        </div>
      )}
      <FormAlert message={formError} />
      <div className="flex justify-end">
        <button type="submit" disabled={saving || !rows} className="disabled:opacity-60 px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-md shadow-purple-600/30">
          {saving ? 'Saving…' : 'Save Prices'}
        </button>
      </div>
    </form>
  );
};

const AvailabilityForm = () => {
  const { myAvailability, saveMentorAvailability, addToast } = useApp();
  const [days, setDays] = useState(myAvailability.availableDays || []);
  const [slots, setSlots] = useState(myAvailability.availableSlots || []);
  const [newSlot, setNewSlot] = useState('');
  const [slotError, setSlotError] = useState('');
  const [hourlyRate, _setHourlyRate] = useState(myAvailability.hourlyRate ?? '');
  const [savedSuccess, setSavedSuccess] = useState(false);
  const allDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const toggleDay = d => {
    setDays(prev => (prev.includes(d) ? prev.filter(item => item !== d) : [...prev, d]));
  };
  const handleAddSlot = () => {
    const trimmed = newSlot.trim();
    if (!trimmed) return;
    // M-15: Provide explicit feedback on duplicate slot
    if (slots.includes(trimmed)) {
      setSlotError('This time window is already in your schedule.');
      return;
    }
    // M-07: Strict regex — validate real hours (00-23) and minutes (00-59)
    if (!/^([01]\d|2[0-3]):[0-5]\d\s*-\s*([01]\d|2[0-3]):[0-5]\d$/.test(trimmed)) {
      setSlotError('Use the format HH:MM - HH:MM, e.g. 18:30 - 19:15.');
      return;
    }
    setSlotError('');
    setSlots(prev => [...prev, trimmed]);
    setNewSlot('');
  };
  const handleRemoveSlot = s => {
    setSlots(prev => prev.filter(item => item !== s));
  };
  const [saving, setSaving] = useState(false);
  const handleSave = async e => {
    e.preventDefault();
    setSaving(true);
    const saved = await saveMentorAvailability({ availableDays: days, availableSlots: slots, hourlyRate: Number(hourlyRate) || 0 });
    setSaving(false);
    if (!saved) return; // the context already showed the error
    addToast({ title: 'Availability saved', message: 'Students will see your updated slots.', type: 'success', duration: 3000 });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };
  return (
    <div className="space-y-6 max-w-4xl pb-20 md:pb-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-purple-500/20"
      >
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <span>Mentor Availability & Booking Slots</span>
        </h1>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
          Set when you are free. Students book any 30, 45, 60 or 90 minute slot inside these windows.
        </p>
      </motion.div>

      <GoogleCard />
      <PricingCard />

      <form
        onSubmit={handleSave}
        className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-purple-500/15 space-y-6"
      >
        {/* Days selector */}
        <div>
          <label className="block text-xs font-bold text-slate-900 dark:text-white mb-2">
            Weekly Consultation Days
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {allDays.map(d => {
              const isActive = days.includes(d);
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => toggleDay(d)}
                  className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                    isActive
                      ? 'bg-purple-600 border-purple-500 text-white shadow-md shadow-purple-600/30'
                      : 'bg-slate-100 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {d}
                </button>
              );
            })}
          </div>
        </div>

        {/* Time slots */}
        <div>
          <label className="block text-xs font-bold text-slate-900 dark:text-white mb-2">
            Weekly Availability Windows (students pick start times inside these)
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
            {slots.map(s => (
              <div
                key={s}
                className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-800 dark:text-slate-200"
              >
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                  <span className="font-semibold">{s}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveSlot(s)}
                  className="text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 p-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              placeholder="e.g. 18:30 - 19:15"
              id="new-slot"
              value={newSlot}
              onChange={e => {
                setNewSlot(e.target.value);
                if (slotError) setSlotError('');
              }}
              onKeyDown={e => {
                // Enter adds the slot instead of submitting the whole form.
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddSlot();
                }
              }}
              aria-invalid={slotError ? true : undefined}
              aria-describedby={slotError ? 'new-slot-error' : undefined}
              className="flex-1 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-purple-500"
            />
            <button
              type="button"
              onClick={handleAddSlot}
              className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-purple-700 dark:text-purple-300 rounded-xl text-xs font-bold"
            >
              + Add Slot
            </button>
          </div>
          <FieldError id="new-slot-error" message={slotError} />
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-200/80 dark:border-purple-500/15">
          {savedSuccess ? (
            <span className="text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-1 font-bold">
              <CheckCircle2 className="w-4 h-4" /> Availability updated!
            </span>
          ) : (
            <span />
          )}

          <motion.button
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={saving}
            className="disabled:opacity-60 px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-md shadow-purple-600/30 transition-all"
          >
            {saving ? 'Saving…' : 'Save Availability'}
          </motion.button>
        </div>
      </form>
    </div>
  );
};

// The form copies its starting values from the database once, so wait until they have loaded.
export const MentorAvailabilityView = () => {
  const { scheduleLoaded } = useApp();
  if (!scheduleLoaded) {
    return <div className="p-8 text-xs text-slate-500 dark:text-slate-400">Loading your availability…</div>;
  }
  return <AvailabilityForm />;
};
