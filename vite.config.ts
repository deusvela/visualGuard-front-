import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [react(), tailwindcss()],
    server: {
      allowedHosts: true,
      port: Number(env.VITE_PORT) || 5174,
    },
    preview: {
      port: Number(env.VITE_PORT) || 5174,
      allowedHosts: true,
    },
    build: {
      outDir: 'dist',
      emptyOutDir: true,
    },
  };
});
