import axios from "axios";
import { completeAuthSession } from "../../utils/auth";

const API_URL = import.meta.env.VITE_API_URL;

const authAPI = axios.create({
  baseURL: `${API_URL}/auth`,
  timeout: 15000,
});

authAPI.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

const normalizeResponse = (data) => {
  const success =
    data?.success === true ||
    data?.status === "success" ||
    !!(data?.token && data?.user);

  return {
    success,
    message: data?.message || (success ? "Success" : "Unknown error"),
    user: data?.user || data?.data?.user || null,
    token: data?.token || data?.data?.token || null,
  };
};

const authService = {
  signup: async (userData) => {
    try {
      const isFormData = userData instanceof FormData;
      const config = isFormData
        ? { headers: { "Content-Type": "multipart/form-data" } } // explicit but browser sets boundary
        : { headers: { "Content-Type": "application/json" } };
      const response = await authAPI.post("/signup", userData, config);
      return normalizeResponse(response.data);
    } catch (err) {
      console.error("Signup error:", err);
      return {
        success: false,
        message: err.response?.data?.message || err.message,
        user: null,
        token: null,
      };
    }
  },

  login: async (credentials) => {
    try {
      const response = await authAPI.post("/login", credentials);
      const normalized = normalizeResponse(response.data);
      if (normalized.success && normalized.token) {
        completeAuthSession(normalized.token, normalized.user);
      }
      return normalized;
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || err.message,
      };
    }
  },

  verifyOTP: async ({ email, otp }) => {
    try {
      const response = await authAPI.post("/verifyOtp", { email, otp });
      const normalized = normalizeResponse(response.data);
      if (normalized.success && normalized.token) {
        completeAuthSession(normalized.token, normalized.user);
      }
      return normalized;
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || err.message,
      };
    }
  },

  getCurrentUser: async () => {
    try {
      const response = await authAPI.get("/oauth/me");
      return normalizeResponse(response.data);
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || err.message,
      };
    }
  },

  loginWithGoogle: (role = "student") => {
    const oauthUrl = `${API_URL}/oauth/google?state=${role}`;
    window.location.href = oauthUrl;
  },

  verifyOAuthToken: async (token) => {
    try {
      const response = await axios.get(`${API_URL}/oauth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return { success: true, ...response.data };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || err.message,
      };
    }
  },
};

export default authService;


// // AuthService.js (final version – default export only)
// import axios from "axios";

// const API_URL = import.meta.env.VITE_API_URL;

// const authAPI = axios.create({
//   baseURL: `${API_URL}/auth`,
//   timeout: 10000,
// });

// authAPI.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");
//   if (token) config.headers.Authorization = `Bearer ${token}`;
//   return config;
// });

// const authService = {
//   signup: async (userData) => { /* your code */ },
//   login: async (credentials) => { /* your code */ },
//   verifyOTP: async ({ email, otp }) => { /* your code */ },
//   getCurrentUser: async () => { /* your code */ },
//   loginWithGoogle: () => { /* your code */ },
//   loginWithGitHub: () => { /* your code */ },
//   verifyOAuthToken: async (token) => { /* your code */ },
// };

// // AuthService.js – add/update these methods


// export default authService;   // ONLY default export

// // import axios from "axios";

// // const API_URL = import.meta.env.VITE_API_URL;

// // const authAPI = axios.create({
// //   baseURL: `${API_URL}/auth`,
// //   timeout: 10000,
// // });

// // // Attach token if exists
// // authAPI.interceptors.request.use((config) => {
// //   const token = localStorage.getItem("token");
// //   if (token) config.headers.Authorization = `Bearer ${token}`;
// //   return config;
// // });

// // export const authService = {
// //   // Signup user
// //   signup: async (userData) => {
// //     try {
// //       const response = await authAPI.post("/signup", userData, {
// //         headers: { "Content-Type": "application/json" },
// //       });
// //       // Returns { success, message }
// //       return response.data;
// //     } catch (err) {
// //       return {
// //         success: false,
// //         message: err.response?.data?.message || err.message,
// //       };
// //     }
// //   },

// //   // Login user
// //   login: async (credentials) => {
// //     try {
// //       const response = await authAPI.post("/login", credentials);
// //       // Returns { success, message, token?, user? }
// //       return response.data;
// //     } catch (err) {
// //       return {
// //         success: false,
// //         message: err.response?.data?.message || err.message,
// //       };
// //     }
// //   },

// //   // Verify OTP
// //   verifyOTP: async ({ email, otp }) => {
// //     try {
// //       const response = await authAPI.post("/verifyOtp", { email, otp });
// //       // Returns { success, message, token?, user? }
// //       return response.data;
// //     } catch (err) {
// //       return {
// //         success: false,
// //         message: err.response?.data?.message || err.message,
// //       };
// //     }
// //   },

// //   /**
// //    * OAuth 2.0 Methods
// //    * Industry-standard implementation
// //    */

// //   // Get current authenticated user (OAuth or traditional)
// //   getCurrentUser: async () => {
// //     try {
// //       const response = await authAPI.get("/oauth/me");
// //       return response.data;
// //     } catch (err) {
// //       return {
// //         success: false,
// //         message: err.response?.data?.message || err.message,
// //       };
// //     }
// //   },

// //   // Initiate Google OAuth login
// //   loginWithGoogle: () => {
// //     const oauthUrl = `${API_URL}/oauth/google`;
// //     window.location.href = oauthUrl;
// //   },

// //   // Initiate GitHub OAuth login (optional)
// //   loginWithGitHub: () => {
// //     const oauthUrl = `${API_URL}/oauth/github`;
// //     window.location.href = oauthUrl;
// //   },

// //   // Verify and process OAuth callback token
// //   verifyOAuthToken: async (token) => {
// //     try {
// //       const response = await axios.get(`${API_URL}/oauth/me`, {
// //         headers: { Authorization: `Bearer ${token}` },
// //       });
// //       return { success: true, ...response.data };
// //     } catch (err) {
// //       return {
// //         success: false,
// //         message: err.response?.data?.message || err.message,
// //       };
// //     }
// //   },
// // };

// // export default authService;
