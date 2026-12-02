import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const isGitHubPages =
    process.env.GITHUB_PAGES === 'true' ||
    mode === 'github-pages' ||
    (process.env.GITHUB_ACTIONS === 'true' && process.env.NETLIFY !== 'true');

  return {
    base: isGitHubPages ? '/mantra-experiences-website/' : '/',
    plugins: [react()],
    server: {
      port: 5173,
      open: false,
    },
    build: {
      outDir: 'dist',
      sourcemap: false,
    },
  };
});
