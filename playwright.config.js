
import { defineConfig } from '@playwright/test';
 
export default defineConfig({
  testDir: './tests',
  timeout: 30000,
  retries: 1,
 
  workers: 3, // parallel execution in CI
 
  reporter: [
    ['html', { open: 'never' }]
  ],
 
  use: {
    headless: true
  },
 
  projects: [
    {
      name: 'Chromium',
      use: { browserName: 'chromium' }
    },
    {
      name: 'Firefox',
      use: { browserName: 'firefox' }
    }
  ]
});