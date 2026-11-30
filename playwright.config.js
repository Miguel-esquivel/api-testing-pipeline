// @ts-check
const { defineConfig } = require('@playwright/test');

const BASE_URL = process.env.BASE_URL || 'https://restful-booker.herokuapp.com';

module.exports = defineConfig({
  timeout: 30_000,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
  ],
  use: {
    baseURL: BASE_URL,
    extraHTTPHeaders: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
  },
  // Cada "project" es una etapa del pipeline: se puede correr por separado.
  projects: [
    { name: 'smoke', testDir: './tests/smoke' },
    { name: 'regression', testDir: './tests/regression' },
    { name: 'contract', testDir: './tests/contract' },
  ],
});
