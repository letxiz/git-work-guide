import { defineConfig, devices } from '@playwright/test'

const url = 'http://localhost:3100'
// Para usar um navegador já instalado: PLAYWRIGHT_CHANNEL=msedge npm run test:e2e
const channel = process.env.PLAYWRIGHT_CHANNEL

export default defineConfig({
  testDir: 'testes/e2e',
  fullyParallel: true,
  workers: 3,
  forbidOnly: !!process.env.CI,
  reporter: 'list',
  use: { baseURL: url, channel, locale: 'pt-BR', trace: 'retain-on-failure' },
  projects: [
    { name: 'computador', use: { ...devices['Desktop Chrome'], channel } },
    { name: 'celular', use: { ...devices['Pixel 7'], channel } }
  ],
  webServer: { command: 'npm run start -- --port 3100', url, reuseExistingServer: !process.env.CI }
})
