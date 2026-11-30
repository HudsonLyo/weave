/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from "axios";
import router from "@/router";
import { useAuth } from "@/hooks/useAuth";
import type { AxiosRequestConfig } from "axios";
import type { ApiResponse } from "@weave/types";

const BASE_URL = import.meta.env.VITE_BASE_URL;
const PREFIX = "/api";
const TIMEOUT = 3000;

const { getToken, clearToken } = useAuth();

const instance = axios.create({
  baseURL: BASE_URL + PREFIX,
  timeout: TIMEOUT,
});

instance.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) config.headers.Authorization = "Bearer " + token;
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

instance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      clearToken();
      router.replace({ name: "login" });
    }
    return Promise.reject(error);
  },
);

const get = <T = unknown>(
  url: string,
  params?: Record<string, any>,
  config?: Omit<AxiosRequestConfig, "url" | "method" | "params">,
) => {
  return instance.request<ApiResponse<T>>({
    url,
    method: "GET",
    params,
    ...config,
  });
};

const post = <T = unknown>(
  url: string,
  data?: Record<string, any>,
  config?: Omit<AxiosRequestConfig, "url" | "method" | "data">,
) => {
  return instance.request<ApiResponse<T>>({
    url,
    method: "POST",
    data,
    ...config,
  });
};

const put = <T = unknown>(
  url: string,
  data?: Record<string, any>,
  config?: Omit<AxiosRequestConfig, "url" | "method" | "data">,
) => {
  return instance.request<ApiResponse<T>>({
    url,
    method: "PUT",
    data,
    ...config,
  });
};

const del = <T = unknown>(
  url: string,
  params?: Record<string, any>,
  config?: Omit<AxiosRequestConfig, "url" | "method" | "params">,
) => {
  return instance.request<ApiResponse<T>>({
    url,
    method: "DELETE",
    params,
    ...config,
  });
};

export default {
  get,
  post,
  put,
  del,
};
