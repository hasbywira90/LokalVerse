import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  root: '.',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        storycrafter: resolve(__dirname, 'pages/storycrafter.html'),
        smartmatch: resolve(__dirname, 'pages/smartmatch.html'),
        'visual-studio': resolve(__dirname, 'pages/visual-studio.html'),
        trendtracker: resolve(__dirname, 'pages/trendtracker.html'),
        'ai-mentor': resolve(__dirname, 'pages/ai-mentor.html'),
        creators: resolve(__dirname, 'pages/creators.html'),
        umkm: resolve(__dirname, 'pages/umkm.html'),
        dashboard: resolve(__dirname, 'pages/dashboard.html'),
        blog: resolve(__dirname, 'pages/blog.html'),
      },
      output: {
        manualChunks: {
          vendor: ['gsap', 'three', 'canvas-confetti'],
        },
      },
    },
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
  },
  server: {
    port: 3000,
    open: true,
    cors: true,
  },
  preview: {
    port: 4173,
    open: true,
  },
  css: {
    postcss: './postcss.config.js',
  },
  optimizeDeps: {
    include: ['gsap', 'three', 'canvas-confetti'],
  },
})
