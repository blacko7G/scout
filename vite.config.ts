import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import vitePluginInjectDataLocator from "./plugins/vite-plugin-inject-data-locator";
import { loadEnv } from 'vite';

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Load env file based on mode (development, production)
  const env = loadEnv(mode, process.cwd(), '');
  
  return {
    plugins: [react(), vitePluginInjectDataLocator()],
    server: {
      // Configure proxy for API requests
      proxy: {
        '/api': {
          // Target API URL - this should be your Express backend
          target: 'http://localhost:5001',
          // Change origin to avoid CORS issues
          changeOrigin: true,
          // Keep path when forwarding the request
          rewrite: (path) => path,
          // Enable secure proxy - set to true if using https
          secure: false,
        }
      }
    }
  };
});