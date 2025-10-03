// Token management with expiration
export const setToken = (token) => {
  if (token) {
    localStorage.setItem("token", token);
    // Set token timestamp for expiration checking
    localStorage.setItem("token_timestamp", Date.now().toString());
  }
};

// Get token with expiration check
export const getToken = () => {
  const token = localStorage.getItem("token");
  const timestamp = localStorage.getItem("token_timestamp");
  
  if (!token || !timestamp) {
    return null;
  }
  
  // Check if token is older than 24 hours (adjust as needed)
  const tokenAge = Date.now() - parseInt(timestamp);
  const maxAge = 24 * 60 * 60 * 1000; // 24 hours in milliseconds
  
  if (tokenAge > maxAge) {
    // Token expired, clean up directly to avoid circular reference
    localStorage.removeItem("token");
    localStorage.removeItem("token_timestamp");
    localStorage.removeItem("user");
    localStorage.removeItem("user_timestamp");
    return null;
  }
  
  return token;
};

// Check if user is logged in with valid token
export const isAuthenticated = () => {
  const token = getToken(); // This will check expiration
  return !!token;
};

// Enhanced logout function
export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("token_timestamp");
  localStorage.removeItem("user");
  sessionStorage.clear();
};

// Save user info with timestamp
export const setUser = (user) => {
  if (user) {
    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("user_timestamp", Date.now().toString());
  }
};

// Get user info with validation
export const getUser = () => {
  try {
    const user = localStorage.getItem("user");
    const timestamp = localStorage.getItem("user_timestamp");
    
    if (!user || !timestamp) {
      return null;
    }
    
    // Check if user data is still valid (same timeframe as token)
    const userAge = Date.now() - parseInt(timestamp);
    const maxAge = 24 * 60 * 60 * 1000; // 24 hours
    
    if (userAge > maxAge) {
      // Direct cleanup to avoid circular reference
      localStorage.removeItem("token");
      localStorage.removeItem("token_timestamp");
      localStorage.removeItem("user");
      localStorage.removeItem("user_timestamp");
      return null;
    }
    
    return JSON.parse(user);
  } catch (error) {
    console.error('Error parsing user data:', error);
    // Direct cleanup to avoid circular reference
    localStorage.removeItem("token");
    localStorage.removeItem("token_timestamp");
    localStorage.removeItem("user");
    localStorage.removeItem("user_timestamp");
    return null;
  }
};

// Initialize authentication state on app load
export const initializeAuth = async () => {
  try {
    const token = getToken();
    const user = getUser();
    
    if (!token || !user) {
      return { isAuthenticated: false, user: null };
    }
    
    // Optionally verify token with server
    return { isAuthenticated: true, user };
  } catch (error) {
    console.error('Error initializing auth:', error);
    // Direct cleanup to avoid circular reference
    localStorage.removeItem("token");
    localStorage.removeItem("token_timestamp");
    localStorage.removeItem("user");
    localStorage.removeItem("user_timestamp");
    return { isAuthenticated: false, user: null };
  }
};

// Refresh token timestamp (call this on successful API requests)
export const refreshTokenTimestamp = () => {
  const token = localStorage.getItem("token");
  if (token) {
    localStorage.setItem("token_timestamp", Date.now().toString());
    localStorage.setItem("user_timestamp", Date.now().toString());
  }
};

// Check if user data exists and is valid
export const hasValidSession = () => {
  return isAuthenticated() && getUser() !== null;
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

