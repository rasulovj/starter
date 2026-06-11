import axios, { type AxiosInstance, type InternalAxiosRequestConfig } from "axios";

import { client } from "@/api/client.gen";

import { AUTH_TOKEN } from "@/constants";

import { getLocalStorage, removeLocalStorage } from "@/utils";

/**
 * Axios client instance with default configuration
 */
const axiosClient: AxiosInstance = axios.create({
  baseURL: import.meta.env.APP_SERVER_URL || "",
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Request interceptor - Add authentication token
 */
axiosClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = getLocalStorage(AUTH_TOKEN);

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

/**
 * Response interceptor - Handle 401 errors
 */
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      removeLocalStorage(AUTH_TOKEN);
    }

    return Promise.reject(error);
  },
);

client.setConfig({
  axios: axiosClient,
});

export { client };
