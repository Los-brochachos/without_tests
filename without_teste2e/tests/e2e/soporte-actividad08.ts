import { test, expect, Page, TestInfo } from '@playwright/test';

// Cuenta de prueba ADMIN existente. Las credenciales se reciben por entorno.
const correo = process.env['E2E_CORREO'];
const clave = process.env['E2E_CLAVE'];
const erroresHttp = new WeakMap<Page, { status: number; url: string }[]>();

test.beforeEach(async ({ page }) => {
  const errores: { status: number; url: string }[] = [];
  erroresHttp.set(page, errores);
  page.on('response', response => {
    if (response.status() >= 400 && response.url().startsWith('http://localhost:8080/'))
      errores.push({ status: response.status(), url: response.url() });
  });
});

test.afterEach(async ({ page }, info) => {
  await info.attach('respuestas-http-error', {
    body: JSON.stringify(erroresHttp.get(page) ?? [], null, 2),
    contentType: 'application/json',
  });
});

export async function evidencia(page: Page, info: TestInfo, nombre: string) {
  const path = info.outputPath(`${nombre}.png`);
  await page.screenshot({ path, fullPage: true });
  await info.attach(nombre, { path, contentType: 'image/png' });
}

export async function ingresar(page: Page) {
  if (!correo || !clave) throw new Error('Configura E2E_CORREO y E2E_CLAVE con una cuenta ADMIN de prueba.');
  await page.goto('/login');
  await page.locator('#correo').fill(correo);
  await page.locator('input[type="password"]').fill(clave);
  const login = page.waitForResponse(r => r.url().endsWith('/auth/login') && r.request().method() === 'POST');
  const usuario = page.waitForResponse(r => r.url().endsWith('/api/v1/usuarios/me') && r.request().method() === 'GET');
  await page.locator('form button[type=submit]').click();
  expect((await login).status()).toBe(200);
  expect((await usuario).status()).toBe(200);
  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(page.getByRole('heading', { name: 'Administración', exact: true })).toBeVisible();
}


export { test, expect };
export { correo };
