import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path'; // Import the 'path' module

export default defineConfig({
  // Explicitly set the project root to the current directory
  root: __dirname,

  plugins: [react()],

  server: {
    // This isn't strictly necessary but helps ensure stability
    watch: {
      usePolling: true,
    },
  },
});