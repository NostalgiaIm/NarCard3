import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL?.trim() || 'http://localhost:4321',
  markdown: {
    processor: unified({
      gfm: true,
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
  },
  devToolbar: {
    enabled: false,
  },
  vite: {
    server: {
      watch: {
        // WebView2 keeps profile and cache files locked while the desktop editor is running.
        ignored: [
          '**/narcard-editor/node_modules/**',
          '**/narcard-editor/dist/**',
          '**/narcard-editor/src-tauri/gen/**',
          '**/narcard-editor/src-tauri/target/**',
        ],
      },
    },
  },
});
