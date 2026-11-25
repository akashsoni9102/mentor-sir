import axios from "axios";
import env from "../../config/env";

const api = axios.create({
  baseURL: `${env.apiUrl}/api/v1`,
  timeout: 15000,
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

let pendingRefresh = null;

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;
    const isExpiredAccessToken =
      error.response?.status === 401 &&
      error.response?.data?.error?.code === "TOKEN_EXPIRED";
    const isRefreshCall = original?.url?.includes("/auth/refresh");

    if (isExpiredAccessToken && !original?._retriedAfterRefresh && !isRefreshCall) {
      original._retriedAfterRefresh = true;
      try {
        if (!pendingRefresh) {
          pendingRefresh = api.post("/auth/refresh").finally(() => {
            pendingRefresh = null;
          });
        }
        const response = await pendingRefresh;
        const token = response?.data?.data?.accessToken;
        if (token) {
          localStorage.setItem("accessToken", token);
          original.headers.Authorization = `Bearer ${token}`;
          return api(original);
        }
      } catch {
        // Let the original authentication error reach the caller.
      }
    }

    return Promise.reject(error);
  }
);

export default api;

