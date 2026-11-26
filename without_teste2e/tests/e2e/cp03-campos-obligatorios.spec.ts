import { test, expect, correo, ingresar, evidencia } from './soporte-actividad08';

test('CP03 - Campos vacíos bloquean el envío del login', async ({ page }, info) => {
  await page.goto('/login');
  const solicitudes: string[] = [];
  page.on('request', request => {
    if (request.method() === 'POST' && request.url().endsWith('/auth/login')) solicitudes.push(request.url());
  });
  await page.locator('form button[type=submit]').click();
  await expect(page.getByText('El correo es obligatorio.', { exact: true })).toBeVisible();
  await expect(page.getByText('La contraseña es obligatoria.', { exact: true })).toBeVisible();
  await expect(page).toHaveURL(/\/login$/);
  expect(solicitudes).toHaveLength(0);
  await evidencia(page, info, 'CP03-campos-obligatorios');
});

