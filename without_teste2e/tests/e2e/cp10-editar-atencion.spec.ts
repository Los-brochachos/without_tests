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

test('CP10 - Programador modifica una atención y conserva los cambios al reabrirla', async ({ page, request }, info) => {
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
  const nuevo = await request.post(`${backend}/api/v1/pedidos`, { headers: { Authorization: `Bearer ${cliente}` }, data: { fechaEntregaEstimada: '2031-01-01', prioridad: 'MEDIA', detalles: [{ idProducto: catalogo[0].idProducto, cantidad: 1 }] } });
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
  const inicio = new Date(Date.UTC(2031, 0, 1, 8) + pedido.idPedido * 7200000).toISOString().slice(0, 19);
  const fin = new Date(new Date(`${inicio}Z`).getTime() + 3600000).toISOString().slice(0, 19);
  const atenciones = await agenda.json();
  const cisterna = (await recursos.json()).find((c: any) => !atenciones.some((a: any) => a.idCisterna === c.idCisterna && ['PROGRAMADA', 'EN_CURSO'].includes(a.estado) && (!a.fechaFinProgramada || (a.fechaInicioProgramada < fin && a.fechaFinProgramada > inicio))));
  expect(cisterna, 'Debe existir una cisterna activa disponible').toBeTruthy();
  const programada = await request.post(`${backend}/api/v1/atenciones`, { headers: cabecera, data: { idPedido: pedido.idPedido, idConductor: conductor.idTrabajador, idCisterna: cisterna.idCisterna, fechaInicioProgramada: inicio, fechaFinProgramada: fin, observaciones: 'Preparación CP10' } });
  expect(programada.status()).toBe(201);
  const atencion = await programada.json();

  const inicioNuevo = new Date(new Date(`${inicio}Z`).getTime() + 366 * 86400000).toISOString().slice(0, 19);
  const finNuevo = new Date(new Date(`${inicioNuevo}Z`).getTime() + 5400000).toISOString().slice(0, 19);
  const libre = (a: any) => ['PROGRAMADA', 'EN_CURSO'].includes(a.estado) && (!a.fechaFinProgramada || (a.fechaInicioProgramada < finNuevo && a.fechaFinProgramada > inicioNuevo));
  const otraCisterna = (await recursos.json()).find((c: any) => c.idCisterna !== cisterna.idCisterna && !atenciones.some((a: any) => a.idCisterna === c.idCisterna && libre(a)));
  const otroConductor = (await personas.json()).find((c: any) => c.idTrabajador !== conductor.idTrabajador && !atenciones.some((a: any) => a.idConductor === c.idTrabajador && libre(a)));
  expect(otraCisterna, 'CP10 necesita otra cisterna activa disponible').toBeTruthy();
  expect(otroConductor, 'CP10 necesita otro conductor activo disponible').toBeTruthy();
  const observaciones = `Corrección CP10 para atención ${atencion.idAtencion}`;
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
  await fila.getByRole('link', { name: /Editar/ }).click();
  await expect(page.getByRole('heading', { name: `Editar atención #${atencion.idAtencion}`, exact: true })).toBeVisible();
  await expect(page.locator('#inicio-programado')).toHaveValue(new RegExp('^' + inicio.slice(0, 16) + '(?::00)?$'));
  await expect(page.locator('#observaciones')).toHaveValue('Preparación CP10');
  await evidencia(page, info, 'CP10-datos-originales');
  await page.locator('#inicio-programado').fill(inicioNuevo.slice(0, 16));
  await page.locator('#fin-programado').fill(finNuevo.slice(0, 16));
  await page.locator('#cisterna').selectOption({ label: `${otraCisterna.placa} · ${otraCisterna.nombre}` });
  await page.locator('#conductor').selectOption({ label: `${otroConductor.nombres} ${otroConductor.apellidos}` });
  await page.locator('#observaciones').fill(observaciones);
  await evidencia(page, info, 'CP10-datos-modificados');
  const guardado = await capturarJson(page, `/api/v1/atenciones/${atencion.idAtencion}`, 'PATCH');
  await page.locator('form button[type=submit]').click();
  const respuesta = await guardado.respuesta;
  expect(respuesta.status).toBe(200);
  expect(respuesta.body).toMatchObject({ idAtencion: atencion.idAtencion, idPedido: pedido.idPedido, estado: 'PROGRAMADA', idCisterna: otraCisterna.idCisterna, idConductor: otroConductor.idTrabajador, fechaInicioProgramada: inicioNuevo, fechaFinProgramada: finNuevo, observaciones });
  expect(respuesta.entrada).not.toHaveProperty('idPedido');
  await expect(page.getByRole('status')).toHaveText('Atención actualizada');
  await evidencia(page, info, 'CP10-cambios-guardados');
  await page.getByRole('link', { name: /Volver a Atenciones$/ }).click();
  await page.locator('#buscar-atenciones').fill(String(atencion.idAtencion));
  const editar = fila.getByRole('link', { name: /Editar/ });
  await expect(editar).toBeVisible();
  const consultaPersistencia = await capturarJson(page, `/api/v1/atenciones/${atencion.idAtencion}`, 'GET');
  const [persistida] = await Promise.all([
    consultaPersistencia.respuesta,
    editar.click(),
  ]);
  expect(persistida.status).toBe(200);
  expect(persistida.body).toMatchObject({ idAtencion: atencion.idAtencion, idPedido: pedido.idPedido, estado: 'PROGRAMADA', idCisterna: otraCisterna.idCisterna, idConductor: otroConductor.idTrabajador, fechaInicioProgramada: inicioNuevo, fechaFinProgramada: finNuevo, observaciones });
  await expect(page.locator('#inicio-programado')).toHaveValue(new RegExp('^' + inicioNuevo.slice(0, 16) + '(?::00)?$'));
  await expect(page.locator('#fin-programado')).toHaveValue(new RegExp('^' + finNuevo.slice(0, 16) + '(?::00)?$'));
  await expect(page.locator('#observaciones')).toHaveValue(observaciones);
  await expect(page.locator('#cisterna').locator('option:checked')).toHaveText(`${otraCisterna.placa} · ${otraCisterna.nombre}`);
  await expect(page.locator('#conductor').locator('option:checked')).toHaveText(`${otroConductor.nombres} ${otroConductor.apellidos}`);
  await evidencia(page, info, 'CP10-persistencia-confirmada');
  await info.attach('atencion-editada', { body: JSON.stringify({ idAtencion: atencion.idAtencion, idPedido: pedido.idPedido, inicioNuevo, finNuevo, idCisterna: otraCisterna.idCisterna, idConductor: otroConductor.idTrabajador }), contentType: 'application/json' });
});
