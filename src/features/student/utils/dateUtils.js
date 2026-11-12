// Local-time date helpers. Dates in the planner are stored as "YYYY-MM-DD" strings in the
// user's own time zone (using toISOString() would shift the day for anyone ahead of UTC,
// e.g. India between midnight and 5:30 am).

export const toLocalISODate = (date = new Date()) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

export const addDays = (isoDate, days) => {
  const [y, m, d] = isoDate.split('-').map(Number);
  return toLocalISODate(new Date(y, m - 1, d + days));
};

export const parseLocalDate = (isoDate) => {
  const [y, m, d] = isoDate.split('-').map(Number);
  return new Date(y, m - 1, d);
};

// Local "YYYY-MM-DD" for an ISO timestamp (e.g. a session's startedAt in UTC).
export const localDateOfTimestamp = (ts) => toLocalISODate(new Date(ts));
