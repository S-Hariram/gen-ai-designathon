import axios from 'axios';
import { logger } from '../utils/logger';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api/v1';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Request logger interceptor (compact single-line)
apiClient.interceptors.request.use((config) => {
  logger.api(config.method, config.url);
  return config;
});

// Response interceptor (compact single-line & calm debug logging on error)
apiClient.interceptors.response.use(
  (response) => {
    logger.api(response.config.method, response.config.url, response.status);
    return response;
  },
  (error) => {
    const message =
      error.response?.data?.detail ||
      error.response?.data?.message ||
      error.message ||
      'Request failed';
    logger.debug('API_DIAG', `${error.config?.method?.toUpperCase()} ${error.config?.url} -> ${error.response?.status || 'network_err'}: ${message}`);
    return Promise.reject(new Error(message));
  }
);
