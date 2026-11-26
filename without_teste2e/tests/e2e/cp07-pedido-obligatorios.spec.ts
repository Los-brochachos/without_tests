import { test, expect, evidencia } from './soporte-actividad08';
import { ingresarCliente } from './soporte-cliente';

test('CP07 - Pedido incompleto muestra validaciones sin enviar datos al backend', async ({ page }, info) => {
  await ingresarCliente(page);
  const solicitudes: string[] = [];
  page.on('request', r => { if (r.method() === 'POST' && r.url().endsWith('/api/v1/pedidos')) solicitudes.push(r.url()); });
  await page.locator('form button[type=submit]').click();
  await expect(page.getByRole('alert')).toHaveText('Completa los campos obligatorios y revisa las cantidades.');
  await expect(page.getByText('Selecciona una fecha de entrega válida.', { exact: true })).toBeVisible();
  await expect(page.getByText('Selecciona una prioridad.', { exact: true })).toBeVisible();
  await expect(page.getByText('Selecciona un producto válido.', { exact: true })).toBeVisible();
  for (const nombre of ['fecha-entrega', 'prioridad', 'producto-0', 'cantidad-0']) {
    await expect(page.locator('#' + nombre)).toHaveAttribute('aria-invalid', 'true');
  }
  await expect(page).toHaveURL(/\/cliente\/pedidos\/nuevo$/);
  expect(solicitudes).toHaveLength(0);
  await evidencia(page, info, 'CP07-campos-obligatorios');
  await page.locator('#cantidad-0').fill('0');
  await page.locator('form button[type=submit]').click();
  await expect(page.locator('#cantidad-0')).toHaveAttribute('aria-invalid', 'true');
  await expect(page.getByText('Ingresa entre 0.01 y 99999999.99, con hasta dos decimales.', { exact: true })).toBeVisible();
  expect(solicitudes).toHaveLength(0);
  await evidencia(page, info, 'CP07-cantidad-invalida');
});
