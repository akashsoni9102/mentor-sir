import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import api from "../../../services/api/client";
import { getUser, getUserDisplayName } from "../../auth/auth.utils";
import { toLocalISODate, addDays } from "../utils/dateUtils";
import { playNotificationChime } from "../utils/audioChimes";
import plannerApi, { mentorApi } from "../../../services/api/planner";
import { bookingsApi, notificationsApi, sessionsApi } from "../../../services/api/bookings";
import { openCheckout } from "../utils/razorpay";

/**
 * Planner store shared by the student and mentor dashboards.
 *
 *  - Planner data (tasks, syllabus progress, journal, resources, study sessions, settings) is stored
 *    in the database through /planner/* (MongoDB). Nothing planner-related is kept in localStorage.
 *  - Session bookings (/session-bookings) and notifications (/notifications) live in Postgres and are
 *    loaded for both students and mentors. Toasts are in-memory only.
 *  - The mentor's availability, the student's profile photo/name and the mentor directory come from your API.
 *  - The only localStorage key left is the theme.
 */

const AppContext = createContext(null);

const THEME_KEY = "mentorsir:theme";

const stamp = (prefix) =>
  `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

const DEFAULT_PROFILE = {
  targetExamYear: new Date().getFullYear() + 1,
  optionalSubject: "General Studies",
  dailyTargetHours: 6,
  allowMentorAccessToJournal: true,
  bio: "",
  phone: "",
};

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage full or blocked: the app keeps working for this session.
  }
}

const avatarFor = (name, bg = "241E4E") =>
  `https://ui-avatars.com/api/?name=${encodeURIComponent(name || "User")}&background=${bg}&color=fff`;

const timeAgo = (iso) => {
  const diff = Math.max(0, Date.now() - new Date(iso).getTime());
  const min = Math.floor(diff / 60000);
  if (min < 1) return "Just now";
  if (min < 60) return `${min} min ago`;
  const hrs = Math.floor(min / 60);
  if (hrs < 24) return `${hrs} hr ago`;
  const days = Math.floor(hrs / 24);
  return days < 7
    ? `${days} d ago`
    : new Date(iso).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
      });
};

// Only offer a "Retry" button when trying again can actually help
// (network down / timeout / server error) — not for validation or conflict errors.
const isRetryable = (err) => !err?.response || err.response.status >= 500;

const apiMessage = (err) =>
  err?.response?.data?.error?.message ||
  err?.response?.data?.message ||
  err?.message ||
  "Something went wrong.";

// Turns whatever /mentors returns into the full shape the screens expect.
const mapMentor = (m) => {
  const name =
    m.name || [m.firstName, m.lastName].filter(Boolean).join(" ") || "Mentor";
  return {
    id: m.id,
    // The paid booking API identifies a mentor by USER id. Falls back to id if /mentors already returns it.
    userId: m.userId || m.user?.id || m.id,
    name,
    avatar: m.profilePhotoUrl || m.avatar || avatarFor(name, "4C3FBF"),
    title: m.headline || m.title || "Mentor",
    rankOrService: m.rankOrService || m.designation || "",
    bio: m.bio || "",
    approach: m.approach || "",
    subjects: m.subjects || m.expertiseAreas || [],
    languages: m.languages || [],
    experienceYears: m.experienceYears ?? 0,
    totalSessionsConducted: m.totalSessionsConducted ?? 0,
    rating: Number(m.rating ?? m.averageRating ?? 0) || 0,
    reviewCount: m.reviewCount ?? 0,
    availableDays: m.availableDays || [],
    availableSlots: m.availableSlots || [],
    hourlyRate: m.hourlyRate ?? 0,
  };
};

function computeStreak(tasks) {
  const days = new Set(
    tasks.filter((t) => t.status === "completed").map((t) => t.date),
  );
  const today = toLocalISODate();
  // A streak is still alive if you studied today or yesterday.
  let cursor = days.has(today) ? today : addDays(today, -1);
  let n = 0;
  while (days.has(cursor)) {
    n += 1;
    cursor = addDays(cursor, -1);
  }
  return n;
}

/**
 * @param role        'student' | 'mentor'. Decides which data is loaded.
 * @param activeTab   Current tab id. The page derives it from the URL.
 * @param onNavigate  Called with a tab id when a view asks to switch tabs.
 */
