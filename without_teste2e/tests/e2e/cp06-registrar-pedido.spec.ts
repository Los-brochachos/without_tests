import { capturarJson } from './capturar-json';
import { test, expect, evidencia } from './soporte-actividad08';
import { ingresarCliente } from './soporte-cliente';

test('CP06 - Cliente registra un pedido y consulta los datos persistidos', async ({ page }, info) => {
  await ingresarCliente(page);
  const fecha = new Date();
  fecha.setDate(fecha.getDate() + 3);
  const entrega = `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, '0')}-${String(fecha.getDate()).padStart(2, '0')}`;
  await page.locator('#fecha-entrega').fill(entrega);
  await page.locator('#prioridad').selectOption('MEDIA');
  const producto = page.locator('#producto-0');
  const opcion = producto.locator('option').nth(1);
  // Angular codifica los valores ngValue; seleccionar por índice conserva el ID numérico.
  const nombreProducto = (await opcion.textContent())!.split(' · ')[0].trim();
  await producto.selectOption({ index: 1 });
  await page.locator('#cantidad-0').fill('2');
  await evidencia(page, info, 'CP06-datos-pedido');
  const guardado = await capturarJson(page, '/api/v1/pedidos');
  const [{ status, body: pedido, entrada }] = await Promise.all([
    guardado.respuesta,
    page.locator('form button[type=submit]').click(),
  ]);
  expect(status).toBe(201);
  expect(pedido.idPedido).toBeGreaterThan(0);
  expect(entrada).toMatchObject({ fechaEntregaEstimada: entrega, prioridad: 'MEDIA', detalles: [{ cantidad: 2, idProducto: expect.any(Number) }] });
  expect(entrada.detalles).toHaveLength(1);
  expect(pedido.estado).toBe('RECIBIDO');
  await expect(page).toHaveURL(new RegExp(`/cliente/pedidos/${pedido.idPedido}$`));
  await expect(page.getByRole('status')).toContainText(`Pedido #${pedido.idPedido} registrado correctamente.`);
  await expect(page.getByRole('heading', { name: 'Pedido #' + pedido.idPedido, exact: true })).toBeVisible();
  await expect(page.getByRole('definition').filter({ hasText: /^RECIBIDO$/ })).toBeVisible();
  await expect(page.getByRole('table')).toContainText(nombreProducto);
  await evidencia(page, info, 'CP06-pedido-registrado');
  // Reabrir el pedido desde el listado fuerza nuevas consultas con la sesión actual.
  await page.getByRole('link', { name: 'Volver a Mis pedidos', exact: true }).click();
  await expect(page).toHaveURL(/\/cliente\/pedidos$/);
  const verPedido = page.getByRole('link', { name: /Ver pedido$/ })
    .and(page.locator(`[href="/cliente/pedidos/${pedido.idPedido}"]`));
  await expect(verPedido).toBeVisible();
  const consultaPedido = await capturarJson(page, `/api/v1/pedidos/mis-pedidos/${pedido.idPedido}`, 'GET');
  const consultaDetalles = await capturarJson(page, `/api/v1/pedidos/${pedido.idPedido}/detalles`, 'GET');
  const [persistido, lineas] = await Promise.all([
    consultaPedido.respuesta,
    consultaDetalles.respuesta,
    verPedido.click(),
  ]);
  expect(persistido.status, 'Consulta del pedido reabierto').toBe(200);
  expect(persistido.body).toMatchObject({ idPedido: pedido.idPedido, fechaEntregaEstimada: entrega, prioridad: 'MEDIA', estado: 'RECIBIDO' });
  expect(lineas.status, 'Consulta de los detalles del pedido reabierto').toBe(200);
  expect(lineas.body).toHaveLength(1);
  expect(lineas.body[0]).toMatchObject({ idProducto: entrada.detalles[0].idProducto, cantidad: 2, nombreProducto });
  await expect(page.getByRole('heading', { name: `Pedido #${pedido.idPedido}`, exact: true })).toBeVisible();
  const filas = page.getByRole('table').locator('tbody tr');
  await expect(filas).toHaveCount(1);
  await expect(filas.first()).toContainText(nombreProducto);
  await evidencia(page, info, 'CP06-persistencia-confirmada');
  await info.attach('pedido-creado', { body: JSON.stringify({ idPedido: pedido.idPedido, entrega, prioridad: 'MEDIA' }), contentType: 'application/json' });
});
