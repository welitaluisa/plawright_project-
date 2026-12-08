
// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 1 : undefined,

  reporter: 'html',

  use: {
    trace: 'on-first-retry',

    // Desabilita a tradução automática do navegador
    launchOptions: {
      args: [
        '--disable-translate',
        '--disable-features=Translate,TranslateUI'
      ]
    }
  },


projects: [
  {
    name: 'chromium',
    use: {
      ...devices['Desktop Chrome'],
      locale: 'en-US',

      launchOptions: {
        args: [
          '--disable-translate',
          '--disable-features=Translate,TranslateUI',
          '--lang=en-US'
        ]
      }
    },
  },
],
});
