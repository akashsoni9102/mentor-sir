import api from "../../../services/api/client";
import { clearAuthSession } from "../auth.utils";
import { normalizeRole, roleLabel } from "../auth.constants";

// ─────────────────────────────────────────────
// Error helpers
// ─────────────────────────────────────────────
// Backend error shape: { success: false, error: { code: "...", message: "..." } }

export function extractErrorMessage(error) {
  return (
    error.response?.data?.error?.message ||
    error.response?.data?.message ||
    error.message ||
    "Something went wrong."
  );
}

export function extractErrorCode(error) {
  return error.response?.data?.error?.code || null;
}

// ─────────────────────────────────────────────
// Response normalization
// ─────────────────────────────────────────────
// Backend success shape: { success: true, data: { ... } }
// This normalizer isolates UI components from that exact shape.

export function normalizeAuthResponse(payload) {
  const root = payload?.data ?? {};

  const rawUser = root.user ?? null;
  const role = rawUser
    ? typeof rawUser.role === "string"
      ? rawUser.role
      : rawUser.role?.name ?? null
    : null;

  return {
    success: payload?.success ?? true,
    message: root.message ?? payload?.message ?? "",
    token: root.accessToken ?? null,
    user: rawUser ? { ...rawUser, role } : null,
    email: root.email ?? rawUser?.email ?? null,
    // Backend signals "you must verify before you can log in" via
    // status === "PENDING" on the registration response.
    requiresVerification: root.status === "PENDING",
  };
}

// ─────────────────────────────────────────────
// Registration
// ─────────────────────────────────────────────
// Fields match the backend's Zod schemas exactly.

export async function registerStudent({ firstName, lastName, email, phone, password, acceptTerms }) {
  const res = await api.post("/auth/register/student", {
    firstName,
    lastName: lastName || undefined,
    email,
    phone: phone || undefined,
    password,
    acceptTerms,
  });
  return normalizeAuthResponse(res.data);
}

export async function registerMentor({ firstName, lastName, email, phone, password, acceptTerms }) {
  // Unlike student registration, the backend requires `phone` for mentors.
  const res = await api.post("/auth/register/mentor", {
    firstName,
    lastName: lastName || undefined,
    email,
    phone,
    password,
    acceptTerms,
  });
  return normalizeAuthResponse(res.data);
}

// ─────────────────────────────────────────────
// Login
// ─────────────────────────────────────────────
// The backend exposes a single POST /auth/login for every role. The role
// always comes from PostgreSQL, never from the client.

export async function loginUser({ email, password, loginAs, totpCode }) {
  const res = await api.post("/auth/login", { email, password, loginAs, totpCode });
  const response = normalizeAuthResponse(res.data);

  if (loginAs && response.user && normalizeRole(response.user.role) !== normalizeRole(loginAs)) {
    try {
      await api.post("/auth/logout", null, {
        headers: { Authorization: `Bearer ${response.token}` },
      });
    } catch {
      // The local session is still cleared below if backend cleanup fails.
    }
    clearAuthSession();

    const error = new Error(
      `This account is registered as a ${roleLabel(response.user.role)}. Please use ${roleLabel(response.user.role)} Login.`,
    );
    error.code = "ROLE_MISMATCH";
    throw error;
  }

  if (response.token) {
    try {
      const meResponse = await api.get("/auth/me", {
        headers: { Authorization: `Bearer ${response.token}` },
      });
      const me = meResponse.data?.data;
      if (me) {
        const role = typeof me.role === "string" ? me.role : me.role?.name ?? null;
        response.user = { ...me, role };
      }
    } catch {
      // Login remains successful if profile hydration is temporarily unavailable.
    }
  }

  return response;
}

// ─────────────────────────────────────────────
// Email verification
// ─────────────────────────────────────────────
// The backend's verify-email endpoint takes exactly one field: a long
// opaque token (POST /auth/verify-email, body: { token }).