export const AppProvider = ({
  children,
  role = "student",
  activeTab = "dashboard",
  onNavigate,
}) => {
  // H-03: Use lazy initializer so authUser reads current storage at mount, not module load time
  const authUser = useState(() => getUser())[0];

  const [theme, setTheme] = useState(() =>
    read(THEME_KEY, "light") === "dark" ? "dark" : "light",
  );
  const [profile, setProfile] = useState({ ...DEFAULT_PROFILE });
  const [serverBestStreak, setServerBestStreak] = useState(0);
  const [apiAvatar, setApiAvatar] = useState("");
  const [apiName, setApiName] = useState("");

  const [tasks, setTasks] = useState([]);
  const [studySessions, setStudySessions] = useState([]);
  const [syllabus, setSyllabus] = useState([]);
  const [resources, setResources] = useState([]);
  const [journals, setJournals] = useState([]);
  const [localNotifications, setLocalNotifications] = useState([]); // client-only notes (e.g. "task created")
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [plannerLoading, setPlannerLoading] = useState(role === "student");
  const [plannerError, setPlannerError] = useState("");

  const [mentors, setMentors] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [bookingsLoaded, setBookingsLoaded] = useState(false);
  const [serverNotifications, setServerNotifications] = useState([]);
  // Paid sessions (/bookings): LOCKED, CONFIRMED, COMPLETED, CLOSED, EXPIRED, CANCELLED.
  const [sessions, setSessions] = useState([]);
  const [sessionsLoaded, setSessionsLoaded] = useState(false);
  // The signed-in mentor's own schedule, loaded from /mentors/me/schedule (database).
  const [mySchedule, setMySchedule] = useState({
    availableDays: [],
    availableSlots: [],
    hourlyRate: 0,
  });
  const [scheduleLoaded, setScheduleLoaded] = useState(role !== "mentor");

  const [selectedDate, setSelectedDate] = useState(toLocalISODate());
  const [isTimerOpen, setIsTimerOpen] = useState(false);
  const [activeTimerTask, setActiveTimerTask] = useState(null);
  const [toasts, setToasts] = useState([]);

  // --- persistence (device-wide UI/mentorship keys only; planner data lives in the DB) ---
  useEffect(() => write(THEME_KEY, theme), [theme]);

  // The dashboard is a full-screen layer (see dashboard.css): stop the site behind it from scrolling.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // --- planner data from the database --------------------------------------
  const loadPlanner = useCallback(async () => {
    if (role !== "student") return;
    setPlannerLoading(true);
    setPlannerError("");
    try {
      const [t, ses, syl, res, jr, settings, analytics] = await Promise.all([
        plannerApi.listTasks(),
        plannerApi.listSessions(),
        plannerApi.listSyllabus(),
        plannerApi.listResources(),
        plannerApi.listJournal(),
        plannerApi.getSettings(),
        plannerApi.getAnalytics(30).catch(() => null),
      ]);
      setTasks(t);
      setStudySessions(ses);
      setSyllabus(syl);
      setResources(res);
      setJournals(jr);
      if (settings) {
        const {
          targetExamYear,
          optionalSubject,
          dailyTargetHours,
          allowMentorAccessToJournal,
          soundEnabled: snd,
        } = settings;
        setProfile((p) => ({
          ...p,
          ...(targetExamYear != null && { targetExamYear }),
          ...(optionalSubject && { optionalSubject }),
          ...(dailyTargetHours != null && { dailyTargetHours }),
          ...(allowMentorAccessToJournal != null && {
            allowMentorAccessToJournal,
          }),
        }));
        if (snd != null) setSoundEnabled(snd);
      }
      if (analytics?.streak) setServerBestStreak(analytics.streak.best || 0);
    } catch (err) {
      setPlannerError(
        err?.response?.data?.error?.message ||
          err?.response?.data?.message ||
          "Could not load your planner.",
      );
    } finally {
      setPlannerLoading(false);
    }
  }, [role]);

  useEffect(() => {
    loadPlanner();
  }, [loadPlanner]);

  // --- mentor schedule from the database -----------------------------------
  useEffect(() => {
    if (role !== "mentor") return undefined;
    let alive = true;
    mentorApi
      .getSchedule()
      .then((sch) => alive && sch && setMySchedule(sch))
      .catch(() => {
        // Leaves the empty schedule; the view shows it and saving will surface any real error.
      })
      .finally(() => alive && setScheduleLoaded(true));
    return () => {
      alive = false;
    };
  }, [role]);

  // --- data from your API --------------------------------------------------
  useEffect(() => {
    let alive = true;
    (async () => {
      if (role === "student") {
        try {
          const res = await api.get("/students/me/profile");
          const p = res?.data?.data;
          if (alive && p)
            setProfile((prev) => ({
              ...prev,
              bio: p.bio || "",
              phone: p.phone || "",
            }));
          if (alive && p?.profilePhotoUrl) setApiAvatar(p.profilePhotoUrl);
          if (alive && p?.firstName)
            setApiName([p.firstName, p.lastName].filter(Boolean).join(" "));
        } catch {
          // Falls back to a generated avatar.
        }
      }
      try {
        const res = await api.get("/mentors", {
          params: { page: 1, limit: 50 },
        });
        const list = Array.isArray(res?.data?.data) ? res.data.data : [];
        if (alive) setMentors(list.map(mapMentor));
      } catch {
        // Mentor list stays empty; the screens show an empty state.
      }
    })();
    return () => {
      alive = false;
    };
  }, [role]);

  // --- user ----------------------------------------------------------------
  const baseName = getUserDisplayName(authUser);
  const name =
    profile.name ||
    apiName ||
    (baseName === "User"
      ? role === "mentor"
        ? "Mentor"
        : "Student"
      : baseName);
  const currentStreak = useMemo(() => computeStreak(tasks), [tasks]);
  const bestStreak = Math.max(serverBestStreak, currentStreak);

  const user = useMemo(
    () => ({
      ...profile,
      id: authUser?.id,
      email: authUser?.email,
      role,
      name,
      avatar: profile.avatar || apiAvatar || avatarFor(name),
      currentStreak,
      bestStreak,
    }),
    [
      profile,
      authUser?.id,
      authUser?.email,
      role,
      name,
      apiAvatar,
      currentStreak,
      bestStreak,
    ],
  );

  // --- toasts / notifications ---------------------------------------------
  const dismissToast = useCallback(
    (id) => setToasts((list) => list.filter((t) => t.id !== id)),
    [],
  );

  // type: success | error | warning | info | session_starting | task_reminder | streak
  // options: persistent (stays until dismissed), silent (no chime),
  //          action { label, onClick | tab }  (use it for Retry / View / Join)
  const addToast = useCallback(
    (toastData) => {
      const id = stamp("toast");
      const toast = { ...toastData, id, timestamp: "Just now" };
      if (soundEnabled && !toast.silent) {
        playNotificationChime(
          toast.type === "session_starting"
            ? "session"
            : toast.type === "ai_reply"
              ? "ai"
              : toast.type === "error"
                ? "error"
                : "default",
        );
      }
      // An identical toast (same title + message) replaces the old one instead of
      // stacking, e.g. repeated failures while the connection is down.
      setToasts((list) => [
        toast,
        ...list
          .filter((t) => !(t.title === toast.title && (t.message || "") === (toast.message || "")))
          .slice(0, 4), // at most 5 on screen
      ]);
      return id;
    },
    [soundEnabled],
  );

  // Client-only notes (instant feedback like "Task created"); they disappear on reload.
  const addNotification = useCallback(
    (notif) =>
      setLocalNotifications((list) =>
        [{ ...notif, id: stamp("local"), at: Date.now() }, ...list].slice(
          0,
          50,
        ),
      ),
    [],
  );

  // Real notifications come from the database (/notifications, in-app only).
  const loadNotifications = useCallback(async () => {
    try {
      const items = await notificationsApi.list();
      setServerNotifications(
        items.map((n) => ({
          id: n.id,
          title: n.subject || "Notification",
          message: n.body,
          timestamp: timeAgo(n.createdAt),
          at: new Date(n.createdAt).getTime(),
          read: !!n.readAt,
          type: "mentorship",
        })),
      );
    } catch {
      // Keep whatever we had; the next poll will try again.
    }
  }, []);

  // --- mentorship bookings (database) --------------------------------------
  // NOTE: loadBookings must be declared before the polling effect below uses it.
  const loadBookings = useCallback(async () => {
    try {
      const list =
        role === "mentor"
          ? await bookingsApi.listIncoming()
          : await bookingsApi.listMine();
      setBookings(list);
    } catch {
      // Leave the current list; screens show an empty state.
    } finally {
      setBookingsLoaded(true);
    }
  }, [role]);

  // --- paid sessions -----------------------------------------------------------
  const loadSessions = useCallback(async () => {
    try {
      const list =
        role === "mentor"
          ? await sessionsApi.listIncoming()
          : await sessionsApi.listMine();
      setSessions(list);
    } catch {
      // Keep the current list; screens show an empty state.
    } finally {
      setSessionsLoaded(true);
    }
  }, [role]);

  // --- bookings + notifications from the database ---------------------------
  useEffect(() => {
    loadBookings();
    loadSessions();
    loadNotifications();
    // Poll gently so a mentor's reply shows up without a manual refresh (paused while the tab is hidden).
    const timer = setInterval(() => {
      if (document.visibilityState === "visible") {
        loadNotifications();
        loadBookings();
        loadSessions();
      }
    }, 60000);
    return () => clearInterval(timer);
  }, [loadBookings, loadSessions, loadNotifications]);

  const notifications = useMemo(
    () =>
      [...localNotifications, ...serverNotifications].sort(
        (x, y) => (y.at || 0) - (x.at || 0),
      ),
    [localNotifications, serverNotifications],
  );

  const markNotificationRead = useCallback((id) => {
    if (String(id).startsWith("local_")) {
      setLocalNotifications((list) =>
        list.map((n) => (n.id === id ? { ...n, read: true } : n)),
      );
      return;
    }
    setServerNotifications((list) =>
      list.map((n) => (n.id === id ? { ...n, read: true } : n)),
    );
    notificationsApi.markRead(id).catch(() => {
      // Put it back if the server did not accept it.
      setServerNotifications((list) =>
        list.map((n) => (n.id === id ? { ...n, read: false } : n)),
      );
    });
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setLocalNotifications((list) => list.map((n) => ({ ...n, read: true })));
    setServerNotifications((list) => list.map((n) => ({ ...n, read: true })));
    notificationsApi.markAllRead().catch(() => loadNotifications());
  }, [loadNotifications]);

  const toggleSound = useCallback(() => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    if (role === "student")
      plannerApi
        .updateSettings({ soundEnabled: next })
        .catch(() => setSoundEnabled(!next));
  }, [soundEnabled, role]);

  // Views call setUser(prev => ({ ...prev, ...changes })). Changes are saved to the database:
  //  - planner settings (target year, optional, daily hours, journal access) -> /planner/settings
  //  - name / bio / phone -> /students/me/profile
  const setUser = useCallback(
    (updater) => {
      const next = typeof updater === "function" ? updater(user) : updater;
            const {
        id: _id,
        email: _email,
        role: _role,
        currentStreak: _cs,
        bestStreak: _bs,
        avatar: _av,
        ...editable
      } = next;
      const prev = profile;
      setProfile((p) => ({ ...p, ...editable }));

      const settingsPatch = {};
      [
        "targetExamYear",
        "optionalSubject",
        "dailyTargetHours",
        "allowMentorAccessToJournal",
      ].forEach((k) => {
        if (editable[k] !== undefined && editable[k] !== prev[k])
          settingsPatch[k] = editable[k];
      });
      const profilePatch = {};
      if (editable.bio !== undefined && editable.bio !== prev.bio)
        profilePatch.bio = editable.bio || null;
      if (editable.phone !== undefined && editable.phone !== prev.phone)
        profilePatch.phone = editable.phone || null;
      if (
        editable.name !== undefined &&
        editable.name !== prev.name &&
        role === "student"
      ) {
        const [first, ...rest] = String(editable.name).trim().split(/\s+/);
        if (first) {
          profilePatch.firstName = first;
          profilePatch.lastName = rest.join(" ") || null;
        }
      }

      const jobs = [];
      if (role === "student" && Object.keys(settingsPatch).length)
        jobs.push(plannerApi.updateSettings(settingsPatch));
      if (role === "student" && Object.keys(profilePatch).length)
        jobs.push(api.patch("/students/me/profile", profilePatch));
      if (jobs.length) {
        Promise.all(jobs).catch((err) => {
          setProfile(prev); // roll back
          addToast({
            title: "Could not save profile",
            message: apiMessage(err),
            type: "error",
            duration: 5000,
          });
        });
      }
    },
    [user, profile, role, addToast],
  );

  const toggleTheme = useCallback(
    () => setTheme((t) => (t === "dark" ? "light" : "dark")),
    [],
  );
  const setActiveTab = useCallback((tab) => onNavigate?.(tab), [onNavigate]);

  // --- tasks ---------------------------------------------------------------
  // Every mutation talks to the API. Updates are applied optimistically and
  // rolled back (with a toast) if the server rejects them.
  const fail = useCallback(
    (err, what, retry) =>
      addToast({
        title: `Could not ${what}`,
        message: apiMessage(err),
        type: "error",
        duration: retry && isRetryable(err) ? 8000 : 5000,
        action: retry && isRetryable(err) ? { label: "Retry", onClick: retry } : undefined,
      }),
    [addToast],
  );

  const addTask = useCallback(
    async (newTask) => {
      try {
        const task = await plannerApi.createTask(newTask);
        setTasks((list) => [task, ...list]);
        addNotification({
          title: "New Study Task Created",
          message: `"${task.title}" added to planner for ${task.date}.`,
          timestamp: "Just now",
          read: false,
          type: "task_reminder",
        });
        return task;
      } catch (err) {
        fail(err, "save task");
        return null;
      }
    },
    [addNotification, fail],
  );

  const patchTask = useCallback(
    async (id, updates, what = "update task") => {
      let snapshot;
      setTasks((list) => {
        snapshot = list;
        return list.map((t) => (t.id === id ? { ...t, ...updates } : t));
      });
      try {
        const saved = await plannerApi.updateTask(id, updates);
        setTasks((list) => list.map((t) => (t.id === id ? saved : t)));
      } catch (err) {
        setTasks(snapshot);
        fail(err, what);
      }
    },
    [fail],
  );

  const updateTask = useCallback(
    (id, updates) => patchTask(id, updates),
    [patchTask],
  );

  const deleteTask = useCallback(
    async (id) => {
      let snapshot;
      setTasks((list) => {
        snapshot = list;
        return list.filter((t) => t.id !== id);
      });
      try {
        await plannerApi.deleteTask(id);
      } catch (err) {
        setTasks(snapshot);
        fail(err, "delete task");
      }
    },
    [fail],
  );

  const toggleTaskStatus = useCallback(
    (id) => {
      const t = tasks.find((x) => x.id === id);
      if (!t) return;
      // The server sets completedAt and default minutes; we only send the status.
      return patchTask(
        id,
        { status: t.status === "completed" ? "todo" : "completed" },
        "update task",
      );
    },
    [tasks, patchTask],
  );

  const postponeTask = useCallback(
    (id, newDate) =>
      patchTask(id, { date: newDate, status: "postponed" }, "postpone task"),
    [patchTask],
  );

  const recordStudySession = useCallback(
    async (newSession) => {
      try {
        const startedAt = newSession.startedAt || new Date().toISOString();
        const session = await plannerApi.createSession({
          ...newSession,
          date: newSession.date || toLocalISODate(new Date(startedAt)),
        });
        setStudySessions((list) => [session, ...list]);
        if (session.taskId) {
          // Server already added the minutes to the task; mirror it locally.
          setTasks((list) =>
            list.map((t) =>
              t.id === session.taskId
                ? {
                    ...t,
                    actualMinutesSpent:
                      (t.actualMinutesSpent || 0) + session.durationMinutes,
                  }
                : t,
            ),
          );
        }
      } catch (err) {
        fail(err, "save study session");
      }
    },
    [fail],
  );

  // --- syllabus ------------------------------------------------------------
  const patchTopic = useCallback(
    async (id, body, localChange, what = "update topic") => {
      let snapshot;
      setSyllabus((list) => {
        snapshot = list;
        return list.map((t) => (t.id === id ? { ...t, ...localChange(t) } : t));
      });
      try {
        const p = await plannerApi.updateTopicProgress(id, body);
        // Take the server's authoritative progress (revisionCount, lastRevisedDate).
        setSyllabus((list) =>
          list.map((t) =>
            t.id === id
              ? {
                  ...t,
                  status: p.status,
                  revisionCount: p.revisionCount,
                  lastRevisedDate: p.lastRevisedDate,
                  notes: p.notes,
                  resourceIds: [
                    ...new Set([
                      ...(t.defaultResourceIds || []),
                      ...(p.resourceIds || []),
                    ]),
                  ],
                }
              : t,
          ),
        );
      } catch (err) {
        setSyllabus(snapshot);
        fail(err, what);
      }
    },
    [fail],
  );

  const updateTopicStatus = useCallback(
    (id, status) => patchTopic(id, { status }, () => ({ status })),
    [patchTopic],
  );
  const updateTopicNotes = useCallback(
    (id, notes) => patchTopic(id, { notes }, () => ({ notes }), "save notes"),
    [patchTopic],
  );
  const linkResourceToTopic = useCallback(
    (topicId, resourceId) =>
      patchTopic(
        topicId,
        { linkResourceId: resourceId },
        (t) => ({
          resourceIds: [...new Set([...(t.resourceIds || []), resourceId])],
        }),
        "link resource",
      ),
    [patchTopic],
  );
  const addCustomTopic = useCallback(
    async (topic) => {
      try {
        const created = await plannerApi.createCustomTopic(topic);
        setSyllabus((list) => [
          ...list,
          {
            ...created,
            isCustom: true,
            status: "not_started",
            revisionCount: 0,
            notes: "",
            resourceIds: [],
          },
        ]);
      } catch (err) {
        fail(err, "add topic");
      }
    },
    [fail],
  );

  // --- resources -----------------------------------------------------------
  const addResource = useCallback(
    async (r) => {
      try {
        const created = await plannerApi.createResource(r);
        setResources((list) => [created, ...list]);
      } catch (err) {
        fail(err, "add resource");
      }
    },
    [fail],
  );
  const updateResource = useCallback(
    async (id, patch) => {
      let snapshot;
      setResources((list) => {
        snapshot = list;
        return list.map((r) => (r.id === id ? { ...r, ...patch } : r));
      });
      try {
        const saved = await plannerApi.updateResource(id, patch);
        setResources((list) => list.map((r) => (r.id === id ? saved : r)));
      } catch (err) {
        setResources(snapshot);
        fail(err, "update resource");
      }
    },
    [fail],
  );
  const deleteResource = useCallback(
    async (id) => {
      let snapshot;
      setResources((list) => {
        snapshot = list;
        return list.filter((r) => r.id !== id);
      });
      try {
        await plannerApi.deleteResource(id);
      } catch (err) {
        setResources(snapshot);
        fail(err, "delete resource");
      }
    },
    [fail],
  );

  // --- journal -------------------------------------------------------------
  const getJournalForDate = useCallback(
    (date) => journals.find((j) => j.date === date),
    [journals],
  );
  const saveJournal = useCallback(
    async (entry) => {
      try {
        const saved = await plannerApi.saveJournal(entry.date, entry);
        setJournals((list) => {
          const i = list.findIndex((j) => j.date === saved.date);
          if (i >= 0) {
            const copy = [...list];
            copy[i] = saved;
            return copy;
          }
          return [saved, ...list];
        });
      } catch (err) {
        fail(err, "save journal");
      }
    },
    [fail],
  );

  // --- booking actions -----------------------------------------------------
  // Replaces one booking in the list with the server's version.
  const applyBooking = useCallback(
    (updated) =>
      setBookings((list) =>
        list.map((b) => (b.id === updated.id ? updated : b)),
      ),
    [],
  );

  // Runs a booking action, shows the server's error message if it fails, resolves true on success.
  const runBooking = useCallback(
    async (fn, what, success) => {
      try {
        applyBooking(await fn());
        if (success)
          addToast({
            title: success,
            message: "",
            type: "success",
            duration: 2500,
          });
        return true;
      } catch (err) {
        addToast({
          title: `Could not ${what}`,
          message: apiMessage(err),
          type: "error",
          duration: isRetryable(err) ? 8000 : 5000,
          action: isRetryable(err)
            ? { label: "Retry", onClick: () => runBooking(fn, what, success) }
            : undefined,
        });
        loadBookings(); // the booking may have changed under us
        return false;
      }
    },
    [applyBooking, addToast, loadBookings],
  );

  // Student: ask a mentor for a date + slot. Resolves true when the server accepted it.
  const requestBooking = useCallback(
    async (data) => {
      try {
        const created = await bookingsApi.create({
          mentorId: data.mentorId,
          sessionDate: data.sessionDate,
          timeSlot: data.timeSlot,
          discussionTopic: data.discussionTopic,
          ...(data.studentNotes ? { studentNotes: data.studentNotes } : {}),
        });
        setBookings((list) => [created, ...list]);
        return true;
      } catch (err) {
        addToast({
          title: "Could not send request",
          message: apiMessage(err),
          type: "error",
          duration: 6000,
        });
        return false;
      }
    },
    [addToast],
  );

  const cancelBooking = useCallback(
    (id) =>
      runBooking(
        () => bookingsApi.cancel(id),
        "cancel booking",
        "Booking cancelled",
      ),
    [runBooking],
  );
  const acceptAlternative = useCallback(
    (id) =>
      runBooking(
        () => bookingsApi.acceptAlternative(id),
        "accept new time",
        "New time accepted",
      ),
    [runBooking],
  );
  const declineAlternative = useCallback(
    (id) =>
      runBooking(
        () => bookingsApi.declineAlternative(id),
        "decline new time",
        "New time declined",
      ),
    [runBooking],
  );
  const confirmBooking = useCallback(
    (id, meetLink) =>
      runBooking(
        () => bookingsApi.confirm(id, meetLink),
        "confirm session",
        "Session confirmed",
      ),
    [runBooking],
  );
  const declineBooking = useCallback(
    (id, reason) =>
      runBooking(
        () => bookingsApi.decline(id, reason),
        "decline request",
        "Request declined",
      ),
    [runBooking],
  );
  const proposeAlternative = useCallback(
    (id, slot) =>
      runBooking(
        () => bookingsApi.propose(id, slot),
        "propose new time",
        "New time sent",
      ),
    [runBooking],
  );
  const completeBooking = useCallback(
    (id, notes) =>
      runBooking(
        () => bookingsApi.complete(id, notes),
        "complete session",
        "Session marked completed",
      ),
    [runBooking],
  );
  const setBookingMeetLink = useCallback(
    (id, link) =>
      runBooking(
        () => bookingsApi.setMeetLink(id, link),
        "save meeting link",
        "Meeting link saved",
      ),
    [runBooking],
  );

  // --- paid session actions ------------------------------------------------
  const errToast = useCallback(
    (err, what, retry) =>
      addToast({
        title: `Could not ${what}`,
        message: apiMessage(err),
        type: "error",
        duration: retry && isRetryable(err) ? 8000 : 6000,
        action: retry && isRetryable(err) ? { label: "Retry", onClick: retry } : undefined,
      }),
    [addToast],
  );

  const replaceSession = useCallback(
    (updated) =>
      setSessions((list) =>
        list.some((b) => b.id === updated.id)
          ? list.map((b) => (b.id === updated.id ? updated : b))
          : [updated, ...list],
      ),
    [],
  );

  // Student: reserve a slot for 10 minutes. Resolves the LOCKED booking, or null (error already shown).
  const lockSession = useCallback(
    async (data) => {
      try {
        const booking = await sessionsApi.lock(data);
        replaceSession(booking);
        return booking;
      } catch (err) {
        errToast(err, "reserve this slot");
        return null;
      }
    },
    [replaceSession, errToast],
  );

  // Student: pay for a LOCKED booking. Resolves 'paid' | 'dismissed' | 'failed' | 'expired'.
  const paySession = useCallback(
    async (booking) => {
      let order;
      try {
        order = await sessionsApi.pay(booking.id);
      } catch (err) {
        errToast(err, "start payment");
        loadSessions();
        return err?.response?.data?.error?.code === "LOCK_EXPIRED" ? "expired" : "failed";
      }
      const result = await openCheckout({
        order,
        description: `${booking.durationMinutes}-min session with ${booking.mentor.name}`,
        prefill: { name: user.name, email: user.email, contact: user.phone || undefined },
      });
      if (result.status === "dismissed") return "dismissed";
      if (result.status === "failed") {
        // Persistent: the student must not miss a payment problem.
        addToast({
          title: "Payment failed",
          message: result.error || "Your payment could not be completed. You can try again.",
          type: "error",
          persistent: true,
        });
        return "failed";
      }
      try {
        await sessionsApi.verifyPayment({
          paymentId: order.paymentId,
          razorpayPaymentId: result.response.razorpay_payment_id,
          razorpayOrderId: result.response.razorpay_order_id,
          razorpaySignature: result.response.razorpay_signature,
        });
      } catch {
        // The webhook may still confirm it; reload and tell the student what to expect.
        addToast({
          // This is "wait a moment", not a failure, so it is a warning (it was red "error").
          title: "Confirming your payment",
          message: "We could not confirm it instantly. Your session will appear here shortly; if money was deducted it is refunded automatically if the booking fails.",
          type: "warning",
          persistent: true,
        });
        loadSessions();
        return "failed";
      }
      await loadSessions();
      addToast({
        title: "Session confirmed",
        message: "Your payment was received.",
        type: "success",
        duration: 5000,
        action: { label: "View session", tab: "mentorship" },
      });
      return "paid";
    },
    [user.name, user.email, user.phone, addToast, errToast, loadSessions],
  );

  const runSession = useCallback(
    async (fn, what, success) => {
      try {
        const res = await fn();
        if (res && res.id) replaceSession(res);
        else await loadSessions();
        if (success) addToast({ title: success, message: "", type: "success", duration: 2500 });
        return true;
      } catch (err) {
        errToast(err, what, () => runSession(fn, what, success));
        loadSessions();
        return false;
      }
    },
    [replaceSession, loadSessions, addToast, errToast],
  );

  const cancelSession = useCallback(
    (id, reason) => runSession(() => sessionsApi.cancel(id, reason), "cancel session", "Session cancelled"),
    [runSession],
  );
  const completeSession = useCallback(
    (id, notes) => runSession(() => sessionsApi.complete(id, notes), "complete session", "Session marked completed"),
    [runSession],
  );
  const saveSessionNotes = useCallback(
    (id, content, shared) => runSession(() => sessionsApi.saveNotes(id, content, shared), "save notes", "Notes saved"),
    [runSession],
  );
  const reviewSession = useCallback(
    (id, rating, comment) =>
      runSession(
        async () => {
          await sessionsApi.review(id, rating, comment);
          return sessionsApi.get(id);
        },
        "submit review",
        "Thanks for your review",
      ),
    [runSession],
  );
  // Resolves the Meet link (the server only opens it 10 minutes before the start), or null.
  const joinSession = useCallback(
    async (id) => {
      try {
        const res = await sessionsApi.join(id);
        return res?.meetLink || null;
      } catch (err) {
        errToast(err, "join session");
        return null;
      }
    },
    [errToast],
  );

  // The signed-in mentor's own availability (days, time slots, session fee) — stored in the database.
  const myAvailability = mySchedule;

  // Saves to the database; resolves true on success. The server validates the time windows.
  const saveMentorAvailability = useCallback(
    async (values) => {
      try {
        const saved = await mentorApi.saveSchedule(values);
        setMySchedule(saved);
        return true;
      } catch (err) {
        addToast({
          title: "Could not save availability",
          message: apiMessage(err),
          type: "error",
          duration: 5000,
        });
        return false;
      }
    },
    [addToast],
  );

  // Mentors as students see them: the directory from the API (availability and fee come from the database).
  const mentorDirectory = mentors;

  // Mentees = students who have booked this mentor (a roster endpoint can be merged in here later).
  const managedUsers = useMemo(() => {
    const seen = new Map();
    bookings.forEach((b) => {
      if (!b.studentId || seen.has(b.studentId)) return;
      seen.set(b.studentId, {
        id: b.studentId,
        name: b.studentName,
        email: "",
        role: "student",
        avatar: b.studentAvatar,
        assignedMentorId: b.mentorId,
        assignedMentorName: b.mentorName,
        status: "active",
      });
    });
    return Array.from(seen.values());
  }, [bookings]);

  const triggerSessionAlert = useCallback(
    (info) => {
      const booking =
        sessions.find(
          (b) => b.status === "confirmed" || b.status === "accepted",
        ) || sessions[0] || bookings[0];
      const mentorName =
        info?.mentorName || booking?.mentorName || "Faculty Mentor";
      const slot = info?.timeSlot || booking?.timeSlot || "14:00 - 14:45";
      const topic =
        info?.sessionTitle ||
        booking?.discussionTopic ||
        "UPSC Mentorship Discussion & Answer Review";
      const meetLink = info?.meetLink || booking?.meetLink || "";
      const mentorAvatar =
        info?.mentorAvatar ||
        booking?.mentorAvatar ||
        avatarFor(mentorName, "4C3FBF");

      addToast({
        title: "Study Session Starting Soon!",
        message: `Your 1-on-1 session with ${mentorName} on "${topic}" starts in 10 minutes.`,
        type: "session_starting",
        persistent: true, // time-critical: stays until the student joins or dismisses it
        metadata: {
          mentorName,
          mentorAvatar,
          sessionTitle: topic,
          timeSlot: slot,
          meetLink,
        },
        action: { label: "Join Room", tab: "mentorship" },
      });
      addNotification({
        title: "Scheduled Study Session Starting Soon",
        message: `Your 1-on-1 session with ${mentorName} (${slot}) on "${topic}" begins in 10 minutes.`,
        timestamp: "Just now",
        read: false,
        type: "session_alert",
        actionUrl: meetLink || undefined,
        actionLabel: meetLink ? "Join Session" : undefined,
      });
    },
    [bookings, addToast, addNotification],
  );

  // Deletes this student's planner data from the database (never sign-in data or other users).
  const resetAllDataToDefault = useCallback(async () => {
    try {
      await api.delete("/planner/data");
      setTasks([]);
      setStudySessions([]);
      setJournals([]);
      setLocalNotifications([]);
      setResources([]);
      setProfile({ ...DEFAULT_PROFILE });
      setServerBestStreak(0);
      await loadPlanner(); // re-fetch syllabus catalog with cleared progress
    } catch (err) {
      addToast({
        title: "Could not reset data",
        message: apiMessage(err),
        type: "error",
        duration: 5000,
      });
    }
  }, [loadPlanner, addToast]);

  // --- derived numbers -----------------------------------------------------
  const todayStats = useMemo(() => {
    const day = tasks.filter((t) => t.date === selectedDate);
    const done = day.filter((t) => t.status === "completed");
    return {
      totalTasks: day.length,
      completedTasks: done.length,
      studyMinutes: day.reduce((s, t) => s + (t.actualMinutesSpent || 0), 0),
      completionPercentage: day.length
        ? Math.round((done.length / day.length) * 100)
        : 0,
      plannedMinutes: day.reduce((s, t) => s + (t.estimatedMinutes || 0), 0),
    };
  }, [tasks, selectedDate]);

  const overallSyllabusProgress = useMemo(() => {
    const completedCount = syllabus.filter(
      (s) => s.status === "completed",
    ).length;
    return {
      completedCount,
      inProgressCount: syllabus.filter((s) => s.status === "in_progress")
        .length,
      needsRevisionCount: syllabus.filter((s) => s.status === "needs_revision")
        .length,
      totalCount: syllabus.length,
      percentage: syllabus.length
        ? Math.round((completedCount / syllabus.length) * 100)
        : 0,
    };
  }, [syllabus]);

  // --- profile photo (Cloudinary via the API; the URL is stored in Postgres) ---
  const uploadPhoto = useCallback(
    async (file) => {
      const form = new FormData();
      form.append("photo", file);
      try {
        const res = await api.post("/uploads/profile-photo", form, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        const url = res?.data?.data?.url;
        if (!url) throw new Error("No URL returned");
        setApiAvatar(url);
        setProfile((p) => ({ ...p, avatar: undefined }));
        addToast({
          title: "Photo updated",
          message: "Your profile photo has been saved.",
          type: "success",
          duration: 3000,
        });
        return url;
      } catch (err) {
        addToast({
          title: "Photo upload failed",
          message:
            err?.response?.data?.error?.message ||
            "Please try a smaller JPG, PNG or WebP image.",
          type: "error",
          duration: 5000,
        });
        return null;
      }
    },
    [addToast],
  );

  const value = {
    user,
    setUser,
    currentRole: role,
    theme,
    toggleTheme,
    activeTab,
    setActiveTab,
    selectedDate,
    setSelectedDate,
    tasks,
    addTask,
    updateTask,
    deleteTask,
    toggleTaskStatus,
    postponeTask,
    studySessions,
    recordStudySession,
    isTimerOpen,
    setIsTimerOpen,
    activeTimerTask,
    setActiveTimerTask,
    syllabus,
    updateTopicStatus,
    updateTopicNotes,
    linkResourceToTopic,
    addCustomTopic,
    resources,
    addResource,
    updateResource,
    deleteResource,
    journals,
    saveJournal,
    getJournalForDate,
    mentors: mentorDirectory,
    bookings,
    bookingsLoaded,
    reloadBookings: loadBookings,
    sessions,
    sessionsLoaded,
    reloadSessions: loadSessions,
    lockSession,
    paySession,
    cancelSession,
    completeSession,
    saveSessionNotes,
    reviewSession,
    joinSession,
    requestBooking,
    cancelBooking,
    acceptAlternative,
    declineAlternative,
    confirmBooking,
    declineBooking,
    proposeAlternative,
    completeBooking,
    setBookingMeetLink,
    managedUsers,
    myAvailability,
    saveMentorAvailability,
    scheduleLoaded,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    addNotification,
    toasts,
    addToast,
    dismissToast,
    triggerSessionAlert,
    soundEnabled,
    toggleSound,
    todayStats,
    overallSyllabusProgress,
    resetAllDataToDefault,
    plannerLoading,
    plannerError,
    reloadPlanner: loadPlanner,
    uploadPhoto,
  };

  return (
    <AppContext.Provider value={value}>
      <div className={`ms-dashboard ${theme}`}>{children}</div>
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
};
