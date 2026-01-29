import axios, { AxiosInstance } from "axios";
import API from "constants/BackendAPI";
const BASE_URL = `${API.BASE_URL}/api/`;

declare module "axios" {
  export interface AxiosRequestConfig {
    _retryAuth?: boolean;
    _retryNetwork?: boolean;
    _retryCount?: number;
  }
}

const REQUEST_TIMEOUT = 30_000;

// Create base Axios instance
const api: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: REQUEST_TIMEOUT,
  withCredentials: true,
});

// Retrying 2–3 times on network issues (timeouts, disconnections)
api.interceptors.response.use(undefined, async (error) => {
  const config = error.config;

  // Counting retries here
  config._retryCount = config._retryCount || 0;

  if (
    (!error.response || error.code === "ECONNABORTED") &&
    config._retryCount < 3
  ) {
    config._retryCount += 1;
    console.log(`Retrying [${config._retryCount}] due to network error...`);

    return api(config); // Retry the request
  }

  return Promise.reject(error);
});

// Public helper
// To this (more explicit):
export type ApiError = {
  success: false;
  error: any;
  data?: never; // Explicitly say data doesn't exist
};

export type ApiSuccess<T> = {
  success: true;
  data: T;
  error?: never; // Explicitly say error doesn't exist
};

type ApiResponse<T> = ApiSuccess<T> | ApiError;

export const makeRequest = async <T = any,>(
  method: string,
  endpoint: string,
  data: any = null,
  token?: string,
): Promise<ApiResponse<T>> => {
  try {
    const isFormData = data instanceof FormData;
    //console.log("url-formation=>", endpoint);
    const response = await api({
      method,
      url: endpoint,
      headers: {
        ...(token && { "x-auth-token": token }),
        ...(isFormData
          ? { "Content-Type": "multipart/form-data" }
          : { "Content-Type": "application/json" }),
      },
      ...(data && { data }),
    });

    return { success: true, data: response.data };
  } catch (error: any) {
    // Special handling for network/timeout errors
    const isTimeout = error.code === "ECONNABORTED";
    const isNetworkError = !error.response;

    const friendlyError = isTimeout
      ? "Request timed out. Please try again."
      : isNetworkError
        ? "Network error. Please check your internet connection."
        : error.response?.data || error.message;

    return {
      success: false,
      error: friendlyError,
    };
  }
};
