import apiService from './api.service';

// User interface
export interface User {
  id?: string;
  name: string;
  email: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// Authentication response interface
export interface AuthResponse {
  success: boolean;
  message: string;
  user?: User;
  token?: string;
}

/**
 * Authentication Service
 * Handles user registration, login, and token management
 */
class AuthService {
  /**
   * Register a new user
   * @param name - User's name
   * @param email - User's email
   * @param password - User's password
   * @returns Promise with registration response
   */
  async register(name: string, email: string, password: string): Promise<AuthResponse> {
    try {
      const response = await apiService.post<AuthResponse>('/auth/register', {
        name,
        email,
        password
      });
      
      if (response.success && response.token) {
        // Store token and user data in localStorage
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));
      }
      
      return response;
    } catch (error: any) {
      if (error.response && error.response.data) {
        return error.response.data;
      }
      return {
        success: false,
        message: 'Registration failed. Please try again.'
      };
    }
  }
  
  /**
   * Login user
   * @param email - User's email
   * @param password - User's password
   * @returns Promise with login response
   */
  async login(email: string, password: string): Promise<AuthResponse> {
    try {
      const response = await apiService.post<AuthResponse>('/auth/login', {
        email,
        password
      });
      
      if (response.success && response.token) {
        // Store token and user data in localStorage
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));
      }
      
      return response;
    } catch (error: any) {
      if (error.response && error.response.data) {
        return error.response.data;
      }
      return {
        success: false,
        message: 'Login failed. Please check your credentials.'
      };
    }
  }
  
  /**
   * Logout user
   * Removes token and user data from localStorage
   */
  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  }
  
  /**
   * Check if user is logged in
   * @returns Boolean indicating if user is logged in
   */
  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }
  
  /**
   * Get current user
   * @returns User object from localStorage or null
   */
  getCurrentUser(): User | null {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      return JSON.parse(userStr);
    }
    return null;
  }
  
  /**
   * Get auth token
   * @returns JWT token from localStorage or null
   */
  getToken(): string | null {
    return localStorage.getItem('token');
  }
}

export const authService = new AuthService();
export default authService;
