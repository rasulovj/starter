import axios, { type AxiosInstance, type InternalAxiosRequestConfig } from "axios";

import { AUTH_TOKEN } from "@/constants";

import { getLocalStorage, removeLocalStorage } from "@/utils";

const axiosClient: AxiosInstance = axios.create({
  baseURL: import.meta.env.APP_SERVER_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = getLocalStorage(AUTH_TOKEN);

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      removeLocalStorage(AUTH_TOKEN);
    }

    return Promise.reject(error);
  },
);

export const createClientConfig = <TConfig extends object>(config?: TConfig) => ({
  ...config,
  axios: axiosClient,
  baseURL: import.meta.env.APP_SERVER_URL,
});

export { axiosClient };
