import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://inkqiprintlab.com',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
