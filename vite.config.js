import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  build: {
    // Raise the chunk-size warning threshold — HeroSection is a known large component
    // slated for future lazy-loading refactor.
    chunkSizeWarningLimit: 1500,
    // motion/react ships framer-motion as internal dep with "use client" directives.
    // These are RSC directives — harmless in a Vite/React SPA — suppress the noise.
    rollupOptions: {
      onwarn(warning, warn) {
        if (warning.code === 'MODULE_LEVEL_DIRECTIVE') return;
        warn(warning);
      },
      output: {
        // Split vendor libs into a separate chunk for better long-term caching
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-router': ['react-router-dom'],
          'vendor-motion': ['motion'],
          'vendor-ui': ['sweetalert2', 'lucide-react', 'canvas-confetti'],
        },
      },
    },
  },
})