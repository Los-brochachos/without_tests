import { Page } from '@playwright/test';
import { esperarRespuesta } from './esperar-respuesta';
import { expect } from './soporte-actividad08';

export async function ingresarCliente(page: Page) {
  const correo = process.env['E2E_CLIENTE_CORREO'] || 'cliente1@without.example';
  const clave = process.env['E2E_CLIENTE_CLAVE'] || process.env['E2E_CLAVE'];
  if (!clave) throw new Error('Configura E2E_CLIENTE_CORREO y E2E_CLIENTE_CLAVE para una cuenta CLIENTE de prueba.');
  await page.goto('/login');
  await page.locator('#correo').fill(correo);
  await page.locator('input[type="password"]').fill(clave);
  const [login, usuario] = await Promise.all([
    esperarRespuesta(page, '/auth/login', 'POST'),
    esperarRespuesta(page, '/api/v1/usuarios/me'),
    page.locator('form button[type=submit]').click(),
  ]);
  expect(login.status()).toBe(200);
  expect(usuario.status()).toBe(200);
  await expect(page).toHaveURL(/\/cliente\/inicio$/);
  await page.getByRole('navigation', { name: 'Navegación principal' }).getByRole('button', { name: 'Pedidos', exact: true }).click();
  await page.getByRole('navigation', { name: 'Navegación principal' }).getByRole('link', { name: 'Mis pedidos', exact: true }).click();
  await expect(page).toHaveURL(/\/cliente\/pedidos$/);
  const [productos] = await Promise.all([
    esperarRespuesta(page, '/api/v1/productos/activos'),
    page.getByRole('navigation', { name: 'Navegación principal' }).getByRole('link', { name: 'Crear pedido', exact: true }).click(),
  ]);
  expect(productos.status()).toBe(200);
  await expect(page.locator('#producto-0')).toBeVisible();
}
