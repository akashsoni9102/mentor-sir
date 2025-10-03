// Simple token management - just store and retrieve
export const setToken = (token) => {
  if (token) {
    localStorage.setItem("token", token);
  }
};

// Simple token retrieval
export const getToken = () => {
  return localStorage.getItem("token");
};

// Check if user is logged in
export const isAuthenticated = () => {
  return !!getToken();
};

// Simple logout function
export const logout = () => {
  console.log('Logout function called');
  console.log('Before logout - Token:', !!localStorage.getItem("token"));
  console.log('Before logout - User:', !!localStorage.getItem("user"));
  
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  sessionStorage.clear();
  
  console.log('After logout - Token:', !!localStorage.getItem("token"));
  console.log('After logout - User:', !!localStorage.getItem("user"));
};

// Simple user info management
export const setUser = (user) => {
  if (user) {
    localStorage.setItem("user", JSON.stringify(user));
  }
};

// Simple user retrieval
export const getUser = () => {
  try {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  } catch (error) {
    console.error('Error parsing user data:', error);
    localStorage.removeItem("user");
    return null;
  }
};

// Simple authentication check
export const hasValidSession = () => {
  return isAuthenticated() && getUser() !== null;
};

// Initialize authentication state on app load
export const initializeAuth = () => {
  try {
    const token = getToken();
    const user = getUser();
    
    console.log('Initializing auth - Token:', !!token, 'User:', !!user);
    
    if (token && user) {
      return { isAuthenticated: true, user };
    }
    
    return { isAuthenticated: false, user: null };
  } catch (error) {
    console.error('Error initializing auth:', error);
    return { isAuthenticated: false, user: null };
  }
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

