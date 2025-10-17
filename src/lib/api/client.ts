import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import Constants from 'expo-constants';
import { ApiError } from '@/src/contracts/entities/api-error.entity';

// Cliente Axios configurado
const apiClient: AxiosInstance = axios.create({
  baseURL: Constants.expoConfig?.extra?.apiUrl || process.env.EXPO_PUBLIC_API_URL,
  timeout: 15000, // Increased timeout for better reliability
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para adicionar token
apiClient.interceptors.request.use(
  (config) => {
    // Aqui você pode adicionar lógica para obter token do storage
    const token = null; // Implementar conforme necessário

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor para tratar erros
apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error) => {
    // Log 401 errors but don't clear token automatically
    if (error.response?.status === 401) {
      console.log('🚫 401 Unauthorized - Token may be invalid');
    } else {
      // Only log non-401 errors
      console.error('API Error:', error.response?.data || error.message);
    }

    // Return typed API error
    const apiError: ApiError = {
      status_code: error.response?.status || 500,
      detail: error.response?.data?.detail || error.message || 'Unknown error',
    };

    return Promise.reject(apiError);
  }
);

// Funções genéricas
export const api = {
  // GET
  get: <T = unknown>(url: string, config?: AxiosRequestConfig): Promise<T> => {
    return apiClient.get(url, config).then((response) => response.data);
  },

  // POST
  post: <T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> => {
    return apiClient.post(url, data, config).then((response) => response.data);
  },

  // PUT
  put: <T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> => {
    return apiClient.put(url, data, config).then((response) => response.data);
  },

  // PATCH
  patch: <T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> => {
    return apiClient.patch(url, data, config).then((response) => response.data);
  },

  // DELETE
  delete: <T = unknown>(url: string, config?: AxiosRequestConfig): Promise<T> => {
    return apiClient.delete(url, config).then((response) => response.data);
  },
};

export default api;
export { apiClient };
