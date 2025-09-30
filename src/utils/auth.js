// Save token
export const setToken = (token) => localStorage.setItem("token", token);

// Get token
export const getToken = () => localStorage.getItem("token");

// Check if user is logged in
export const isAuthenticated = () => !!localStorage.getItem("token");

// Remove token and user (logout)
export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

// Save user info
export const setUser = (user) => localStorage.setItem("user", JSON.stringify(user));

// Get user info
export const getUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

