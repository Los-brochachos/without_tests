import { test, expect, correo, ingresar, evidencia } from './soporte-actividad08';

test('CP05 - Navegación y búsqueda de usuarios desde el sidebar ADMIN', async ({ page }, info) => {
  await ingresar(page);
  const menu = page.getByRole('navigation', { name: 'Navegación principal' });
  await page.locator('#buscar-menu').fill('usuarios');
  // Al buscar, el boton desplegable 'Usuarios' queda expandido y adentro
  // aparece el enlace real, con el nombre 'Listar usuarios' (antes el
  // enlace directo se llamaba 'Usuarios').
  await expect(menu.getByRole('link', { name: 'Listar usuarios', exact: true })).toBeVisible();
  await expect(menu.getByRole('link', { name: 'Clientes', exact: true })).toHaveCount(0);
  await menu.getByRole('link', { name: 'Listar usuarios', exact: true }).click();
  await expect(page).toHaveURL(/\/dashboard\/usuarios$/);
  await expect(page.getByRole('heading', { name: 'Usuarios', exact: true })).toBeVisible();
  await page.locator('#buscar-registros').fill(correo!);
  await expect(page.getByRole('table')).toContainText(correo!);
  await expect(page.getByRole('table').locator('tbody tr')).toHaveCount(1);
  await evidencia(page, info, 'CP05-busqueda-usuarios');
});
