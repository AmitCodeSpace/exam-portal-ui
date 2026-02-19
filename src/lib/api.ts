import axios, {
  AxiosInstance,
  AxiosError,
  InternalAxiosRequestConfig,
} from "axios";
import { useAuthStore } from "@/store/auth.store";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8085/api/v1";

export const createApiClient = (): AxiosInstance => {
  const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
      "Content-Type": "application/json",
    },
    withCredentials: true,
  });

  /**
   * REQUEST INTERCEPTOR
   * Attach access token
   */
  apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
        const { accessToken } = useAuthStore.getState();

        if (accessToken) {
          config.headers.Authorization = `Bearer ${accessToken}`;
        }

        return config;
      },
      (error: AxiosError) => Promise.reject(error)
  );

  /**
   * RESPONSE INTERCEPTOR
   * If token expired or invalid → logout
   */
  apiClient.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        if (error.response?.status === 401) {
          useAuthStore.getState().logout();

          if (typeof window !== "undefined") {
            window.location.href = "/auth/login?session=expired";
          }
        }

        return Promise.reject(error);
      }
  );

  return apiClient;
};

export const api = createApiClient();
