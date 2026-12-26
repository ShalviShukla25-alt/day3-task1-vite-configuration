
import { defineConfig, loadEnv } from 'vite';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    base: '/day3-task1-vite-configuration/',

    resolve: {
      alias: {
        '@': fileURLToPath(new URL('.', import.meta.url)),
        '@assets': fileURLToPath(new URL('.', import.meta.url))
      }
    },

    define: {
      __APP_MODE__: JSON.stringify(mode),
      __APP_LABEL__: JSON.stringify(
        env.VITE_APP_LABEL || 'Vite Configuration Lab'
      )
    },

    build: {
      outDir: 'dist',
      assetsDir: 'assets',
      sourcemap: false
    }
  };
});

