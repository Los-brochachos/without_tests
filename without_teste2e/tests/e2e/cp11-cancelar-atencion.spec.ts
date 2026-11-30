import { APIRequestContext } from '@playwright/test';
import { test, expect, evidencia } from './soporte-actividad08';
import { capturarJson } from './capturar-json';
import { esperarRespuesta } from './esperar-respuesta';
import { enlaceAtenciones } from './soporte-atenciones';

async function autenticar(request: APIRequestContext, base: string, correo: string, clave: string) {
  const csrf = await request.get(`${base}/auth/csrf`);
  expect(csrf.status()).toBe(200);
  const datos = await csrf.json();
  const login = await request.post(`${base}/auth/login`, { headers: { [datos.headerName]: datos.token }, data: { correo, contraseña: clave } });
  expect(login.status()).toBe(200);
  return (await login.json()).access_token as string;
}

test('CP11 - Programador cancela una atención con motivo y verifica su persistencia', async ({ page, request }, info) => {
  test.setTimeout(90000);
  const backend = process.env['E2E_API_URL'] || 'http://localhost:8080';
  const clave = process.env['E2E_CLAVE'];
  if (!clave) throw new Error('Configura las credenciales de las cuentas CLIENTE, PROGRAMADOR y CONDUCTOR de prueba.');
  // Precondiciones mediante APIs reales: pedido nuevo y atención asignada al conductor.
  const cliente = await autenticar(request, backend, process.env['E2E_CLIENTE_CORREO'] || 'cliente1@without.example', process.env['E2E_CLIENTE_CLAVE'] || clave);
  const productos = await request.get(`${backend}/api/v1/productos/activos`, { headers: { Authorization: `Bearer ${cliente}` } });
  expect(productos.status()).toBe(200);
  const catalogo = await productos.json();
  expect(catalogo.length).toBeGreaterThan(0);
  const nuevo = await request.post(`${backend}/api/v1/pedidos`, { headers: { Authorization: `Bearer ${cliente}` }, data: { fechaEntregaEstimada: '2033-01-01', prioridad: 'MEDIA', detalles: [{ idProducto: catalogo[0].idProducto, cantidad: 1 }] } });
  expect(nuevo.status()).toBe(201);
  const pedido = await nuevo.json();
  const programador = await autenticar(request, backend, process.env['E2E_PROGRAMADOR_CORREO'] || 'programador1@without.example', process.env['E2E_PROGRAMADOR_CLAVE'] || clave);
  const cabecera = { Authorization: `Bearer ${programador}` };
  const recursos = await request.get(`${backend}/api/v1/cisternas/activas`, { headers: cabecera });
  const personas = await request.get(`${backend}/api/v1/conductores/activos`, { headers: cabecera });
  const agenda = await request.get(`${backend}/api/v1/atenciones`, { headers: cabecera });
  expect(recursos.status()).toBe(200); expect(personas.status()).toBe(200); expect(agenda.status()).toBe(200);
  const correo = process.env['E2E_CONDUCTOR_CORREO'] || 'conductor1@without.example';
  const conductor = (await personas.json()).find((c: any) => c.correo === correo);
  expect(conductor, 'La cuenta CONDUCTOR debe tener un conductor activo asociado').toBeTruthy();
  const inicio = new Date(Date.UTC(2033, 0, 1, 8) + pedido.idPedido * 7200000).toISOString().slice(0, 19);
  const fin = new Date(new Date(`${inicio}Z`).getTime() + 3600000).toISOString().slice(0, 19);
  const atenciones = await agenda.json();
  const cisterna = (await recursos.json()).find((c: any) => !atenciones.some((a: any) => a.idCisterna === c.idCisterna && ['PROGRAMADA', 'EN_CURSO'].includes(a.estado) && (!a.fechaFinProgramada || (a.fechaInicioProgramada < fin && a.fechaFinProgramada > inicio))));
  expect(cisterna, 'Debe existir una cisterna activa disponible').toBeTruthy();
  const programada = await request.post(`${backend}/api/v1/atenciones`, { headers: cabecera, data: { idPedido: pedido.idPedido, idConductor: conductor.idTrabajador, idCisterna: cisterna.idCisterna, fechaInicioProgramada: inicio, fechaFinProgramada: fin, observaciones: 'Preparación CP11' } });
  expect(programada.status()).toBe(201);
  const atencion = await programada.json();

  await page.goto('/login');
  await page.locator('#correo').fill(process.env['E2E_PROGRAMADOR_CORREO'] || 'programador1@without.example');
  await page.locator('input[type="password"]').fill(process.env['E2E_PROGRAMADOR_CLAVE'] || clave);
  const [usuario] = await Promise.all([
    esperarRespuesta(page, '/api/v1/usuarios/me'),
    page.locator('form button[type=submit]').click(),
  ]);
  expect(usuario.status()).toBe(200);
  await expect(page).toHaveURL(/\/dashboard$/);
  await (await enlaceAtenciones(page, 'Listar atenciones')).click();
  await page.locator('#buscar-atenciones').fill(String(atencion.idAtencion));
  const fila = page.getByRole('table').locator('tbody tr').filter({ has: page.getByText('#' + atencion.idAtencion, { exact: true }) });
  await expect(page.getByRole('table')).toBeVisible();
  await expect(fila).toHaveCount(1);
  await fila.getByRole('link', { name: /Cancelar/ }).click();
  await expect(page.getByTestId('estado-atencion')).toHaveText('PROGRAMADA');
  const solicitudes: string[] = [];
  page.on('request', r => { if (r.method() === 'PATCH' && r.url().endsWith(`/api/v1/atenciones/${atencion.idAtencion}/cancelar`)) solicitudes.push(r.url()); });
  await page.getByRole('button', { name: /Cancelar atención/ }).click();
  await expect(page.getByRole('alert')).toHaveText('Ingresa un motivo de cancelación de hasta 250 caracteres.');
  await expect(page.getByRole('button', { name: /Confirmar cancelación/ })).toHaveCount(0);
  expect(solicitudes).toHaveLength(0);
  await page.locator('#motivo-cancelacion').fill('   ');
  await page.getByRole('button', { name: /Cancelar atención/ }).click();
  await expect(page.locator('#motivo-cancelacion')).toHaveAttribute('aria-invalid', 'true');
  expect(solicitudes).toHaveLength(0);
  await evidencia(page, info, 'CP11-motivo-obligatorio');
  const motivo = `Reprogramación solicitada para atención ${atencion.idAtencion}`;
  await page.locator('#motivo-cancelacion').fill(motivo);
  await page.getByRole('button', { name: /Cancelar atención/ }).click();
  await expect(page.getByRole('button', { name: /Confirmar cancelación/ })).toBeVisible();
  expect(solicitudes).toHaveLength(0);
  await evidencia(page, info, 'CP11-confirmacion');
  const cancelacion = await capturarJson(page, `/api/v1/atenciones/${atencion.idAtencion}/cancelar`, 'PATCH');
  await page.getByRole('button', { name: /Confirmar cancelación/ }).click();
  const resultado = await cancelacion.respuesta;
  expect(resultado.status).toBe(200);
  expect(resultado.body).toMatchObject({ idAtencion: atencion.idAtencion, idPedido: pedido.idPedido, estado: 'CANCELADA', observaciones: motivo });
  expect(solicitudes).toHaveLength(1);
  await expect(page.getByRole('status')).toHaveText('Atención cancelada correctamente.');
  await expect(page.getByTestId('estado-atencion')).toHaveText('CANCELADA');
  await expect(page.getByTestId('motivo-registrado')).toHaveText(motivo);
  await evidencia(page, info, 'CP11-atencion-cancelada');
  const consultaPersistencia = await capturarJson(page, '/api/v1/atenciones', 'GET');
  const [persistida] = await Promise.all([
    consultaPersistencia.respuesta,
    page.getByRole('link', { name: /Volver a Atenciones$/ }).click(),
  ]);
  expect(persistida.status).toBe(200);
  expect(persistida.body).toEqual(expect.arrayContaining([
    expect.objectContaining({ idAtencion: atencion.idAtencion, idPedido: pedido.idPedido, estado: 'CANCELADA', observaciones: motivo }),
  ]));
  await page.getByRole('button', { name: /Historial Consultar atenciones/ }).click();
  await page.locator('#buscar-atenciones').fill(String(atencion.idAtencion));
  await expect(fila).toContainText(/Cancelada/i);
  await expect(fila).toContainText(motivo);
  await expect(fila.getByRole('link', { name: /Cancelar/ })).toHaveCount(0);
  await evidencia(page, info, 'CP11-persistencia-confirmada');
  const repetida = await request.patch(`${backend}/api/v1/atenciones/${atencion.idAtencion}/cancelar`, { headers: { Authorization: resultado.headers['authorization'] }, data: { observaciones: motivo } });
  expect(repetida.status()).toBe(400);
  await info.attach('atencion-cancelada', { body: JSON.stringify({ idAtencion: atencion.idAtencion, idPedido: pedido.idPedido, estado: 'CANCELADA', motivo }), contentType: 'application/json' });
});
