import { test, expect, correo, ingresar, evidencia } from './soporte-actividad08';

test('CP04 - Mi perfil desde el header consulta el endpoint me', async ({ page }, info) => {
  await ingresar(page);
  await page.getByRole('button', { name: 'Opciones de usuario', exact: true }).click();
  const perfil = page.waitForResponse(r => r.url().endsWith('/api/v1/usuarios/me') && r.request().method() === 'GET')
    .then(async response => ({ status: response.status(), usuario: await response.json() }));
  await page.getByRole('menuitem', { name: 'Mi perfil', exact: true }).click();
  const { status, usuario } = await perfil;
  expect(status).toBe(200);

  expect(usuario.correo).toBe(correo);
  expect(usuario.rol).toBe('ADMIN');
  await expect(page).toHaveURL(/\/dashboard\/perfil$/);
  await expect(page.getByRole('heading', { name: 'Mi perfil', exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: correo!, exact: true })).toBeVisible();
  await expect(page.getByRole('main').getByText('ADMIN', { exact: true }).first()).toBeVisible();
  await evidencia(page, info, 'CP04-mi-perfil');
});

