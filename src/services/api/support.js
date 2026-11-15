import api from "./client";

// Thin wrapper over /support. Student and admin screens share one component, so both APIs
// expose the same method names. Server documents use `_id`; the UI uses `id`.
// Place at src/services/api/support.js

const unwrap = (res) => res?.data?.data;
const withId = (doc) => (doc && doc._id ? { ...doc, id: doc._id } : doc);
const page = (data) => ({ ...data, items: (data?.items || []).map(withId) });
const ticket = (t) => (t ? { ...withId(t), messages: (t.messages || []).map(withId) } : t);

// The backend validates with .strict(), so only send the keys each endpoint accepts
// and drop empty values (an empty filter would otherwise fail validation).
const pick = (obj = {}, keys) =>
  Object.fromEntries(keys.filter((k) => obj[k] !== undefined && obj[k] !== null && obj[k] !== "").map((k) => [k, obj[k]]));

// Multipart body: text fields + up to 3 files under the "images" field. Do NOT set a
// Content-Type header: the browser must add the multipart boundary itself.
const form = (fields, files = []) => {
  const fd = new FormData();
  Object.entries(fields).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== "") fd.append(k, v);
  });
  files.forEach((f) => fd.append("images", f, f.name));
  return fd;
};

// The shared client times out at 15 s; three images on a slow mobile connection need longer.
const UPLOAD = { timeout: 60000 };

const blob = async (url) => (await api.get(url, { responseType: "blob" })).data;

export const studentSupportApi = {
  listTickets: async (params) => page(unwrap(await api.get("/support/tickets", { params: pick(params, ["status", "page", "limit"]) }))),
  getTicket: async (id) => ticket(unwrap(await api.get(`/support/tickets/${id}`))),
  createTicket: async (fields, files) =>
    withId(unwrap(await api.post("/support/tickets", form(pick(fields, ["subject", "category", "priority", "body"]), files), UPLOAD))),
  reply: async (id, fields, files) =>
    withId(unwrap(await api.post(`/support/tickets/${id}/messages`, form(pick(fields, ["body"]), files), UPLOAD))),
  closeTicket: async (id) => withId(unwrap(await api.patch(`/support/tickets/${id}/close`))),
  fetchImage: (id) => blob(`/support/attachments/${id}`),
};

export const adminSupportApi = {
  listTickets: async (params) =>
    page(unwrap(await api.get("/support/admin/tickets", { params: pick(params, ["status", "priority", "category", "assigned", "q", "page", "limit"]) }))),
  getTicket: async (id) => ticket(unwrap(await api.get(`/support/admin/tickets/${id}`))),
  stats: async () => unwrap(await api.get("/support/admin/stats")),
  reply: async (id, fields, files) =>
    withId(unwrap(await api.post(`/support/admin/tickets/${id}/messages`, form(pick(fields, ["body", "isInternal", "status"]), files), UPLOAD))),
  updateTicket: async (id, patch) =>
    withId(unwrap(await api.patch(`/support/admin/tickets/${id}`, pick(patch, ["status", "priority", "assignedToUserId"])))),
  fetchImage: (id) => blob(`/support/admin/attachments/${id}`),
};