export async function verifyEmail({ token }) {
  const res = await api.get("/auth/verify-email", { params: { token } });
  const result = {
    success: res.data?.success === true,
    message: res.data?.data?.message || res.data?.message || "Email verified.",
    token: res.data?.data?.accessToken || null,
    user: res.data?.data?.user || null,
  };

  // The backend's verifyEmail service returns a lean user
  // ({id, email, role, status} — no profile/name), unlike /auth/login
  // which this file already enriches via an extra /auth/me call below.
  // Without the same enrichment here, a person landed on their dashboard
  // immediately after verifying and saw "Hello, User!" instead of their
  // actual name until the next background session check happened to
  // overwrite it. Same fix, same reason, applied to this endpoint too.
  if (result.token && result.user) {
    try {
      const meResponse = await api.get("/auth/me", {
        headers: { Authorization: `Bearer ${result.token}` },
      });
      const me = meResponse.data?.data;
      if (me) {
        const role = typeof me.role === "string" ? me.role : me.role?.name ?? null;
        result.user = { ...me, role };
      }
    } catch {
      // Verification itself already succeeded; keep the lean user rather
      // than fail the whole flow over a profile-hydration hiccup.
    }
  }

  return result;
}

export async function resendVerification({ email }) {
  const res = await api.post("/auth/resend-verification", { email });
  return normalizeAuthResponse(res.data);
}

// ─────────────────────────────────────────────
// Session
// ─────────────────────────────────────────────

export async function getCurrentUser(accessToken) {
  const config = accessToken
    ? { headers: { Authorization: `Bearer ${accessToken}` } }
    : undefined;
  const res = await api.get("/auth/me", config);
  const user = res.data?.data ?? null;
  if (!user) return null;
  const role = typeof user.role === "string" ? user.role : user.role?.name ?? null;
  return { ...user, role };
}

export async function logoutUser() {
  try {
    await api.post("/auth/logout");
  } finally {
    // Always clear local state even if the network call fails
  }
}

// ─────────────────────────────────────────────
// Forgot / Reset password (for future use)
// ─────────────────────────────────────────────

export async function forgotPassword({ email }) {
  const res = await api.post("/auth/forgot-password", { email });
  return normalizeAuthResponse(res.data);
}

export async function resetPassword({ token, password }) {
  const res = await api.post("/auth/reset-password", { token, password });
  return normalizeAuthResponse(res.data);
}

export async function changePassword({ currentPassword, newPassword }) {
  const res = await api.post("/auth/change-password", { currentPassword, newPassword });
  return normalizeAuthResponse(res.data);
}

export const login = loginUser;
export const signup = async (payload) => {
  const register = payload.role === "mentor" ? registerMentor : registerStudent;
  return register({
    firstName: payload.firstName,
    lastName: payload.lastName,
    email: payload.email,
    phone: payload.phone || payload.mobile,
    password: payload.password,
    acceptTerms: payload.acceptTerms ?? true,
  });
};

export const verifyOTP = verifyEmail;

export default api;


// import api from "../../../services/api/client";
// import { clearAuthSession } from "../auth.utils";
// import { normalizeRole, roleLabel } from "../auth.constants";

// // ─────────────────────────────────────────────
// // Error helpers
// // ─────────────────────────────────────────────
// // Backend error shape: { success: false, error: { code: "...", message: "..." } }

// export function extractErrorMessage(error) {
//   return (
//     error.response?.data?.error?.message ||
//     error.response?.data?.message ||
//     error.message ||
//     "Something went wrong."
//   );
// }

// export function extractErrorCode(error) {
//   return error.response?.data?.error?.code || null;
// }

// // ─────────────────────────────────────────────
// // Response normalization
// // ─────────────────────────────────────────────
// // Backend success shape: { success: true, data: { ... } }
// // This normalizer isolates UI components from that exact shape.

// export function normalizeAuthResponse(payload) {
//   const root = payload?.data ?? {};

//   const rawUser = root.user ?? null;
//   const role = rawUser
//     ? typeof rawUser.role === "string"
//       ? rawUser.role
//       : rawUser.role?.name ?? null
//     : null;

//   return {
//     success: payload?.success ?? true,
//     message: root.message ?? payload?.message ?? "",
//     token: root.accessToken ?? null,
//     user: rawUser ? { ...rawUser, role } : null,
//     email: root.email ?? rawUser?.email ?? null,
//     // Backend signals "you must verify before you can log in" via
//     // status === "PENDING" on the registration response.
//     requiresVerification: root.status === "PENDING",
//   };
// }

// // ─────────────────────────────────────────────
// // Registration
// // ─────────────────────────────────────────────
// // Fields match the backend's Zod schemas exactly.

// export async function registerStudent({ firstName, lastName, email, phone, password, acceptTerms }) {
//   const res = await api.post("/auth/register/student", {
//     firstName,
//     lastName: lastName || undefined,
//     email,
//     phone: phone || undefined,
//     password,
//     acceptTerms,
//   });
//   return normalizeAuthResponse(res.data);
// }

