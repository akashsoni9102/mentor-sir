// Client mirror of the server's overlap rule (server is still the source of truth).
// Place at src/utils/timeBlock.js. Ranges are half-open: 09:00-11:00 and 11:00-13:00 don't clash.

const RE = /^(\d{1,2}):(\d{2})\s*[-–—]\s*(\d{1,2}):(\d{2})$/;

export const parseTimeBlock = (value) => {
  const m = typeof value === 'string' ? RE.exec(value.trim()) : null;
  if (!m) return null;
  const [sh, sm, eh, em] = m.slice(1).map(Number);
  if (sh > 23 || eh > 23 || sm > 59 || em > 59) return null;
  const start = sh * 60 + sm;
  const end = eh * 60 + em;
  return end > start ? { start, end } : null;
};

/** Returns an error string, or '' when the slot is fine. Both blank = no time slot (allowed). */
export const getSlotError = (tasks, date, startTime, endTime, excludeId) => {
  if (!startTime && !endTime) return '';
  if (!startTime || !endTime) return 'Set both a start and an end time (or clear both).';
  const range = parseTimeBlock(`${startTime} - ${endTime}`);
  if (!range) return 'End time must be after start time.';
  const clash = tasks.find((t) => {
    if (t.id === excludeId || t.date !== date || !t.timeBlock) return false;
    const r = parseTimeBlock(t.timeBlock);
    return r && range.start < r.end && r.start < range.end;
  });
  return clash ? `Overlaps "${clash.title}" (${clash.timeBlock}). Pick a free slot.` : '';
};

export const minutesBetween = (startTime, endTime) => {
  const r = parseTimeBlock(`${startTime} - ${endTime}`);
  return r ? r.end - r.start : 0;
};