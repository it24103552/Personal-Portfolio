import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // Tailwind v4 uses a Vite plugin, not PostCSS
  ],

  resolve: {
    alias: {
      // Allows `import { Button } from '@/components/ui/Button'`
      // instead of `'../../../components/ui/Button'`
      '@': path.resolve(__dirname, './src'),
    },
  },

  build: {
    // Target modern browsers — smaller output, faster parsing
    target: 'es2022',

    // Explicitly disable production source maps to prevent exposing original source code
    sourcemap: false,

    // Inline assets <4 KB as base64 (avoids extra HTTP requests for small icons/SVGs)
    assetsInlineLimit: 4096,

    // Raise chunk warning threshold — Framer Motion + React Icons are unavoidably large
    chunkSizeWarningLimit: 650,

    rollupOptions: {
      output: {
        // Manual chunks: vendor libs split from app code for better long-term caching.
        // Vendor chunks rarely change → browsers cache them indefinitely.
        // App code changes often → small chunk = fast re-download.
        manualChunks(id) {
          if (!id.includes('node_modules')) return;
          if (id.includes('framer-motion')) return 'motion-vendor';
          if (id.includes('react-router')) return 'router-vendor';
          if (id.includes('lucide-react')) return 'lucide-vendor';
          if (id.includes('react-icons')) return 'icons-vendor';
          if (
            id.includes('node_modules/react/') ||
            id.includes('node_modules/react-dom/') ||
            id.includes('node_modules/scheduler/')
          ) {
            return 'react-vendor';
          }
        },
      },
    },
  },

  server: {
    port: 3000,
    open: true,
    // Improve HMR on Windows by reducing file watching overhead
    watch: {
      usePolling: false,
    },
  },

  preview: {
    port: 4173,
  },
});