// export async function registerMentor({ firstName, lastName, email, phone, password, acceptTerms }) {
//   // Unlike student registration, the backend requires `phone` for mentors.
//   const res = await api.post("/auth/register/mentor", {
//     firstName,
//     lastName: lastName || undefined,
//     email,
//     phone,
//     password,
//     acceptTerms,
//   });
//   return normalizeAuthResponse(res.data);
// }

// // ─────────────────────────────────────────────
// // Login
// // ─────────────────────────────────────────────
// // The backend exposes a single POST /auth/login for every role. The role
// // always comes from PostgreSQL, never from the client.

// export async function loginUser({ email, password, loginAs, totpCode }) {
//   const res = await api.post("/auth/login", { email, password, loginAs, totpCode });
//   const response = normalizeAuthResponse(res.data);

//   if (loginAs && response.user && normalizeRole(response.user.role) !== normalizeRole(loginAs)) {
//     try {
//       await api.post("/auth/logout", null, {
//         headers: { Authorization: `Bearer ${response.token}` },
//       });
//     } catch {
//       // The local session is still cleared below if backend cleanup fails.
//     }
//     clearAuthSession();

//     const error = new Error(
//       `This account is registered as a ${roleLabel(response.user.role)}. Please use ${roleLabel(response.user.role)} Login.`,
//     );
//     error.code = "ROLE_MISMATCH";
//     throw error;
//   }

//   if (response.token) {
//     try {
//       const meResponse = await api.get("/auth/me", {
//         headers: { Authorization: `Bearer ${response.token}` },
//       });
//       const me = meResponse.data?.data;
//       if (me) {
//         const role = typeof me.role === "string" ? me.role : me.role?.name ?? null;
//         response.user = { ...me, role };
//       }
//     } catch {
//       // Login remains successful if profile hydration is temporarily unavailable.
//     }
//   }

//   return response;
// }

// // ─────────────────────────────────────────────
// // Email verification
// // ─────────────────────────────────────────────
// // The backend's verify-email endpoint takes exactly one field: a long
// // opaque token (POST /auth/verify-email, body: { token }).

// export async function verifyEmail({ token }) {
//   const res = await api.get("/auth/verify-email", { params: { token } });
//   return {
//     success: res.data?.success === true,
//     message: res.data?.data?.message || res.data?.message || "Email verified.",
//     token: res.data?.data?.accessToken || null,
//     user: res.data?.data?.user || null,
//   };
// }

// export async function resendVerification({ email }) {
//   const res = await api.post("/auth/resend-verification", { email });
//   return normalizeAuthResponse(res.data);
// }

// // ─────────────────────────────────────────────
// // Session
// // ─────────────────────────────────────────────

// export async function getCurrentUser(accessToken) {
//   const config = accessToken
//     ? { headers: { Authorization: `Bearer ${accessToken}` } }
//     : undefined;
//   const res = await api.get("/auth/me", config);
//   const user = res.data?.data ?? null;
//   if (!user) return null;
//   const role = typeof user.role === "string" ? user.role : user.role?.name ?? null;
//   return { ...user, role };
// }

// export async function logoutUser() {
//   try {
//     await api.post("/auth/logout");
//   } finally {
//     // Always clear local state even if the network call fails
//   }
// }

// // ─────────────────────────────────────────────
// // Forgot / Reset password (for future use)
// // ─────────────────────────────────────────────

// export async function forgotPassword({ email }) {
//   const res = await api.post("/auth/forgot-password", { email });
//   return normalizeAuthResponse(res.data);
// }

// export async function resetPassword({ token, password }) {
//   const res = await api.post("/auth/reset-password", { token, password });
//   return normalizeAuthResponse(res.data);
// }

// export async function changePassword({ currentPassword, newPassword }) {
//   const res = await api.post("/auth/change-password", { currentPassword, newPassword });
//   return normalizeAuthResponse(res.data);
// }

// export const login = loginUser;
// export const signup = async (payload) => {
//   const register = payload.role === "mentor" ? registerMentor : registerStudent;
//   return register({
//     firstName: payload.firstName,
//     lastName: payload.lastName,
//     email: payload.email,
//     phone: payload.phone || payload.mobile,
//     password: payload.password,
//     acceptTerms: payload.acceptTerms ?? true,
//   });
// };

// export const verifyOTP = verifyEmail;

// export default api;
