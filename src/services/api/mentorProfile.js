import api from "./client";

// Mentor profile, categories, public profile, directory and offerings. One place for every call this feature
// makes, so views never build URLs themselves. Place at src/services/api/mentorProfile.js.

const unwrap = (res) => res?.data?.data;

let categoriesPromise = null; // the category tree changes only on deploy, so fetch it once per page load

export const mentorProfileApi = {
  // ── owner only (private) ──
  getSettings: async () => unwrap(await api.get("/mentors/me/settings")),
  // Reuses the existing endpoint: first/last name, phone, bio, designation, organization, qualification, years, languages.
  updateProfile: async (patch) => unwrap(await api.patch("/mentors/me/profile", patch)),
  saveCategories: async (categoryKeys) => unwrap(await api.put("/mentors/me/categories", { categoryKeys })),
  requestEmailChange: async ({ newEmail, currentPassword }) =>
    unwrap(await api.post("/mentors/me/email-change", { newEmail, currentPassword })),
  cancelEmailChange: async () => unwrap(await api.delete("/mentors/me/email-change")),
  removePhoto: async () => unwrap(await api.delete("/uploads/profile-photo")),

  // ── any signed-in user ──
  getCategoryTree: () => {
    if (!categoriesPromise) {
      categoriesPromise = api.get("/mentors/categories").then(unwrap).catch((err) => {
        categoriesPromise = null; // do not cache a failure
        throw err;
      });
    }
    return categoriesPromise;
  },
  getPublicProfile: async (userId, { signal } = {}) => unwrap(await api.get(`/mentors/${userId}/public`, { signal })),
  // Server-side filtering + pagination. Returns { data, meta }.
  listDirectory: async ({ page = 1, limit = 12, categories = [], signal } = {}) => {
    const res = await api.get("/mentors", {
      params: { page, limit, ...(categories.length ? { categories: categories.join(",") } : {}) },
      signal,
    });
    return { data: res?.data?.data || [], meta: res?.data?.meta || { page, limit, total: 0, totalPages: 0 } };
  },
};

// Existing offerings endpoints (offerings.routes.js). Nothing new on the server for these.
export const offeringsApi = {
  list: async () => unwrap(await api.get("/mentors/me/offerings", { params: { limit: 100 } })) || [],
  create: async (body) => unwrap(await api.post("/mentors/me/offerings", body)),
  update: async (id, patch) => unwrap(await api.patch(`/mentors/me/offerings/${id}`, patch)),
  remove: async (id) => unwrap(await api.delete(`/mentors/me/offerings/${id}`)),
  publish: async (id) => unwrap(await api.patch(`/mentors/me/offerings/${id}/publish`)),
  pause: async (id) => unwrap(await api.patch(`/mentors/me/offerings/${id}/pause`)),
  archive: async (id) => unwrap(await api.patch(`/mentors/me/offerings/${id}/archive`)),
  // Programs the mentor already teaches (an offering needs a programId).
  myPrograms: async () => {
    const rows = unwrap(await api.get("/mentors/me/expertise")) || [];
    const seen = new Map();
    rows.forEach((r) => r.program && seen.set(r.program.id, { id: r.program.id, name: r.program.name }));
    return [...seen.values()];
  },
};

export const apiErrorMessage = (err, fallback = "Something went wrong. Please try again.") =>
  err?.response?.data?.error?.message || fallback;
