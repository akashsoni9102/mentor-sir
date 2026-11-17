// import { normalizeRole } from "./auth.constants";

// const TOKEN_KEY = "accessToken";
// const USER_KEY = "user";

// export function getUserDisplayName(user) {
//   const profile = user?.studentProfile || user?.mentorProfile;
//   const firstName = user?.firstName || profile?.firstName;
//   const lastName = user?.lastName || profile?.lastName;
//   const fullName = [firstName, lastName].filter(Boolean).join(" ").trim();
//   return user?.name || fullName || "User";
// }

// /**
//  * Persists the access token and user object after a successful
//  * login/verification. Matches the backend's actual token field name
//  * (`accessToken`, returned in the response body — see auth.service.js).
//  *
//  * Note on the localStorage choice: the backend's own architecture doc
//  * recommends holding the access token in memory rather than localStorage,
//  * since localStorage is readable by any script on the page (XSS risk).
//  * localStorage is used here because it's what was asked for and it keeps
//  * the session alive across a page refresh without extra plumbing. If you
//  * want the safer option later, swap this for a React context/module-level
//  * variable and re-fetch via /auth/refresh (cookie-based) on page load
//  * instead of reading from storage.
//  */
// export function completeAuthSession(token, user) {
//   if (token) localStorage.setItem(TOKEN_KEY, token);
//   if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
// }

// export function getStoredToken() {
//   return localStorage.getItem(TOKEN_KEY);
// }

// export function getStoredUser() {
//   const raw = localStorage.getItem(USER_KEY);
//   if (!raw) return null;
//   try {
//     return JSON.parse(raw);
//   } catch {
//     return null;
//   }
// }

// export function clearAuthSession() {
//   localStorage.removeItem(TOKEN_KEY);
//   localStorage.removeItem(USER_KEY);
// }

// /**
//  * Role-based dashboard redirect. Reads the role the backend actually
//  * returned — never derived from email, username, or which login form
//  * (student/mentor) the person used.
//  *
//  * Backend role values used by this frontend are uppercase strings: "STUDENT" | "MENTOR"
//  * (Prisma enum RoleName). Some backend responses nest it as
//  * `user.role.name` (e.g. GET /auth/me) and some flatten it to `user.role`
//  * (e.g. POST /auth/login) — both are handled here so callers don't have to
//  * think about which shape they got.
//  */
// export function getDashboardPath(user) {
//   const role = normalizeRole(user?.role);

//   switch (role) {
//     case "STUDENT":
//       return "/student";
//     case "MENTOR":
//       return "/mentor";
//     case "ADMIN":
//       return "/admin";
//     default:
//       return "/";
//   }
// }

// export function getAuthSession() {
//   const token = getStoredToken();
//   const user = getStoredUser();
//   return { token, user };
// }

// export const logout = clearAuthSession;
// export const getUser = getStoredUser;
// export const getToken = getStoredToken;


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

const POST_LOGIN_KEY = "ms.postLoginPath";
const POST_LOGIN_TTL_MS = 30 * 60 * 1000;

/** Remember where to send the visitor right after they log in (expires after 30 minutes). */
export function setPostLoginPath(path) {
  try {
    sessionStorage.setItem(POST_LOGIN_KEY, JSON.stringify({ path, at: Date.now() }));
  } catch {
    // storage unavailable: login still works, they land on the dashboard
  }
}

/** Returns the remembered path once, then forgets it. */
export function consumePostLoginPath() {
  try {
    const raw = JSON.parse(sessionStorage.getItem(POST_LOGIN_KEY));
    sessionStorage.removeItem(POST_LOGIN_KEY);
    return raw?.path && Date.now() - raw.at < POST_LOGIN_TTL_MS ? raw.path : null;
  } catch {
    return null;
  }
}

export const logout = clearAuthSession;
export const getUser = getStoredUser;
export const getToken = getStoredToken;