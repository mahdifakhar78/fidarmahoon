import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  root: '.',
  publicDir: 'public',

  build: {
    outDir: 'dist',
    emptyOutDir: true,

    rollupOptions: {
      input: {
        // Primary pages
        main: resolve(__dirname, 'index.html'),
        products: resolve(__dirname, 'products.html'),
        work: resolve(__dirname, 'work.html'),
        capabilities: resolve(__dirname, 'capabilities.html'),
        about: resolve(__dirname, 'about.html'),
        contact: resolve(__dirname, 'contact.html'),
        journal: resolve(__dirname, 'journal.html'),

        // Legacy redirects (kept for SEO)
        studio: resolve(__dirname, 'studio.html'),
        disciplines: resolve(__dirname, 'disciplines.html'),

        // Utility pages
        press: resolve(__dirname, 'press.html'),
        legal: resolve(__dirname, 'legal.html'),
        siteIndex: resolve(__dirname, 'sitemap.html'),
        notFound: resolve(__dirname, '404.html'),
        offline: resolve(__dirname, 'offline.html'),

        // Project case studies
        karim: resolve(__dirname, 'work/house-of-karim.html'),
        sara: resolve(__dirname, 'work/house-of-sara.html'),
        dior: resolve(__dirname, 'work/dior-pavilion.html'),

        // English entry
        enHome: resolve(__dirname, 'en/index.html'),
      },

      output: {
        manualChunks: {
          gsap: ['gsap', 'gsap/ScrollTrigger'],
          lenis: ['lenis'],
          search: ['fuse.js'],
        },
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash][extname]',
      },
    },

    cssCodeSplit: true,
    minify: 'esbuild',
    target: 'es2020',
    sourcemap: false,
    assetsInlineLimit: 2048,
    cssMinify: 'esbuild',
    modulePreload: { polyfill: false },
    chunkSizeWarningLimit: 200,
  },

  server: {
    port: 3000,
    open: true,
  },

  optimizeDeps: {
    include: ['gsap', 'gsap/ScrollTrigger', 'lenis', 'fuse.js'],
  },
});
