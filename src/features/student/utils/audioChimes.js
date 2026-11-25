/**
 * Audio cue synthesizer for MentorSir notification toasts.
 * Uses Web Audio API without requiring external audio assets.
 */

// One shared AudioContext. Creating a new one for every toast (the old
// behaviour) is never released, and browsers cap how many can exist at once, so
// after a handful of toasts the chimes would silently stop working.
let sharedCtx = null;

const getContext = () => {
  if (typeof window === 'undefined') return null;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!sharedCtx || sharedCtx.state === 'closed') sharedCtx = new AudioContextClass();
  // Browsers start the context "suspended" until a user gesture; try to wake it.
  if (sharedCtx.state === 'suspended') sharedCtx.resume().catch(() => {});
  return sharedCtx;
};

const tone = (ctx, { type = 'sine', from, to, start, attack, peak, end }) => {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(from, start);
  if (to) osc.frequency.exponentialRampToValueAtTime(to, start + 0.1);
  gain.gain.setValueAtTime(0.001, start);
  gain.gain.linearRampToValueAtTime(peak, start + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + end);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + end + 0.05);
};

export const playNotificationChime = (type = 'default') => {
  try {
    const ctx = getContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (type === 'session') {
      tone(ctx, { type: 'sine', from: 659.25, to: 830.61, start: now, attack: 0.04, peak: 0.04, end: 0.65 });
      tone(ctx, { type: 'triangle', from: 1318.5, to: 1661.22, start: now, attack: 0.04, peak: 0.04, end: 0.65 });
    } else if (type === 'ai') {
      [880, 1108.73, 1318.51].forEach((freq, idx) => {
        tone(ctx, { from: freq, start: now + idx * 0.07, attack: 0.02, peak: 0.06, end: 0.35 });
      });
    } else if (type === 'error') {
      // Soft two-note descending cue, so a failure doesn't sound like a "ding" of success.
      tone(ctx, { from: 392, start: now, attack: 0.02, peak: 0.05, end: 0.22 });
      tone(ctx, { from: 311.13, start: now + 0.12, attack: 0.02, peak: 0.05, end: 0.3 });
    } else {
      tone(ctx, { from: 523.25, to: 659.25, start: now, attack: 0.02, peak: 0.05, end: 0.3 });
    }
  } catch {
    // Gracefully ignore audio autoplay policies
  }
};
