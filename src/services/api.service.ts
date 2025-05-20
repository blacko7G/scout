import axios, { AxiosInstance, AxiosResponse, AxiosRequestConfig } from 'axios';

/**
 * API Service for backend communication
 * Handles all HTTP requests to the backend API
 */
class ApiService {
  private api: AxiosInstance;
  
  constructor() {
    // Create axios instance with base URL and default headers
    this.api = axios.create({
      // When using the Vite proxy, just use '/api' as the base URL
      baseURL: '/api',
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0'
      },
      // Add withCredentials to handle cookies if using sessions
      withCredentials: true,
    });
    
    // Request interceptor to add auth token to requests
    this.api.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('token');
        if (token && config.headers) {
          config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );
    
    // Response interceptor to handle common errors
    this.api.interceptors.response.use(
      (response) => response,
      (error) => {
        // Handle unauthorized errors (expired or invalid token)
        if (error.response && error.response.status === 401) {
          // Clear local storage and redirect to login
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }
  
  /**
   * Make a GET request
   * @param url - API endpoint URL
   * @param config - Optional Axios config
   * @returns Promise with response data
   */
  async get<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response: AxiosResponse<T> = await this.api.get(url, config);
    return response.data;
  }
  
  /**
   * Make a POST request
   * @param url - API endpoint URL
   * @param data - Request payload
   * @param config - Optional Axios config
   * @returns Promise with response data
   */
  async post<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    try {
      console.log(`Sending POST request to ${url}:`, data);
      const response: AxiosResponse<T> = await this.api.post(url, data, config);
      console.log(`Response from ${url}:`, response.data);
      return response.data;
    } catch (error: any) {
      console.error(`Error in POST request to ${url}:`, error.response ? error.response.data : error.message);
      throw error;
    }
  }
  
  /**
   * Make a PUT request
   * @param url - API endpoint URL
   * @param data - Request payload
   * @param config - Optional Axios config
   * @returns Promise with response data
   */
  async put<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response: AxiosResponse<T> = await this.api.put(url, data, config);
    return response.data;
  }
  
  /**
   * Make a DELETE request
   * @param url - API endpoint URL
   * @param config - Optional Axios config
   * @returns Promise with response data
   */
  async delete<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response: AxiosResponse<T> = await this.api.delete(url, config);
    return response.data;
  }
}

// Create and export a single instance to use throughout the app
export const apiService = new ApiService();
export default apiService;
