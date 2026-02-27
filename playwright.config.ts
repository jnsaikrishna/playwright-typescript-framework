import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    baseURL: process.env.BASE_URL,
    headless: process.env.CI ? true : false,
  },
  reporter: [
    ['list'],
    ['html', { open: 'never' }]
  ]
});
