import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

console.log('BASE_URL =>', process.env.BASE_URL);

export default defineConfig({
  retries: 0,

  use: {
    baseURL: process.env.BASE_URL,
    headless: false,
  },

  reporter: [
    ['list'],
    ['html', { open: 'never' }]
  ]
});