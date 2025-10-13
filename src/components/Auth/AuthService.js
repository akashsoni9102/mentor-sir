import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

const authAPI = axios.create({
  baseURL: `${API_URL}/auth`,
  timeout: 10000,
});

// Attach token if exists
authAPI.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const authService = {
  // Signup user
  signup: async (userData) => {
    try {
      const response = await authAPI.post("/signup", userData, {
        headers: { "Content-Type": "application/json" },
      });
      // Returns { success, message }
      return response.data;
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || err.message,
      };
    }
  },

  // Login user
  login: async (credentials) => {
    try {
      const response = await authAPI.post("/login", credentials);
      // Returns { success, message, token?, user? }
      return response.data;
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || err.message,
      };
    }
  },

  // Verify OTP
  verifyOTP: async ({ email, otp }) => {
    try {
      const response = await authAPI.post("/verifyOtp", { email, otp });
      // Returns { success, message, token?, user? }
      return response.data;
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || err.message,
      };
    }
  },
};

export default authService;
