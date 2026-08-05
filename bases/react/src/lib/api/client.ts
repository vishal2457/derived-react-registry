import axios from "axios";
import { env } from "../env";

let accessToken: (() => string | null | Promise<string | null>) | undefined;

export function setAccessTokenProvider(provider: typeof accessToken) {
  accessToken = provider;
}

export const apiClient = axios.create({
  baseURL: env.VITE_API_URL,
  timeout: 15_000,
  withCredentials: true,
  headers: { Accept: "application/json" },
});

apiClient.interceptors.request.use(async (config) => {
  const token = await accessToken?.();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
