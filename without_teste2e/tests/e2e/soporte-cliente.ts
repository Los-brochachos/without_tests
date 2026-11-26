import { Page } from '@playwright/test';
import { expect } from './soporte-actividad08';

export async function ingresarCliente(page: Page) {
  const correo = process.env['E2E_CLIENTE_CORREO'] || 'cliente1@without.example';
  const clave = process.env['E2E_CLIENTE_CLAVE'] || process.env['E2E_CLAVE'];
  if (!clave) throw new Error('Configura E2E_CLIENTE_CORREO y E2E_CLIENTE_CLAVE para una cuenta CLIENTE de prueba.');
  await page.goto('/login');
  await page.locator('#correo').fill(correo);
  await page.locator('input[type="password"]').fill(clave);
  const login = page.waitForResponse(r => r.url().endsWith('/auth/login') && r.request().method() === 'POST');
  const usuario = page.waitForResponse(r => r.url().endsWith('/api/v1/usuarios/me') && r.request().method() === 'GET');
  await page.locator('form button[type=submit]').click();
  expect((await login).status()).toBe(200);
  expect((await usuario).status()).toBe(200);
  await expect(page).toHaveURL(/\/cliente\/inicio$/);
  await page.getByRole('navigation', { name: 'Navegación principal' }).getByRole('button', { name: 'Pedidos', exact: true }).click();
  await page.getByRole('navigation', { name: 'Navegación principal' }).getByRole('link', { name: 'Mis pedidos', exact: true }).click();
  await expect(page).toHaveURL(/\/cliente\/pedidos$/);
  const productos = page.waitForResponse(r => r.url().endsWith('/api/v1/productos/activos') && r.request().method() === 'GET');
  await page.getByRole('navigation', { name: 'Navegación principal' }).getByRole('link', { name: 'Crear pedido', exact: true }).click();
  expect((await productos).status()).toBe(200);
  await expect(page.locator('#producto-0')).toBeVisible();
}
