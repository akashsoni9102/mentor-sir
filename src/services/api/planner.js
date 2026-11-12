import api from "./client";

// Thin wrapper over /planner. All planner data lives in the database
// (tasks/sessions/journal/syllabus/resources/settings in MongoDB) — nothing
// here touches localStorage. Server documents use `_id`; the UI uses `id`.

const OBJECT_ID = /^[a-f0-9]{24}$/i;
const unwrap = (res) => res?.data?.data;
export const withId = (doc) => (doc && doc._id ? { ...doc, id: doc._id } : doc);
const list = (data) => (Array.isArray(data) ? data.map(withId) : []);
const pick = (obj, keys) =>
  Object.fromEntries(keys.filter((k) => obj[k] !== undefined).map((k) => [k, obj[k]]));
const objectIdOrNull = (v) => (typeof v === "string" && OBJECT_ID.test(v) ? v : null);

const TASK_KEYS = ["title", "subject", "category", "priority", "status", "type", "date",
  "timeBlock", "estimatedMinutes", "actualMinutesSpent", "notes"];
const taskBody = (t) => {
  const body = pick(t, TASK_KEYS);
  if (t.resourceId !== undefined) body.resourceId = objectIdOrNull(t.resourceId);
  return body;
};

const JOURNAL_KEYS = ["studyReflection", "accomplishments", "obstacles", "missedTargetsReason",
  "energyRating", "focusRating", "lessonsLearned", "tomorrowPriorities", "isPrivateFromMentor"];
const RESOURCE_KEYS = ["title", "type", "subject", "authorOrSource", "editionOrYear", "status",
  "totalChapters", "completedChapters", "topicsCovered", "notes"];
const SETTINGS_KEYS = ["targetExamYear", "optionalSubject", "dailyTargetHours",
  "allowMentorAccessToJournal", "soundEnabled"];

export const plannerApi = {
  // tasks
  listTasks: async (params = {}) => list(unwrap(await api.get("/planner/tasks", { params: { limit: 500, ...params } }))),
  createTask: async (t) => withId(unwrap(await api.post("/planner/tasks", taskBody(t)))),
  updateTask: async (id, patch) => withId(unwrap(await api.patch(`/planner/tasks/${id}`, taskBody(patch)))),
  deleteTask: (id) => api.delete(`/planner/tasks/${id}`),

  // study sessions
  listSessions: async (params = {}) => list(unwrap(await api.get("/planner/sessions", { params }))),
  createSession: async (s) =>
    withId(
      unwrap(
        await api.post("/planner/sessions", {
          ...pick(s, ["taskTitle", "subject", "startedAt", "endedAt", "date", "durationMinutes", "type", "notes"]),
          taskId: objectIdOrNull(s.taskId),
        }),
      ),
    ),

  // journal
  listJournal: async () => list(unwrap(await api.get("/planner/journal", { params: { limit: 366 } }))),
  saveJournal: async (date, entry) => withId(unwrap(await api.put(`/planner/journal/${date}`, pick(entry, JOURNAL_KEYS)))),

  // syllabus
  listSyllabus: async () => list(unwrap(await api.get("/planner/syllabus"))),
  updateTopicProgress: async (topicId, body) =>
    unwrap(await api.patch(`/planner/syllabus/topics/${topicId}/progress`, body)),
  createCustomTopic: async (t) =>
    withId(
      unwrap(
        await api.post("/planner/syllabus/topics", {
          ...pick(t, ["category", "categoryLabel", "paperName", "subject", "title", "subtopics", "importanceWeight"]),
        }),
      ),
    ),

  // resources
  listResources: async () => list(unwrap(await api.get("/planner/resources"))),
  createResource: async (r) => withId(unwrap(await api.post("/planner/resources", pick(r, RESOURCE_KEYS)))),
  updateResource: async (id, patch) => withId(unwrap(await api.patch(`/planner/resources/${id}`, pick(patch, RESOURCE_KEYS)))),
  deleteResource: (id) => api.delete(`/planner/resources/${id}`),

  // settings + analytics
  getSettings: async () => unwrap(await api.get("/planner/settings")),
  updateSettings: async (patch) => unwrap(await api.patch("/planner/settings", pick(patch, SETTINGS_KEYS))),
  getAnalytics: async (days = 30) => unwrap(await api.get("/planner/analytics", { params: { days } })),
};

export default plannerApi;

// ── Mentor side ──────────────────────────────────────────────
// Schedule (days + time windows + session fee) and read access to mentees. Everything is gated on the
// server by the mentor's permissions and an ACTIVE mentorship with the student.
export const mentorApi = {
  getSchedule: async () => unwrap(await api.get("/mentors/me/schedule")),
  saveSchedule: async ({ availableDays, availableSlots, hourlyRate }) =>
    unwrap(await api.put("/mentors/me/schedule", { availableDays, availableSlots, hourlyRate: Number(hourlyRate) || 0 })),

  listMentees: async () => unwrap(await api.get("/planner/mentor/students")) || [],
  getMenteeSummary: async (studentUserId) => unwrap(await api.get(`/planner/mentor/students/${studentUserId}/summary`)),
  // Only entries the student has not marked private, and only if they allow mentor access (server-enforced).
  listMenteeJournal: async (studentUserId) =>
    list(unwrap(await api.get(`/planner/mentor/students/${studentUserId}/journal`, { params: { limit: 30 } }))),
  prescribeTask: async (studentUserId, t) =>
    withId(
      unwrap(
        await api.post(
          `/planner/mentor/students/${studentUserId}/tasks`,
          pick(t, ["title", "subject", "category", "priority", "type", "date", "timeBlock", "estimatedMinutes", "notes"]),
        ),
      ),
    ),
};
