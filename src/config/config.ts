/**
 * Application configuration
 * Centralizes environment variables and provides fallbacks
 */

interface Config {
  apiUrl: string;
  nodeEnv: string;
}

// Define types for Vite's import.meta.env
declare global {
  interface ImportMeta {
    env: {
      VITE_API_URL?: string;
      NODE_ENV?: string;
    }
  }
}

const config: Config = {
  apiUrl: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  nodeEnv: import.meta.env.NODE_ENV || 'development',
};

export default config;
