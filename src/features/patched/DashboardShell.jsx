import React, { useEffect, useRef, useState } from "react";
import {
  Bell,
  Sun,
  Moon,
  Clock,
  Flame,
  LayoutDashboard,
  CalendarCheck,
  BookOpenCheck,
  Library,
  BookHeart,
  BarChart3,
  Users2,
  Settings,
  CalendarClock,
  GraduationCap,
  LifeBuoy,
  LogOut,
  Menu,
  User,
  ChevronDown,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import * as authUtils from "../../auth/auth.utils";
import { useApp } from "../context/AppContext";
import { FocusTimer } from "./FocusTimer";
import { ToastContainer } from "./ToastContainer";
import { NotificationDrawer } from "./NotificationDrawer";

// Tab ids are what the views pass to setActiveTab().
export const NAV = {
  student: [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "planner", label: "Study Planner", icon: CalendarCheck },
    { id: "syllabus", label: "UPSC Syllabus", icon: BookOpenCheck },
    { id: "resources", label: "Resources & Books", icon: Library },
    { id: "journal", label: "Daily Journal", icon: BookHeart },
    { id: "analytics", label: "Progress Analytics", icon: BarChart3 },
    { id: "mentorship", label: "Mentorship", icon: Users2 },
    { id: "support", label: "Support & Help", icon: LifeBuoy },
    { id: "profile", label: "Profile & Settings", icon: Settings },
  ],
  mentor: [
    { id: "mentor_overview", label: "Overview", icon: LayoutDashboard },
    { id: "mentor_students", label: "My Students", icon: Users2 },
    { id: "mentor_requests", label: "Session Requests", icon: CalendarClock },
    {
      id: "mentor_availability",
      label: "Availability & Slots",
      icon: CalendarCheck,
    },
    { id: "mentor_support", label: "Support & Help", icon: LifeBuoy },
    { id: "mentor_profile", label: "Profile & Settings", icon: Settings },
  ],
};

// Signs the user out. Uses the logout helper from your auth utils if it has one; otherwise clears the stored
// sign-in data (tokens / user) and reloads the home page so the whole app picks up the signed-out state.
// Planner data (keys starting with "mentorsir:") is kept.
const LOGOUT_HELPERS = [
  "logout",
  "signOut",
  "logoutUser",
  "clearAuthSession",
  "clearAuth",
  "clearSession",
  "removeAuthSession",
];

function defaultSignOut() {
  try {
    const helper = LOGOUT_HELPERS.map((n) => authUtils[n]).find(
      (fn) => typeof fn === "function",
    );
    if (helper) helper();
  } catch {
    // fall through to the manual cleanup below
  }
  [window.localStorage, window.sessionStorage].forEach((store) => {
    try {
      Object.keys(store)
        .filter(
          (k) => !k.startsWith("mentorsir:") && /token|auth|^user$/i.test(k),
        )
        .forEach((k) => store.removeItem(k));
    } catch {
      // storage unavailable
    }
  });
  window.location.assign("/");
}

