import { normalizeRole } from "./auth.constants";

const TOKEN_KEY = "accessToken";
const USER_KEY = "user";

export function getUserDisplayName(user) {
  const profile = user?.studentProfile || user?.mentorProfile;
  const firstName = user?.firstName || profile?.firstName;
  const lastName = user?.lastName || profile?.lastName;
  const fullName = [firstName, lastName].filter(Boolean).join(" ").trim();
  return user?.name || fullName || "User";
}

/**
 * Persists the access token and user object after a successful
 * login/verification. Matches the backend's actual token field name
 * (`accessToken`, returned in the response body — see auth.service.js).
 *
 * Note on the localStorage choice: the backend's own architecture doc
 * recommends holding the access token in memory rather than localStorage,
 * since localStorage is readable by any script on the page (XSS risk).
 * localStorage is used here because it's what was asked for and it keeps
 * the session alive across a page refresh without extra plumbing. If you
 * want the safer option later, swap this for a React context/module-level
 * variable and re-fetch via /auth/refresh (cookie-based) on page load
 * instead of reading from storage.
 */
export function completeAuthSession(token, user) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function getStoredToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function getStoredUser() {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function clearAuthSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

/**
 * Role-based dashboard redirect. Reads the role the backend actually
 * returned — never derived from email, username, or which login form
 * (student/mentor) the person used.
 *
 * Backend role values used by this frontend are uppercase strings: "STUDENT" | "MENTOR"
 * (Prisma enum RoleName). Some backend responses nest it as
 * `user.role.name` (e.g. GET /auth/me) and some flatten it to `user.role`
 * (e.g. POST /auth/login) — both are handled here so callers don't have to
 * think about which shape they got.
 */
export function getDashboardPath(user) {
  const role = normalizeRole(user?.role);

  switch (role) {
    case "STUDENT":
      return "/student";
    case "MENTOR":
      return "/mentor";
    case "ADMIN":
      return "/admin";
    default:
      return "/";
  }
}

export function getAuthSession() {
  const token = getStoredToken();
  const user = getStoredUser();
  return { token, user };
}

export const logout = clearAuthSession;
export const getUser = getStoredUser;
export const getToken = getStoredToken;

// // Simple token management - just store and retrieve
// export const setToken = (token) => {
//   if (token) {
//     localStorage.setItem("token", token);
//   }
// };

// export const getToken = () => localStorage.getItem("token");

// export const isAuthenticated = () => !!getToken();

// export const logout = () => {
//   localStorage.removeItem("token");
//   localStorage.removeItem("user");
//   sessionStorage.clear();
// };

// export const setUser = (user) => {
//   if (user) {
//     localStorage.setItem("user", JSON.stringify(user));
//   }
// };

// export const getUser = () => {
//   try {
//     const user = localStorage.getItem("user");
//     return user ? JSON.parse(user) : null;
//   } catch {
//     localStorage.removeItem("user");
//     return null;
//   }
// };

// /** Decode minimal user info from JWT when localStorage user is missing */
// export const getUserFromToken = (token) => {
//   try {
//     if (!token) return null;
//     const payload = JSON.parse(atob(token.split(".")[1]));
//     if (!payload?.email && !payload?.id) return null;
//     return {
//       id: payload.id || payload.sub,
//       email: payload.email,
//       role: payload.role || "student",
//       name: payload.name || payload.email?.split("@")[0] || "User",
//     };
//   } catch {
//     return null;
//   }
// };

// /** Save token + user together (used after login / email verification) */
// export const completeAuthSession = (token, user) => {
//   if (token) setToken(token);
//   if (user) {
//     setUser(user);
//   } else if (token) {
//     const fromToken = getUserFromToken(token);
//     if (fromToken) setUser(fromToken);
//   }
// };

// /** Token + user for route guards (rebuilds user from JWT if needed) */
// export const getAuthSession = () => {
//   const token = getToken();
//   if (!token) return { token: null, user: null };

//   let user = getUser();
//   if (!user) {
//     user = getUserFromToken(token);
//     if (user) setUser(user);
//   }
//   return { token, user };
// };

// export const getDashboardPath = (user) => {
//   if (!user) return "/";
//   const role = user.role || "student";
//   return role === "mentor" ? "/mentor" : "/student";
// };

// export const hasValidSession = () => {
//   const { token, user } = getAuthSession();
//   return !!(token && user);
// };

// export const initializeAuth = () => {
//   const { token, user } = getAuthSession();
//   if (token && user) return { isAuthenticated: true, user };
//   return { isAuthenticated: false, user: null };
// };

// // Session storage helpers for temporary data
// export const setSessionData = (key, value) => {
//   try {
//     sessionStorage.setItem(key, JSON.stringify(value));
//   } catch (error) {
//     console.error('Error setting session data:', error);
//   }
// };

// export const getSessionData = (key) => {
//   try {
//     const data = sessionStorage.getItem(key);
//     return data ? JSON.parse(data) : null;
//   } catch (error) {
//     console.error('Error getting session data:', error);
//     return null;
//   }
// };

// // Clear specific session data
// export const clearSessionData = (key) => {
//   sessionStorage.removeItem(key);
// };

