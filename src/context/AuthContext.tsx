import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import authService, { User, AuthResponse } from '../services/auth.service';

// Auth context interface
interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<AuthResponse>;
  register: (name: string, email: string, password: string) => Promise<AuthResponse>;
  logout: () => void;
  error: string | null;
}

// Create context with default values
const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  login: async () => ({ success: false, message: 'Not implemented' }),
  register: async () => ({ success: false, message: 'Not implemented' }),
  logout: () => {},
  error: null,
});

// Props interface for AuthProvider
interface AuthProviderProps {
  children: ReactNode;
}

/**
 * Auth Provider component to wrap the app and provide authentication context
 * @param children - Child components
 */
export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Initialize auth state on component mount
  useEffect(() => {
    const initializeAuth = () => {
      try {
        const currentUser = authService.getCurrentUser();
        const token = authService.getToken();
        
        if (currentUser && token) {
          setUser(currentUser);
          setIsAuthenticated(true);
        }
      } catch (err) {
        console.error('Failed to initialize authentication:', err);
        authService.logout();
      } finally {
        setIsLoading(false);
      }
    };
    
    initializeAuth();
  }, []);

  /**
   * Login user
   * @param email - User email
   * @param password - User password
   * @returns Authentication response
   */
  const login = async (email: string, password: string): Promise<AuthResponse> => {
    setError(null);
    try {
      const response = await authService.login(email, password);
      
      if (response.success && response.user) {
        setUser(response.user);
        setIsAuthenticated(true);
      } else {
        setError(response.message);
        setIsAuthenticated(false);
      }
      
      return response;
    } catch (err: any) {
      const errorMessage = err.message || 'Login failed. Please try again.';
      setError(errorMessage);
      setIsAuthenticated(false);
      return {
        success: false,
        message: errorMessage
      };
    }
  };

  /**
   * Register a new user
   * @param name - User name
   * @param email - User email
   * @param password - User password
   * @returns Authentication response
   */
  const register = async (name: string, email: string, password: string): Promise<AuthResponse> => {
    setError(null);
    try {
      const response = await authService.register(name, email, password);
      
      if (response.success && response.user) {
        setUser(response.user);
        setIsAuthenticated(true);
      } else {
        setError(response.message);
        setIsAuthenticated(false);
      }
      
      return response;
    } catch (err: any) {
      const errorMessage = err.message || 'Registration failed. Please try again.';
      setError(errorMessage);
      setIsAuthenticated(false);
      return {
        success: false,
        message: errorMessage
      };
    }
  };

  /**
   * Logout user
   */
  const logout = () => {
    authService.logout();
    setUser(null);
    setIsAuthenticated(false);
  };

  // Context value
  const value = {
    user,
    isAuthenticated,
    isLoading,
    login,
    register,
    logout,
    error,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Custom hook to use auth context
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
