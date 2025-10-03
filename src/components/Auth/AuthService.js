import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

// Create axios instance with base configuration
const authAPI = axios.create({
  baseURL: `${API_URL}/auth`,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to include auth token
authAPI.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Add response interceptor to handle token expiration
authAPI.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.reload(); // Refresh to show login state
    }
    return Promise.reject(error);
  }
);

// Authentication service functions
export const authService = {
  // User signup/registration
  signup: async (userData) => {
    try {
      const response = await authAPI.post('/signup', userData);
      
      console.log('Signup API response:', response.data);
      
      // Handle different types of responses
      const success = response.data.success !== false; // Default to true unless explicitly false
      
      return {
        success: success,
        data: response.data,
        message: response.data.msg || response.data.message,
        requiresOtp: response.data.msg && response.data.msg.includes('OTP sent')
      };
    } catch (error) {
      console.error('Signup API error:', error);
      throw {
        success: false,
        message: error.response?.data?.msg || error.response?.data?.message || 'Registration failed. Please try again.',
        error: error.response?.data
      };
    }
  },

  // User login
  login: async (credentials) => {
    try {
      const response = await authAPI.post('/login', credentials);
      
      // Handle both success and failure responses from the server
      const success = response.data.success !== false; // Default to true unless explicitly false
      
      if (success && response.data.token) {
        return {
          success: true,
          data: response.data,
          message: response.data.msg,
          token: response.data.token,
          user: response.data.user
        };
      } else {
        // Server returned success: false or no token
        return {
          success: false,
          data: response.data,
          message: response.data.msg || 'Invalid credentials. Please check your email and password.'
        };
      }
    } catch (error) {
      // Network or server error
      throw {
        success: false,
        message: error.response?.data?.msg || 'Login failed. Please check your credentials.',
        error: error.response?.data
      };
    }
  },

  // OTP verification
  verifyOTP: async (email, otp) => {
    try {
      console.log('Sending OTP verification request:', { email, otp });
      const response = await authAPI.post('/verifyOtp', { email, otp });
      
      console.log('OTP API raw response:', response.data);
      
      // Handle both success and failure responses from the server
      const success = response.data.success !== false; // Default to true unless explicitly false
      
      return {
        success: success,
        data: response.data,
        message: response.data.msg || response.data.message,
        token: response.data.token, // Include token if provided after OTP verification
        user: response.data.user // Include user if provided after OTP verification
      };
    } catch (error) {
      console.error('OTP verification API error:', error);
      throw {
        success: false,
        message: error.response?.data?.msg || error.response?.data?.message || 'OTP verification failed. Please try again.',
        error: error.response?.data
      };
    }
  },

  // Verify token validity
  verifyToken: async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No token found');
      }

      const response = await authAPI.post('/verify-token');
      return {
        success: true,
        data: response.data,
        user: response.data.user
      };
    } catch (error) {
      // Remove invalid token
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      throw {
        success: false,
        message: 'Session expired. Please login again.',
        error: error.response?.data
      };
    }
  },

  // Logout
  logout: async () => {
    try {
      // Call logout endpoint if available
      await authAPI.post('/logout');
    } catch (error) {
      // Continue with local logout even if API call fails
      console.warn('Logout API call failed:', error.message);
    } finally {
      // Always clear local storage
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      sessionStorage.clear();
    }
  }
};

// Legacy export for backward compatibility
export const signup = authService.signup;
export const login = authService.login;
export const verifyOTP = authService.verifyOTP;

export default authService;