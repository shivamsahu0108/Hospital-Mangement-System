// AxiosInterceptor.ts
import axios, { type InternalAxiosRequestConfig } from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:9000",
});

axiosInstance.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = localStorage.getItem("token"); // use your actual storage key
  const isAuthEndpoint =
    config.url?.includes("/user/login") || config.url?.includes("/user/register");

  if (token && !isAuthEndpoint) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default axiosInstance;