import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  testDir: './src/tests',

  use: {
    baseURL: process.env.BASE_URL
  },

  reporter: [
    ['html', { open: 'always' }]
  ],
});