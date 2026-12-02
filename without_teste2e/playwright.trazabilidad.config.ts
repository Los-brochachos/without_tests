import './tests/e2e/entorno';
import { defineConfig, devices } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

// Configuración exclusiva de evidencias locales: nunca usa destinos del .env.
const seed = readFileSync(resolve(__dirname, '../../without_backend/src/main/java/com/without/without_backend/config/seed/DatabaseSeeder.java'), 'utf8');
const clave = seed.match(/passwordEncoder\.encode\("([^"]+)"\)/)?.[1];
if (!clave) throw new Error('No se pudo obtener la credencial ficticia del seeder local.');
Object.assign(process.env, {
  E2E_BASE_URL: 'http://localhost:4202', E2E_API_URL: 'http://localhost:8082',
  E2E_CORREO: 'admin@without.example', E2E_CLAVE: clave,
  E2E_CLIENTE_CORREO: 'cliente1@without.example', E2E_CLIENTE_CLAVE: clave,
  E2E_PROGRAMADOR_CORREO: 'programador1@without.example', E2E_PROGRAMADOR_CLAVE: clave,
  E2E_CONDUCTOR_CORREO: 'conductor1@without.example', E2E_CONDUCTOR_CLAVE: clave,
});
const output = '../evidencias_calidad/trazabilidad-2026-12-01';
export default defineConfig({
  testDir: './tests/e2e', testMatch: /cp\d+.*\.spec\.ts/,
  fullyParallel: false, workers: 1, retries: 0, timeout: 60000,
  outputDir: `${output}/artefactos`,
  reporter: [['list'], ['json', { outputFile: `${output}/resultados.json` }],
    ['html', { outputFolder: `${output}/reporte-html`, open: 'never' }]],
  use: { baseURL: 'http://localhost:4202', viewport: { width: 1440, height: 1000 },
    actionTimeout: 10000, navigationTimeout: 20000,
    trace: 'off', video: 'off', screenshot: 'on' },
  projects: [{ name: 'chromium-local', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 1000 } } }],
});
