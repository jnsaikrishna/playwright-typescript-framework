import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    baseURL: process.env.BASE_URL,
    headless: true,   // ✅ Always headless (CI safe)
  },

  reporter: [
    ['list'],
    ['html', { open: 'never' }]
  ]
});