/** Sidebar contents. Rendered in the desktop column and inside the mobile drawer. */
function SidebarContent({ items, onNavigate }) {
  const { currentRole, activeTab, setActiveTab, user, todayStats } = useApp();

  return (
    <>
      <nav className="space-y-1">
        {items.map((link) => {
          const Icon = link.icon;
          const isActive = activeTab === link.id;
          return (
            <motion.button
              key={link.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setActiveTab(link.id);
                onNavigate?.();
              }}
              className={`relative w-full flex items-center px-3.5 py-2.5 rounded-xl text-xs transition-all duration-200 cursor-pointer ${
                isActive
                  ? "text-white font-bold shadow-md shadow-purple-600/25"
                  : "text-slate-600 dark:text-slate-400 hover:text-purple-700 dark:hover:text-slate-100 hover:bg-purple-50/80 dark:hover:bg-slate-800/50 font-semibold"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active-tab"
                  className="absolute inset-0 bg-gradient-to-r from-[#8257F5] to-[#5B35D5] rounded-xl"
                  transition={{ type: "spring", stiffness: 350, damping: 28 }}
                />
              )}
              <div className="relative z-10 flex items-center gap-3 min-w-0">
                <Icon
                  className={`w-4 h-4 shrink-0 ${isActive ? "text-white" : "text-slate-400"}`}
                />
                <span className="truncate">{link.label}</span>
              </div>
            </motion.button>
          );
        })}
      </nav>

      {currentRole === "student" && (
        <div className="mt-4 pt-3 border-t border-slate-200/80 dark:border-purple-500/15">
          <div className="p-3 rounded-2xl bg-gradient-to-br from-purple-50 dark:from-purple-950/40 to-slate-100/60 dark:to-slate-900/60 border border-purple-200 dark:border-purple-500/20">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5 text-amber-500">
                <Flame className="w-4 h-4 fill-amber-500 text-amber-500" />
                <span className="text-xs font-bold text-slate-900 dark:text-white">
                  {user.currentStreak} Days
                </span>
              </div>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                Streak
              </span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-gradient-to-r from-amber-400 to-purple-500 h-full rounded-full transition-all duration-500"
                style={{
                  width: `${Math.min(100, todayStats.completionPercentage)}%`,
                }}
              />
            </div>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-2 font-medium">
              Today: {todayStats.completedTasks}/{todayStats.totalTasks} tasks (
              {todayStats.completionPercentage}%)
            </p>
          </div>
        </div>
      )}
    </>
  );
}

function Brand({ className = "" }) {
  return (
    <Link
      to="/"
      className={`flex items-center gap-2 shrink-0 ${className}`}
      aria-label="Back to website"
      title="Back to website"
    >
      <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#8257F5] to-[#5B35D5] flex items-center justify-center shadow-md shadow-purple-600/30">
        <GraduationCap className="w-4 h-4 text-white" />
      </span>
      <span className="hidden lg:block text-sm font-extrabold text-slate-900 dark:text-white tracking-tight">
        MentorSir
      </span>
    </Link>
  );
}

/** Avatar + name open this one dropdown. Closes on outside click or Escape. */
function ProfileMenu({ items, onSignOut }) {
  const { user, setActiveTab } = useApp();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const profileTab = items.find((i) => i.id === "profile" || i.id === "mentor_profile")?.id;
  const hasProfile = Boolean(profileTab);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const goProfile = () => {
    setActiveTab(profileTab);
    setOpen(false);
  };

  const itemClass =
    "w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-purple-50 dark:hover:bg-slate-800/70 transition-colors cursor-pointer text-left";

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Open profile menu"
        className="flex items-center gap-2 pl-1.5 pr-1.5 sm:pr-2 py-1 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors cursor-pointer"
      >
        <img
          src={user.avatar}
          alt={user.name}
          className="w-8 h-8 rounded-full object-cover ring-2 ring-purple-500/40"
        />
        <span className="hidden sm:block text-xs font-semibold text-slate-900 dark:text-slate-200 truncate max-w-[120px]">
          {user.name}
        </span>
        <ChevronDown
          className={`hidden sm:block w-3.5 h-3.5 text-slate-400 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full mt-2 w-60 max-w-[calc(100vw-1.5rem)] rounded-2xl p-1.5 z-50 bg-white dark:bg-[#0E1630] border border-slate-200 dark:border-purple-500/20 shadow-xl shadow-purple-900/20"
          >
            <div className="px-3 py-2.5 mb-1">
              <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                {user.name}
              </p>
              {user.email && (
                <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                  {user.email}
                </p>
              )}
            </div>
            {hasProfile && (
              <>
                <button
                  role="menuitem"
                  onClick={goProfile}
                  className={itemClass}
                >
                  <User className="w-4 h-4 text-slate-400" /> My Profile
                </button>
                <button
                  role="menuitem"
                  onClick={goProfile}
                  className={itemClass}
                >
                  <Settings className="w-4 h-4 text-slate-400" /> Profile &amp;
                  Settings
                </button>
                <div className="my-1.5 border-t border-slate-200 dark:border-purple-500/15" />
              </>
            )}
            <button
              role="menuitem"
              onClick={() => {
                setOpen(false);
                (onSignOut || defaultSignOut)();
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer text-left"
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function TopBar({ title, items, onSignOut, onOpenMenu }) {
  const {
    currentRole,
    theme,
    toggleTheme,
    notifications,
    setIsTimerOpen,
    todayStats,
  } = useApp();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <>
      <header className="ms-topbar relative z-30 shrink-0 w-full h-14 sm:h-16 px-3 sm:px-5 flex items-center justify-between gap-2 sm:gap-4">
        <div className="flex items-center gap-2 sm:gap-4 min-w-0">
          <button
            onClick={onOpenMenu}
            className="md:hidden p-2 -ml-1 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors cursor-pointer shrink-0"
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <Brand className="hidden sm:flex" />
          <div className="min-w-0 sm:pl-4 sm:border-l border-slate-200 dark:border-purple-500/15">
            <p className="text-[10px] uppercase tracking-wider font-bold text-purple-700 dark:text-purple-300 truncate">
              {currentRole === "mentor"
                ? "Mentor workspace"
                : "Aspirant workspace"}
            </p>
            <h1 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white truncate">
              {title}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-1 sm:gap-2.5 shrink-0">
          {currentRole === "student" && (
            <button
              onClick={() => setIsTimerOpen(true)}
              className="hidden sm:flex items-center gap-1.5 px-2.5 md:px-3 py-1.5 rounded-xl bg-purple-500/15 hover:bg-purple-500/25 border border-purple-500/25 text-purple-700 dark:text-purple-300 text-xs font-semibold transition-all cursor-pointer"
              title="Start Pomodoro Focus Timer"
              aria-label="Focus Timer"
            >
              <Clock className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Focus Timer</span>
              {todayStats.studyMinutes > 0 && (
                <span className="text-[10px] px-1.5 bg-purple-600/30 rounded text-purple-800 dark:text-purple-200 font-bold">
                  {Math.round(todayStats.studyMinutes / 60)}h
                </span>
              )}
            </button>
          )}

          <button
            onClick={() => setDrawerOpen(true)}
            className="relative p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors cursor-pointer"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unread > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-purple-500 ring-2 ring-white dark:ring-[#0B1026]" />
            )}
          </button>

          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl text-slate-700 dark:text-slate-300 bg-slate-100/80 dark:bg-slate-900/60 hover:bg-purple-50 dark:hover:bg-slate-800/80 border border-slate-200/90 dark:border-purple-500/20 transition-all cursor-pointer"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-purple-700" />
            )}
          </button>

          <div className="pl-1 sm:pl-2 sm:border-l border-slate-200 dark:border-purple-500/15">
            <ProfileMenu items={items} onSignOut={onSignOut} />
          </div>
        </div>
      </header>

      <NotificationDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />
    </>
  );
}

/** Mobile navigation drawer (below the md breakpoint). */
function MobileDrawer({ open, onClose, items }) {
  const { currentRole, setIsTimerOpen } = useApp();

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="md:hidden fixed inset-0 z-40">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 36 }}
            className="ms-sidebar absolute inset-y-0 left-0 w-72 max-w-[85vw] flex flex-col bg-white dark:bg-[#0B1026]"
            aria-label="Navigation"
          >
            <div className="h-14 px-4 flex items-center justify-between shrink-0 border-b border-slate-200 dark:border-purple-500/15">
              <Brand />
              <span className="text-sm font-extrabold text-slate-900 dark:text-white -ml-1 mr-auto pl-2">
                MentorSir
              </span>
              <button
                onClick={onClose}
                className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 cursor-pointer"
                aria-label="Close navigation menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 min-h-0 overflow-y-auto p-3">
              {currentRole === "student" && (
                <button
                  onClick={() => {
                    onClose();
                    setIsTimerOpen(true);
                  }}
                  className="sm:hidden w-full mb-3 flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-purple-500/15 border border-purple-500/25 text-purple-700 dark:text-purple-300 text-xs font-semibold cursor-pointer"
                >
                  <Clock className="w-4 h-4" /> Focus Timer
                </button>
              )}
              <SidebarContent items={items} onNavigate={onClose} />
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

/**
 * Layout used by both dashboards. A column that fills the screen:
 *   1. full-width top bar (logo, page title, actions, profile menu)
 *   2. a row below it: sidebar (own scroll) + main content (own scroll)
 * On small screens the sidebar becomes a drawer opened from the top bar.
 *
 * `views` maps a tab id to the component to show. Unknown tabs fall back to `fallbackTab`.
 */
export function DashboardShell({ role, views, fallbackTab, onSignOut }) {
  const { activeTab, toasts, dismissToast } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const items = NAV[role];
  const tab = views[activeTab] ? activeTab : fallbackTab;
  const View = views[tab];
  const title = items.find((i) => i.id === tab)?.label || "";

  return (
    <div className="relative h-full w-full flex flex-col overflow-hidden">
      <TopBar
        title={title}
        items={items}
        onSignOut={onSignOut}
        onOpenMenu={() => setMenuOpen(true)}
      />

      <div className="flex flex-1 min-h-0">
        <aside className="ms-sidebar hidden md:flex flex-col w-60 lg:w-64 shrink-0 overflow-y-auto overflow-x-hidden p-3 lg:p-4">
          <SidebarContent items={items} />
        </aside>

        <main className="flex-1 min-w-0 overflow-y-auto overflow-x-hidden p-3 sm:p-5 lg:p-8">
          <div className="w-full max-w-7xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${role}_${tab}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              >
                <View />
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>

      <MobileDrawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        items={items}
      />
      <FocusTimer />
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
