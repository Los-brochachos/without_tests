import { defineConfig } from '@playwright/test';
import base from './playwright.config';

export default defineConfig(base, {
  testMatch: 'cp06-registrar-pedido.spec.ts',
  outputDir: './resultados-without/cp06/evidencias',
  reporter: [
    ['list'],
    ['json', { outputFile: './resultados-without/cp06/resultados.json' }],
    ['html', { outputFolder: './resultados-without/cp06/reporte-html', open: 'never' }],
  ],
  // Hereda Chromium, Firefox y WebKit de la configuración principal.
});
