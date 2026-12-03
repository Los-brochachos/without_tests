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

test('CP09 - Conductor inicia y finaliza su atención y conserva las horas reales', async ({ page, request }, info) => {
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
  const nuevo = await request.post(`${backend}/api/v1/pedidos`, { headers: { Authorization: `Bearer ${cliente}` }, data: { fechaEntregaEstimada: '2030-01-01', prioridad: 'MEDIA', detalles: [{ idProducto: catalogo[0].idProducto, cantidad: 1 }] } });
  expect(nuevo.status()).toBe(201);
  const pedido = await nuevo.json();
  const programador = await autenticar(request, backend, process.env['E2E_PROGRAMADOR_CORREO'] || 'programador1@without.example', process.env['E2E_PROGRAMADOR_CLAVE'] || clave);
  const cabecera = { Authorization: `Bearer ${programador}` };
  const recursos = await request.get(`${backend}/api/v1/cisternas/activas`, { headers: cabecera });
  const personas = await request.get(`${backend}/api/v1/conductores/activos`, { headers: cabecera });
  const agenda = await request.get(`${backend}/api/v1/atenciones`, { headers: cabecera });
  expect(recursos.status()).toBe(200); expect(personas.status()).toBe(200); expect(agenda.status()).toBe(200);
  // Conductor exclusivo: no modifica las atenciones en curso del seeder.
  const admin = await autenticar(request, backend, process.env['E2E_CORREO']!, clave);
  const marca = Date.now().toString();
  const correo = 'cp09.' + marca + '@without.example';
  const creado = await request.post(backend + '/api/v1/conductores', {
    headers: { Authorization: 'Bearer ' + admin },
    data: { correo, contraseña: clave, nombres: 'Prueba E2E', apellidos: 'WITHOUT CP09',
      dni: marca.slice(-8), telefono: '999999999', direccion: 'Entorno de pruebas local',
      fechaIngreso: new Date().toISOString().slice(0,10), licenciaConducir: 'E2E' + marca,
      categoriaLicencia: 'A_IIIC', fechaVencimientoLicencia: '2040-01-01' }
  });
  expect(creado.status()).toBe(201);
  const conductor = await creado.json();
  expect(conductor, 'La cuenta CONDUCTOR debe tener un conductor activo asociado').toBeTruthy();
  const inicio = new Date(Date.UTC(2030, 0, 1, 8) + pedido.idPedido * 7200000).toISOString().slice(0, 19);
  const fin = new Date(new Date(`${inicio}Z`).getTime() + 3600000).toISOString().slice(0, 19);
  const atenciones = await agenda.json();
  const cisterna = (await recursos.json()).find((c: any) => !atenciones.some((a: any) => a.idCisterna === c.idCisterna && ['PROGRAMADA', 'EN_CURSO'].includes(a.estado) && (!a.fechaFinProgramada || (a.fechaInicioProgramada < fin && a.fechaFinProgramada > inicio))));
  expect(cisterna, 'Debe existir una cisterna activa disponible').toBeTruthy();
  const programada = await request.post(`${backend}/api/v1/atenciones`, { headers: cabecera, data: { idPedido: pedido.idPedido, idConductor: conductor.idTrabajador, idCisterna: cisterna.idCisterna, fechaInicioProgramada: inicio, fechaFinProgramada: fin, observaciones: 'Preparación CP09' } });
  expect(programada.status()).toBe(201);
  const atencion = await programada.json();

  await page.goto('/login');
  await page.locator('#correo').fill(correo);
  await page.locator('input[type="password"]').fill(clave);
  const [usuario] = await Promise.all([
    esperarRespuesta(page, '/api/v1/usuarios/me'),
    page.locator('form button[type=submit]').click(),
  ]);
  expect(usuario.status()).toBe(200);
  await expect(page).toHaveURL(/\/dashboard$/);
  const misAtenciones = await enlaceAtenciones(page, 'Mis atenciones');
  const consultaAsignadas = await capturarJson(page, '/api/v1/atenciones/asignadas', 'GET');
  const [asignadas] = await Promise.all([
    consultaAsignadas.respuesta,
    misAtenciones.click(),
  ]);
  expect(asignadas.status).toBe(200);
  expect(asignadas.body.length).toBeGreaterThan(0);
  expect(asignadas.body.every((a: any) => a.idConductor === conductor.idTrabajador)).toBe(true);
  const fila = page.getByRole('table').locator('tbody tr').filter({ has: page.getByText('#' + atencion.idAtencion, { exact: true }) });
  await page.locator('#buscar-mis-atenciones').fill(String(atencion.idAtencion));
  await expect(page.getByRole('table')).toBeVisible();
  await expect(fila).toHaveCount(1);
  await fila.getByRole('link', { name: /Ver atención/ }).click();
  await expect(page.getByTestId('estado-atencion')).toHaveText('PROGRAMADA');
  await expect(page.getByRole('button', { name: /Finalizar atención/ })).toHaveCount(0);
  await evidencia(page, info, 'CP09-atencion-asignada');
  const iniciada = await capturarJson(page, `/api/v1/atenciones/${atencion.idAtencion}/iniciar`, 'PATCH');
  await page.getByRole('button', { name: /Iniciar atención/ }).click();
  const registroInicio = await iniciada.respuesta;
  expect(registroInicio.status, `PATCH /api/v1/atenciones/${atencion.idAtencion}/iniciar (${registroInicio.body?.timestamp ?? 'sin marca de tiempo del servidor'})`).toBe(200);
  
  expect(registroInicio.body.estado).toBe('EN_CURSO');
  expect(registroInicio.body.fechaInicio).toBeTruthy();
  await expect(page.getByTestId('estado-atencion')).toHaveText('EN_CURSO');
  await evidencia(page, info, 'CP09-atencion-en-curso');
  await page.getByRole('button', { name: /Finalizar atención/ }).click();
  const finalizada = await capturarJson(page, `/api/v1/atenciones/${atencion.idAtencion}/finalizar`, 'PATCH');
  await page.getByRole('button', { name: /Confirmar finalización/ }).click();
  const registroFin = await finalizada.respuesta;
  expect(registroFin.status, `PATCH /api/v1/atenciones/${atencion.idAtencion}/finalizar (${registroFin.body?.timestamp ?? 'sin marca de tiempo del servidor'})`).toBe(200);
  expect(registroFin.body.estado).toBe('FINALIZADA');

  
  expect(registroFin.body.fechaInicio).toBe(registroInicio.body.fechaInicio);
  expect(new Date(registroFin.body.fechaFin).getTime()).toBeGreaterThanOrEqual(new Date(registroFin.body.fechaInicio).getTime());
  await expect(page.getByTestId('estado-atencion')).toHaveText('FINALIZADA');
  await evidencia(page, info, 'CP09-atencion-finalizada');
  await page.getByRole('link', { name: 'Volver a mis atenciones', exact: true }).click();
  await page.getByRole('button', { name: /^Historial/ }).click();
  await page.locator('#buscar-mis-atenciones').fill(String(atencion.idAtencion));
  const verAtencion = fila.getByRole('link', { name: /Ver atención/ });
  await expect(verAtencion).toBeVisible();
  const consultaPersistencia = await capturarJson(page, `/api/v1/atenciones/asignadas/${atencion.idAtencion}`, 'GET');
  const [persistido] = await Promise.all([
    consultaPersistencia.respuesta,
    verAtencion.click(),
  ]);
  expect(persistido.status).toBe(200);
  expect(persistido.body).toMatchObject({ idAtencion: atencion.idAtencion, estado: 'FINALIZADA', fechaInicio: registroInicio.body.fechaInicio, fechaFin: registroFin.body.fechaFin });
  await expect(page.getByTestId('inicio-real')).toHaveText(formatoFecha(registroInicio.body.fechaInicio));
  await expect(page.getByTestId('fin-real')).toHaveText(formatoFecha(registroFin.body.fechaFin));
  await expect(page.getByRole('button', { name: /Iniciar atención/ })).toHaveCount(0);
  await expect(page.getByRole('button', { name: /Finalizar atención/ })).toHaveCount(0);
  await evidencia(page, info, 'CP09-persistencia-confirmada');
  const repetida = await request.patch(`${backend}/api/v1/atenciones/${atencion.idAtencion}/finalizar`, { headers: { Authorization: registroFin.headers['authorization'] }, data: {} });
  expect(repetida.status()).toBe(400);
  await info.attach('atencion-realizada', { body: JSON.stringify({ idPedido: pedido.idPedido, idAtencion: atencion.idAtencion, estado: 'FINALIZADA', fechaInicio: registroInicio.body.fechaInicio, fechaFin: registroFin.body.fechaFin }), contentType: 'application/json' });
});

function formatoFecha(iso: string) { const d = new Date(iso); return new Intl.DateTimeFormat('en-GB', { day:'2-digit', month:'2-digit', year:'numeric', hour:'2-digit', minute:'2-digit', hour12:false }).format(d).replace(',', ''); }
