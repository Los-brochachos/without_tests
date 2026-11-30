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
  await page.getByRole('searchbox', { name: 'Buscar', exact: true }).fill(correo!);
  const tabla = page.getByRole('table');
  await expect(tabla.getByText(correo!, { exact: true })).toBeVisible();
  await expect(tabla.locator('tbody tr').filter({ hasNotText: correo! })).toHaveCount(0);
  await evidencia(page, info, 'CP05-busqueda-usuarios');
});
