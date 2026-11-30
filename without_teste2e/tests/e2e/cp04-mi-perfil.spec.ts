import { test, expect, correo, ingresar, evidencia } from './soporte-actividad08';

test('CP04 - Mi perfil desde el header consulta el endpoint me', async ({ page }, info) => {
  await ingresar(page);
  await page.getByRole('button', { name: 'Opciones de usuario', exact: true }).click();
  // El click dispara a la vez la peticion y la navegacion a /dashboard/perfil.
  // Con Promise.all, Playwright registra la espera de la respuesta ANTES de
  // que el clic empiece a navegar, y se lee el cuerpo apenas llega, sin la
  // demora extra de un .then() encadenado que antes hacia perder el body
  // cuando la navegacion ya habia avanzado.
  const [perfilResponse] = await Promise.all([
    page.waitForResponse(r => r.url().endsWith('/api/v1/usuarios/me') && r.request().method() === 'GET'),
    page.getByRole('menuitem', { name: 'Mi perfil', exact: true }).click(),
  ]);
  const usuario = await perfilResponse.json();
  expect(perfilResponse.status()).toBe(200);

  expect(usuario.correo).toBe(correo);
  expect(usuario.rol).toBe('ADMIN');
  await expect(page).toHaveURL(/\/dashboard\/perfil$/);
  await expect(page.getByRole('heading', { name: 'Mi perfil', exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: correo!, exact: true })).toBeVisible();
  await expect(page.getByRole('main').getByText('ADMIN', { exact: true }).first()).toBeVisible();
  await evidencia(page, info, 'CP04-mi-perfil');
});

