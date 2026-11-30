import { capturarJson } from './capturar-json';
import { esperarRespuesta } from './esperar-respuesta';
import { enlaceAtenciones } from './soporte-atenciones';
import { test, expect, evidencia } from './soporte-actividad08';
import { ingresarCliente } from './soporte-cliente';

test('CP08 - Programador asigna fecha, cisterna y conductor a un pedido', async ({ page, browser }, info) => {
  test.setTimeout(60000);
  // Cada ejecución crea su propio pedido para no depender de datos de otras pruebas.
  await ingresarCliente(page);
  const fecha = new Date(); fecha.setDate(fecha.getDate() + 7);
  const dia = `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, '0')}-${String(fecha.getDate()).padStart(2, '0')}`;
  await page.locator('#fecha-entrega').fill(dia);
  await page.locator('#prioridad').selectOption('MEDIA');
  await page.locator('#producto-0').selectOption({ index: 1 });
  await page.locator('#cantidad-0').fill('1');
  const pedidoGuardado = await capturarJson(page, '/api/v1/pedidos');
  const [pedidoRespuesta] = await Promise.all([
    pedidoGuardado.respuesta,
    page.locator('form button[type=submit]').click(),
  ]);
  expect(pedidoRespuesta.status).toBe(201);
  const pedido = pedidoRespuesta.body;
  // Un intervalo distinto por pedido evita agotar los recursos al repetir la suite.
  const fechaProgramacion = new Date(fecha);
  fechaProgramacion.setDate(fechaProgramacion.getDate() + Math.floor(pedido.idPedido / 12));
  const diaProgramacion = `${fechaProgramacion.getFullYear()}-${String(fechaProgramacion.getMonth() + 1).padStart(2, '0')}-${String(fechaProgramacion.getDate()).padStart(2, '0')}`;
  const hora = 8 + (pedido.idPedido % 12);
  const inicio = `${diaProgramacion}T${String(hora).padStart(2, '0')}:00`;
  const fin = `${diaProgramacion}T${String(hora + 1).padStart(2, '0')}:00`;

  // Contexto independiente: la sesión del programador no altera la del cliente.
  const contexto = await browser.newContext({ baseURL: process.env['E2E_BASE_URL'] || 'http://localhost:4200', viewport: { width: 1440, height: 1000 } });
  const operador = await contexto.newPage();
  try {
    const clave = process.env['E2E_PROGRAMADOR_CLAVE'] || process.env['E2E_CLAVE'];
    if (!clave) throw new Error('Configura E2E_PROGRAMADOR_CLAVE para una cuenta PROGRAMADOR.');
    await operador.goto('/login');
    await operador.locator('#correo').fill(process.env['E2E_PROGRAMADOR_CORREO'] || 'programador1@without.example');
    await operador.locator('input[type="password"]').fill(clave);
    const [usuario] = await Promise.all([
      esperarRespuesta(operador, '/api/v1/usuarios/me'),
      operador.locator('form button[type=submit]').click(),
    ]);
    expect(usuario.status()).toBe(200);
    await expect(operador).toHaveURL(/\/dashboard$/);
    await (await enlaceAtenciones(operador, 'Crear atención')).click();
    await expect(operador).toHaveURL(/\/dashboard\/atenciones\/nueva$/);
    await expect(operador.locator('#pedido')).toBeVisible();
    // El formulario debe bloquear una programación sin datos.
    await operador.locator('form button[type=submit]').click();
    await expect(operador.getByRole('alert')).toContainText('Completa los campos obligatorios');
    const selectorPedido = operador.locator('#pedido');
    const opcionPedido = selectorPedido.getByRole('option', {
      name: new RegExp(`^Pedido #${pedido.idPedido} ·`),
    });
    const valorPedido = await opcionPedido.evaluate((opcion: HTMLOptionElement) => opcion.value);
    await selectorPedido.selectOption(valorPedido);
    await operador.locator('#inicio-programado').fill(inicio);
    await operador.locator('#fin-programado').fill(fin);
    await operador.locator('#cisterna').selectOption({ index: 1 });
    await operador.locator('#conductor').selectOption({ index: 1 });
    await operador.locator('#observaciones').fill(`Programación E2E CP08 para pedido ${pedido.idPedido}`);
    await evidencia(operador, info, 'CP08-datos-programacion');
    const guardada = await capturarJson(operador, '/api/v1/atenciones');
    const [{ status, body: atencion, entrada, headers, url }] = await Promise.all([
      guardada.respuesta,
      operador.locator('form button[type=submit]').click(),
    ]);
    expect(status).toBe(201);
    expect(atencion.idAtencion).toBeGreaterThan(0);
    expect(atencion).toMatchObject({ idPedido: pedido.idPedido, idCisterna: entrada.idCisterna, idConductor: entrada.idConductor, estado: 'PROGRAMADA' });
    expect(atencion.fechaInicioProgramada).toBe(`${inicio}:00`);
    expect(atencion.fechaFinProgramada).toBe(`${fin}:00`);
    await expect(operador.getByRole('status')).toHaveText('Atención programada');
    await evidencia(operador, info, 'CP08-programacion-guardada');
    const consulta = await capturarJson(operador, '/api/v1/atenciones', 'GET');
    const [consultaRespuesta] = await Promise.all([
      consulta.respuesta,
      operador.getByRole('link', { name: /Consultar atenciones/ }).click(),
    ]);
    expect(consultaRespuesta.status).toBe(200);
    const registradas = consultaRespuesta.body;
    expect(registradas).toEqual(expect.arrayContaining([expect.objectContaining({ idAtencion: atencion.idAtencion, idPedido: pedido.idPedido, idCisterna: entrada.idCisterna, idConductor: entrada.idConductor, estado: 'PROGRAMADA', fechaInicioProgramada: `${inicio}:00`, fechaFinProgramada: `${fin}:00` })]));
    const fila = operador.getByRole('table').locator('tbody tr').filter({ has: operador.getByText('#' + atencion.idAtencion, { exact: true }) });
    await expect(operador.getByRole('table')).toBeVisible();
    await expect(fila).toHaveCount(1);
    await expect(fila).toContainText('Programada');
    await evidencia(operador, info, 'CP08-programacion-persistida');
    // El backend también bloquea una segunda atención activa para el mismo pedido.
    const duplicada = await operador.request.post(url, {
      headers: { Authorization: headers['authorization'] }, data: entrada,
    });
    expect(duplicada.status()).toBe(400);
    expect((await duplicada.json()).message).toBe('El pedido ya tiene una atención activa');
    await info.attach('programacion-creada', { body: JSON.stringify({ idPedido: pedido.idPedido, idAtencion: atencion.idAtencion, idCisterna: entrada.idCisterna, idConductor: entrada.idConductor }), contentType: 'application/json' });
  } finally { await contexto.close().catch(() => {}); }
});
