// Tiny sessionStorage-backed hand-off between the mentor list, the public profile page and the booking screen,
// so none of them needs a change to AppContext. Survives a refresh within the tab, never leaves the browser.

const KEY = "ms.mentorNav.v1";

const read = () => {
  try {
    return JSON.parse(sessionStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
};
const write = (patch) => {
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ ...read(), ...patch }));
  } catch {
    // storage unavailable: navigation still works, it just will not survive a refresh
  }
};

/** Remember which mentor the profile page should show. `snapshot` is the card data, used until the fetch returns. */
export const setProfileTarget = (userId, snapshot = null) => write({ profileUserId: userId, profileSnapshot: snapshot });
export const getProfileTarget = () => {
  const s = read();
  return { userId: s.profileUserId || null, snapshot: s.profileSnapshot || null };
};

/** Ask the booking screen to open with this mentor selected. */
export const setBookingTarget = (card) => write({ bookingMentor: card });
export const peekBookingTarget = () => read().bookingMentor || null;
export const clearBookingTarget = () => write({ bookingMentor: null });

/** Category filter chosen on the mentor list (kept while the student moves between pages). */
export const getCategoryFilter = () => (Array.isArray(read().categoryFilter) ? read().categoryFilter : []);
export const setCategoryFilter = (keys) => write({ categoryFilter: keys });
