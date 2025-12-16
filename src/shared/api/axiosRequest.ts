import axios from "axios";
import { refreshAccessToken } from "./refresh-access-token";

const Api_Url = process.env.NEXT_PUBLIC_API_URL;

if (!Api_Url) {
  console.log(Api_Url);

  console.error("NEXT_PUBLIC_API_URL is not defined in .env");
}

const axiosRequest = axios.create({
  baseURL: Api_Url || "/api",
  withCredentials: true,
  headers: {
    Accept: "application/json",
  },
});

axiosRequest.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    } else {
      console.debug("No access token found in localStorage");
    }
    return config;
  },
  (error) => {
    console.error("Request interceptor error:", error);
    return Promise.reject(error);
  }
);

// Перехватчик ответов: обновление токена при 401
axiosRequest.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      console.debug("Received 401, attempting to refresh token");

      try {
        const newToken = await refreshAccessToken();
        if (!newToken) {
          throw new Error("No new token received from refreshAccessToken");
        }
        localStorage.setItem("access_token", newToken); // Сохраняем как строку
        console.debug("New access token saved:", newToken);

        originalRequest.headers["Authorization"] = `Bearer ${newToken}`;
        return axiosRequest(originalRequest);
      } catch (err) {
        console.error("Failed to refresh token:", err);
        if (typeof window !== "undefined") {
          console.debug("Redirecting to /login");
          window.location.href = "/login";
        }
        return Promise.reject(err);
      }
    }

    console.error("Response error:", error.response?.status, error.message);
    return Promise.reject(error);
  }
);

export default axiosRequest;
