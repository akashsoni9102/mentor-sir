// import axios from 'axios';

// const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
// const API = `${BACKEND_URL}/api`;

// const api = axios.create({
//   baseURL: API,
// });

// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem('token');
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response?.status === 401) {
//       localStorage.removeItem('token');
//       localStorage.removeItem('user');
//       // Redirect to home and trigger login modal
//       if (window.location.pathname !== '/') {
//         window.location.href = '/';
//       } else {
//         // If already on home page, trigger login modal
//         const event = new CustomEvent('openLoginModal');
//         window.dispatchEvent(event);
//       }
//     }
//     return Promise.reject(error);
//   }
// );

// export default api;


import axios from "axios";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const api = axios.create({
  baseURL: API,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const url = error.config?.url || "";

    // 🚫 DO NOT LOGOUT DURING PAYMENT FLOW
    const isPaymentAPI =
      url.includes("/payment/create-order") ||
      url.includes("/payment/verify");

    if (status === 401 && !isPaymentAPI) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      if (window.location.pathname !== "/") {
        window.location.href = "/";
      } else {
        window.dispatchEvent(new CustomEvent("openLoginModal"));
      }
    }

    return Promise.reject(error);
  }
);

export default api;
