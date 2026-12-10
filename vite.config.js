import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const isNetlify = process.env.NETLIFY === 'true';
  const isDemoMode = process.env.VITE_DEMO_MODE === 'true';
  const isGitHubPages =
    !isNetlify &&
    !isDemoMode &&
    (process.env.GITHUB_PAGES === 'true' ||
      mode === 'github-pages' ||
      process.env.GITHUB_ACTIONS === 'true');

  const demoNoIndexPlugin = isDemoMode
    ? {
        name: 'inject-demo-noindex',
        transformIndexHtml(html) {
          if (/name=["']robots["']/i.test(html)) return html;
          return html.replace(
            '</head>',
            '    <meta name="robots" content="noindex, nofollow" />\n  </head>'
          );
        },
      }
    : null;

  return {
    base: isGitHubPages ? '/mantra-experiences-website/' : '/',
    plugins: [react(), demoNoIndexPlugin].filter(Boolean),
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
