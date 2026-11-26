import './tests/e2e/entorno';
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  // Todas las pruebas de WITHOUT. tests/example.spec.ts es la demo de Playwright.
  testDir: './tests/e2e',
  fullyParallel: false,
  workers: 1,
  retries: 0,
  forbidOnly: !!process.env['CI'],
  timeout: 60000,
  maxFailures: 1,
  outputDir: './resultados-without/evidencias',
  reporter: [['list'], ['json', { outputFile: './resultados-without/resultados.json' }], ['html', { outputFolder: './resultados-without/reporte-html', open: 'never' }]],
  use: {
    actionTimeout: 10000,
    navigationTimeout: 15000,
    baseURL: process.env['E2E_BASE_URL'] || 'http://localhost:4200',
    viewport: { width: 1440, height: 1000 },
    screenshot: 'only-on-failure',
    trace: 'on',
    video: 'on',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 1000 } } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'], viewport: { width: 1440, height: 1000 } } },
    { name: 'webkit', use: { ...devices['Desktop Safari'], viewport: { width: 1440, height: 1000 } } },
  ],
});
