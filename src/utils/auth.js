// Simple token management - just store and retrieve
export const setToken = (token) => {
  if (token) {
    localStorage.setItem("token", token);
  }
};

export const getToken = () => localStorage.getItem("token");

export const isAuthenticated = () => !!getToken();

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  sessionStorage.clear();
};

export const setUser = (user) => {
  if (user) {
    localStorage.setItem("user", JSON.stringify(user));
  }
};

export const getUser = () => {
  try {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  } catch {
    localStorage.removeItem("user");
    return null;
  }
};

/** Decode minimal user info from JWT when localStorage user is missing */
export const getUserFromToken = (token) => {
  try {
    if (!token) return null;
    const payload = JSON.parse(atob(token.split(".")[1]));
    if (!payload?.email && !payload?.id) return null;
    return {
      id: payload.id || payload.sub,
      email: payload.email,
      role: payload.role || "student",
      name: payload.name || payload.email?.split("@")[0] || "User",
    };
  } catch {
    return null;
  }
};

/** Save token + user together (used after login / OTP / OAuth) */
export const completeAuthSession = (token, user) => {
  if (token) setToken(token);
  if (user) {
    setUser(user);
  } else if (token) {
    const fromToken = getUserFromToken(token);
    if (fromToken) setUser(fromToken);
  }
};

/** Token + user for route guards (rebuilds user from JWT if needed) */
export const getAuthSession = () => {
  const token = getToken();
  if (!token) return { token: null, user: null };

  let user = getUser();
  if (!user) {
    user = getUserFromToken(token);
    if (user) setUser(user);
  }
  return { token, user };
};

export const getDashboardPath = (user) => {
  if (!user) return "/";
  const role = user.role || "student";
  return role === "mentor" ? "/mentor" : "/student";
};

export const hasValidSession = () => {
  const { token, user } = getAuthSession();
  return !!(token && user);
};

export const initializeAuth = () => {
  const { token, user } = getAuthSession();
  if (token && user) return { isAuthenticated: true, user };
  return { isAuthenticated: false, user: null };
};

// Session storage helpers for temporary data
export const setSessionData = (key, value) => {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Error setting session data:', error);
  }
};

export const getSessionData = (key) => {
  try {
    const data = sessionStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error getting session data:', error);
    return null;
  }
};

// Clear specific session data
export const clearSessionData = (key) => {
  sessionStorage.removeItem(key);
};

