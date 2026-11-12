import api from "./client";

// 1-on-1 session bookings (/session-bookings) and in-app notifications (/notifications).
// Both live in Postgres. Booking rows already come back in the shape the dashboards use.

const unwrap = (res) => res?.data?.data;

export const bookingsApi = {
  // student
  create: async (body) => unwrap(await api.post("/session-bookings", body)),
  listMine: async () => unwrap(await api.get("/session-bookings/mine", { params: { limit: 100 } })) || [],
  cancel: async (id) => unwrap(await api.patch(`/session-bookings/${id}/cancel`)),
  acceptAlternative: async (id) => unwrap(await api.patch(`/session-bookings/${id}/accept-alternative`)),
  declineAlternative: async (id) => unwrap(await api.patch(`/session-bookings/${id}/decline-alternative`)),

  // mentor
  listIncoming: async () => unwrap(await api.get("/session-bookings/incoming", { params: { limit: 100 } })) || [],
  confirm: async (id, meetLink) =>
    unwrap(await api.patch(`/session-bookings/${id}/confirm`, meetLink ? { meetLink } : {})),
  decline: async (id, reason) =>
    unwrap(await api.patch(`/session-bookings/${id}/decline`, reason ? { reason } : {})),
  propose: async (id, { date, time, reason }) =>
    unwrap(await api.patch(`/session-bookings/${id}/propose`, { date, time, ...(reason ? { reason } : {}) })),
  complete: async (id, mentorFeedbackNotes) =>
    unwrap(await api.patch(`/session-bookings/${id}/complete`, mentorFeedbackNotes ? { mentorFeedbackNotes } : {})),
  setMeetLink: async (id, meetLink) => unwrap(await api.patch(`/session-bookings/${id}/meet-link`, { meetLink })),
};

// ── Paid, instantly-confirmed sessions (/bookings) ──────────────────────────
// Flow: options -> slots -> lock (10 min) -> pay (Razorpay) -> verify -> CONFIRMED -> join -> review.
// Statuses: LOCKED, CONFIRMED, COMPLETED, CLOSED, EXPIRED, CANCELLED.
export const sessionsApi = {
  // mentor prices
  getMyPricing: async () => unwrap(await api.get("/bookings/pricing/me")),
  saveMyPricing: async (durations) => unwrap(await api.put("/bookings/pricing/me", { durations })),

  // student: explore -> choose duration -> date/time
  getOptions: async (mentorUserId) => unwrap(await api.get(`/bookings/mentors/${mentorUserId}/options`)),
  getSlots: async (mentorUserId, date, duration) =>
    unwrap(await api.get(`/bookings/mentors/${mentorUserId}/slots`, { params: { date, duration } })),
  lock: async (body) => unwrap(await api.post("/bookings", body)),
  pay: async (id) => unwrap(await api.post(`/bookings/${id}/pay`)),
  // Called from Razorpay's success handler. The webhook confirms independently, so this may be a no-op.
  verifyPayment: async (body) => unwrap(await api.post("/payments/verify", body)),

  listMine: async () => unwrap(await api.get("/bookings/mine", { params: { limit: 100 } })) || [],
  listIncoming: async () => unwrap(await api.get("/bookings/incoming", { params: { limit: 100 } })) || [],
  get: async (id) => unwrap(await api.get(`/bookings/${id}`)),
  join: async (id) => unwrap(await api.get(`/bookings/${id}/join`)),
  cancel: async (id, reason) => unwrap(await api.post(`/bookings/${id}/cancel`, reason ? { reason } : {})),

  // after the session
  complete: async (id, notes) => unwrap(await api.post(`/bookings/${id}/complete`, notes ? { notes } : {})),
  saveNotes: async (id, content, shared) => unwrap(await api.put(`/bookings/${id}/notes`, { content, shared: !!shared })),
  review: async (id, rating, comment) =>
    unwrap(await api.post(`/bookings/${id}/review`, { rating, ...(comment ? { comment } : {}) })),
};

// Mentor's Google account (Meet links are created on it).
export const googleApi = {
  status: async () => unwrap(await api.get("/integrations/google/status")),
  connectUrl: async () => (unwrap(await api.get("/integrations/google/connect")) || {}).url,
  disconnect: async () => unwrap(await api.delete("/integrations/google")),
};

export const notificationsApi = {
  list: async () => unwrap(await api.get("/notifications", { params: { type: "IN_APP", limit: 50 } })) || [],
  markRead: (id) => api.patch(`/notifications/${id}/read`),
  markAllRead: () => api.post("/notifications/read-all"),
};

export default bookingsApi;
