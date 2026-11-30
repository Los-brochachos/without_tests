import { esperarRespuesta } from './esperar-respuesta';
import { test, expect, correo, evidencia } from './soporte-actividad08';

test('CP02 - Contraseña incorrecta rechaza el acceso', async ({ page }, info) => {
  if (!correo) throw new Error('Configura E2E_CORREO.');
  await page.goto('/login');
  await page.locator('#correo').fill(correo);
  await page.locator('input[type="password"]').fill('Incorrecta-E2E-08!');
  const [login] = await Promise.all([
    esperarRespuesta(page, '/auth/login', 'POST'),
    page.locator('form button[type=submit]').click(),
  ]);
  expect(login.status()).toBe(401);
  await expect(page.getByRole('alert')).toContainText('No se pudo iniciar sesión');
  await expect(page).toHaveURL(/\/login$/);
  await evidencia(page, info, 'CP02-credenciales-rechazadas');
});

