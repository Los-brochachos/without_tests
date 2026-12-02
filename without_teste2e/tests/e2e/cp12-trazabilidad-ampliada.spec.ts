import { test, expect, APIRequestContext, TestInfo } from '@playwright/test';
import { ingresar, evidencia } from './soporte-actividad08';

// Comprobaciones HTTP reales, complementarias a los once recorridos UI existentes.
// Credenciales solo en memoria; no se adjuntan cabeceras, cookies ni respuestas de login.
const base = process.env['E2E_API_URL'];
test.skip(base !== 'http://localhost:8082' || process.env['E2E_BASE_URL'] !== 'http://localhost:4202',
  'Suite exclusiva de playwright.trazabilidad.config.ts: no ejecutar sobre el despliegue.');
const clave = process.env['E2E_CLAVE']!;
let secuencia = 0;
const marca = () => `${Date.now()}${++secuencia}`;
class Sesion {
  registros: any[] = [];
  tokens: Record<string, string> = {};
  producto: any; conductores: any[] = []; cisternas: any[] = [];
  constructor(public request: APIRequestContext) {}
  async login(rol: string, correo: string) {
    const csrf = await this.request.get(`${base}/auth/csrf`);
    expect(csrf.status()).toBe(200);
    const d = await csrf.json();
    const r = await this.request.post(`${base}/auth/login`, {
      headers: { [d.headerName]: d.token }, data: { correo, contraseña: clave },
    });
    expect(r.status(), `Preparación de sesión ${rol}`).toBe(200);
    this.tokens[rol] = (await r.json()).access_token;
  }
  async call(rol: string, method: string, path: string, data?: any, esperado = 200) {
    const r = await this.request.fetch(`${base}${path}`, {
      method, headers: { Authorization: `Bearer ${this.tokens[rol]}` }, data,
    });
    const text = await r.text();
    let body: any; try { body = JSON.parse(text); } catch { body = text; }
    const seguro = (x: any): any => x && typeof x === 'object'
      ? Array.isArray(x) ? x.map(seguro) : Object.fromEntries(Object.entries(x).map(([k,v]) => [k, /contrase|password|token|secret/i.test(k) ? '[OMITIDO]' : seguro(v)])) : x;
    this.registros.push({ fecha: new Date().toISOString(), rol, method, path,
      entrada: seguro(data), esperadoHTTP: esperado, obtenidoHTTP: r.status(), respuesta: seguro(body) });
    expect(r.status(), `${method} ${path}: ${text.slice(0, 250)}`).toBe(esperado);
    return body;
  }
  async preparar() {
    await this.login('admin', 'admin@without.example');
    await this.login('cliente', 'cliente1@without.example');
    await this.login('programador', 'programador1@without.example');
    this.producto = (await this.call('cliente', 'GET', '/api/v1/productos/activos'))[0];
    this.cisternas = await this.call('programador', 'GET', '/api/v1/cisternas/activas');
    this.conductores = await this.call('programador', 'GET', '/api/v1/conductores/activos');
  }
  datosPedido() { return { fechaEntregaEstimada: '2037-06-01', prioridad: 'MEDIA', detalles: [{ idProducto: this.producto.idProducto, cantidad: 2 }] }; }
  async pedido() { return this.call('cliente', 'POST', '/api/v1/pedidos', this.datosPedido(), 201); }
  async pedidoEstado(id: number, estado: string) {
    const p = await this.call('cliente', 'GET', `/api/v1/pedidos/mis-pedidos/${id}`);
    expect(p.estado).toBe(estado); return p;
  }
  async seguimiento(id: number, estado: string) {
    const s = await this.call('cliente', 'GET', `/api/v1/pedidos/${id}/seguimiento`);
    expect(s).toEqual(expect.arrayContaining([expect.objectContaining({ idPedido: id, estado, fechaHora: expect.any(String) })]));
    return s;
  }
  datosAtencion(p: any, conductor = this.conductores[0].idTrabajador, cisterna = this.cisternas[0].idCisterna) {
    const fecha = new Date(Date.UTC(2037, 5, 1, 8) + p.idPedido * 7200000);
    return { idPedido: p.idPedido, idConductor: conductor, idCisterna: cisterna,
      fechaInicioProgramada: fecha.toISOString().slice(0,19),
      fechaFinProgramada: new Date(+fecha + 3600000).toISOString().slice(0,19), observaciones: 'Prueba local de trazabilidad' };
  }
  async programar(conductor?: number) {
    const p = await this.pedido(); const datos = this.datosAtencion(p, conductor);
    const a = await this.call('programador', 'POST', '/api/v1/atenciones', datos, 201);
    expect(a).toMatchObject({ idPedido: p.idPedido, estado: 'PROGRAMADA' });
    return { p, a, datos };
  }
  async conductor(rol: string, inactivo = false) {
    const id = marca(), correo = `traza.${id}@without.example`;
    const c = await this.call('admin', 'POST', '/api/v1/conductores', {
      correo, contraseña: clave, nombres: 'Prueba', apellidos: 'Trazabilidad', dni: id.slice(-8),
      telefono: '999999999', direccion: 'Entorno local aislado', fechaIngreso: '2026-12-01',
      licenciaConducir: `T${id}`, categoriaLicencia: 'A_IIIC', fechaVencimientoLicencia: '2040-01-01',
    }, 201);
    if (inactivo) await this.call('admin', 'DELETE', `/api/v1/conductores/${c.idTrabajador}`, undefined, 204);
    else await this.login(rol, correo);
    return c;
  }
  async snapshot(pedido: number) {
    return { pedido: await this.call('cliente','GET',`/api/v1/pedidos/mis-pedidos/${pedido}`),
      seguimiento: await this.call('cliente','GET',`/api/v1/pedidos/${pedido}/seguimiento`),
      atenciones: await this.call('programador','GET','/api/v1/atenciones') };
  }
  async rechazarCrear(datos: any) {
    const antes = await this.snapshot(datos.idPedido);
    await this.call('programador','POST','/api/v1/atenciones',datos,400);
    expect(await this.snapshot(datos.idPedido)).toEqual(antes);
  }
  async rechazarCambio(a: any, data: any, sufijo = '', rol = 'programador', status = 400) {
    const antes = await this.snapshot(a.idPedido);
    await this.call(rol,'PATCH',`/api/v1/atenciones/${a.idAtencion}${sufijo}`,data,status);
    expect(await this.snapshot(a.idPedido)).toEqual(antes);
  }
}
const sesiones = new Map<TestInfo, Sesion>();
test.beforeEach(async ({ request }, info) => { const s = new Sesion(request); sesiones.set(info,s); await s.preparar(); });
test.afterEach(async ({}, info) => {
  const s = sesiones.get(info);
  await info.attach('evidencia-http-sin-credenciales', { body: JSON.stringify(s?.registros ?? [], null, 2), contentType: 'application/json' });
  sesiones.delete(info);
});
const sesion = () => sesiones.get(test.info())!;

test('CP03 ampliado - CA05.3 campos omitidos por separado', async ({ page }, info) => {
  await page.goto('/login');
  let envios = 0; page.on('request', r => { if (r.method()==='POST' && r.url().endsWith('/auth/login')) envios++; });
  await page.locator('#correo').fill('admin@without.example');
  await page.locator('form button[type=submit]').click();
  await expect(page.getByText('La contraseña es obligatoria.', { exact:true })).toBeVisible();
  await page.locator('#correo').fill(''); await page.locator('input[type=password]').fill(clave);
  await page.locator('form button[type=submit]').click();
  await expect(page.getByText('El correo es obligatorio.', { exact:true })).toBeVisible();
  expect(envios).toBe(0); await evidencia(page,info,'CP03-variantes-independientes');
});
test('CP05 ampliado - CA07.2 limpiar búsqueda restablece listado', async ({ page }, info) => {
  await ingresar(page); await page.locator('#buscar-menu').fill('usuarios');
  await page.getByRole('link',{name:'Listar usuarios',exact:true}).click();
  const tabla=page.getByRole('table'); await expect(page.locator('article[aria-busy]')).toHaveAttribute('aria-busy','false');
  await expect(tabla.locator('tbody tr').first()).toBeVisible();
  const inicial=await tabla.locator('tbody tr').allTextContents();
  const buscar=page.getByRole('searchbox',{name:'Buscar',exact:true});
  await buscar.fill('admin@without.example');
  // La búsqueda es por coincidencia parcial: también coincide superadmin.
  await expect(tabla.getByText('admin@without.example',{exact:true})).toBeVisible();
  await expect(tabla.locator('tbody tr').filter({hasNotText:'admin@without.example'})).toHaveCount(0);
  await buscar.fill(''); await expect(tabla.locator('tbody tr')).toHaveText(inicial);
  await evidencia(page,info,'CP05-listado-restablecido');
});
test('CP06 ampliado - CA01.1 CA01.4 datos persistidos y seguimiento inicial', async () => {
  const s=sesion(), p=await s.pedido(); expect(p.idPedido).toBeGreaterThan(0);
  const guardado=await s.pedidoEstado(p.idPedido,'RECIBIDO');
  expect(guardado).toMatchObject({ fechaEntregaEstimada:'2037-06-01',prioridad:'MEDIA' });
  const detalles=await s.call('cliente','GET',`/api/v1/pedidos/${p.idPedido}/detalles`);
  expect(detalles).toHaveLength(1); expect(detalles[0]).toMatchObject({ idProducto:s.producto.idProducto,cantidad:2,estado:'ACTIVO',precioUnitario:s.producto.precioUnitario });
  await s.seguimiento(p.idPedido,'RECIBIDO');
});
test('CP07 ampliado - CA01.2 CA01.3 CA01.5 CA01.6 ocho variantes de pedido', async () => {
  const s=sesion();
  for (const campo of ['fechaEntregaEstimada','prioridad','detalles']) await test.step(`Omitir ${campo}`,async()=>{
    const d:any=s.datosPedido(); delete d[campo]; await s.call('cliente','POST','/api/v1/pedidos',d,400);
  });
  for (const cantidad of [0,0.009,0.01]) await test.step(`Cantidad ${cantidad}`,async()=>{
    const d=s.datosPedido(); d.detalles[0].cantidad=cantidad;
    const r=await s.call('cliente','POST','/api/v1/pedidos',d,cantidad===0.01?201:400);
    if(cantidad===0.01) { const ds=await s.call('cliente','GET',`/api/v1/pedidos/${r.idPedido}/detalles`); expect(ds[0].cantidad).toBe(0.01); }
  });
  const producto=await s.call('admin','POST','/api/v1/productos',{nombre:`Inactivo ${marca()}`,tipoGas:'Prueba',unidadMedida:'m3',precioUnitario:2},201);
  await s.call('admin','DELETE',`/api/v1/productos/${producto.idProducto}`,undefined,204);
  const inactivo=s.datosPedido(); inactivo.detalles[0].idProducto=producto.idProducto;
  await s.call('cliente','POST','/api/v1/pedidos',inactivo,400);
  const repetido=s.datosPedido(); repetido.detalles.push({...repetido.detalles[0]});
  await s.call('cliente','POST','/api/v1/pedidos',repetido,400);
});
test('CP08 ampliado - CA02.1 CA02.2 CA02.4 CA02.5 CA02.6 programación y rechazos', async () => {
  const s=sesion(), p=await s.pedido(), d=s.datosAtencion(p);
  for(const fin of [d.fechaInicioProgramada,new Date(new Date(d.fechaInicioProgramada+'Z').getTime()-3600000).toISOString().slice(0,19)])
    await s.rechazarCrear({...d,fechaFinProgramada:fin});
  const inactivo=await s.conductor('inactivo',true); await s.rechazarCrear({...d,idConductor:inactivo.idTrabajador});
  const cisternas=await s.call('admin','GET','/api/v1/cisternas'); const cisterna=cisternas.find((c:any)=>c.estado==='INACTIVO'); expect(cisterna).toBeTruthy();
  await s.rechazarCrear({...d,idCisterna:cisterna.idCisterna});
  await s.call('programador','POST','/api/v1/atenciones',d,201); await s.pedidoEstado(p.idPedido,'EN_PREPARACION');
  await s.seguimiento(p.idPedido,'EN_PREPARACION'); await s.rechazarCrear(d);
  const c=await s.conductor('conductor'), x=await s.programar(c.idTrabajador);
  await s.call('conductor','PATCH',`/api/v1/atenciones/${x.a.idAtencion}/iniciar`);
  await s.rechazarCrear(x.datos);
});
test('CP09 ampliado - CA03.1 CA03.2 CA03.4 estados horas y seguimiento persistidos', async () => {
  const s=sesion(), c=await s.conductor('conductor'), {p,a}=await s.programar(c.idTrabajador);
  const iniciada=await s.call('conductor','PATCH',`/api/v1/atenciones/${a.idAtencion}/iniciar`);
  expect(iniciada.estado).toBe('EN_CURSO'); expect(iniciada.fechaInicio).toBeTruthy();
  await s.pedidoEstado(p.idPedido,'DESPACHADO'); await s.seguimiento(p.idPedido,'DESPACHADO');
  const final=await s.call('conductor','PATCH',`/api/v1/atenciones/${a.idAtencion}/finalizar`);
  expect(final.estado).toBe('FINALIZADA'); expect(final.fechaFin).toBeTruthy(); expect(final.fechaInicio).toBe(iniciada.fechaInicio);
  expect(Date.parse(final.fechaFin)).toBeGreaterThanOrEqual(Date.parse(final.fechaInicio));
  await s.pedidoEstado(p.idPedido,'ENTREGADO');
  const seguimiento=await s.seguimiento(p.idPedido,'ENTREGADO');
  expect(seguimiento.map((x:any)=>x.estado)).toEqual(expect.arrayContaining(['RECIBIDO','EN_PREPARACION','DESPACHADO','ENTREGADO']));
  expect(await s.call('programador','GET',`/api/v1/atenciones/${a.idAtencion}`)).toEqual(final);
});
test('CP10 ampliado - CA04.1 CA04.2 CA04.6 edición y conservación ante rechazo', async () => {
  const s=sesion(), {p,a,datos}=await s.programar();
  const otro=await s.conductor('otro');
  const cambio={...datos,idConductor:otro.idTrabajador,idCisterna:s.cisternas[1].idCisterna,observaciones:'Modificada por prueba local'};
  const editada=await s.call('programador','PATCH',`/api/v1/atenciones/${a.idAtencion}`,cambio);
  expect(editada).toMatchObject({...cambio,idAtencion:a.idAtencion,idPedido:p.idPedido,estado:'PROGRAMADA'});
  expect(await s.call('programador','GET',`/api/v1/atenciones/${a.idAtencion}`)).toEqual(editada);
  for(const fin of [cambio.fechaInicioProgramada,new Date(new Date(cambio.fechaInicioProgramada+'Z').getTime()-3600000).toISOString().slice(0,19)])
    await s.rechazarCambio(a,{...cambio,fechaFinProgramada:fin});
  const inactivo=await s.conductor('inactivo',true); await s.rechazarCambio(a,{...cambio,idConductor:inactivo.idTrabajador});
  const ci=(await s.call('admin','GET','/api/v1/cisternas')).find((x:any)=>x.estado==='INACTIVO');
  await s.rechazarCambio(a,{...cambio,idCisterna:ci.idCisterna});
  const ocupada=await s.programar(s.conductores[1].idTrabajador);
  const intervalo={...cambio,fechaInicioProgramada:ocupada.datos.fechaInicioProgramada,fechaFinProgramada:ocupada.datos.fechaFinProgramada};
  await s.rechazarCambio(a,{...intervalo,idConductor:ocupada.a.idConductor});
  await s.rechazarCambio(a,{...intervalo,idCisterna:ocupada.a.idCisterna});
  await s.call('programador','PATCH',`/api/v1/atenciones/${a.idAtencion}/cancelar`,{observaciones:'Preparar estado no editable'});
  await s.rechazarCambio(a,cambio);
});
test('CP11 ampliado - CA04.3 CA04.5 cancelar con motivo de 250 caracteres', async () => {
  const s=sesion();
  for(const motivo of ['Cancelación solicitada por cliente','M'.repeat(250)]) {
    const {p,a}=await s.programar();
    const cancelada=await s.call('programador','PATCH',`/api/v1/atenciones/${a.idAtencion}/cancelar`,{observaciones:motivo});
    expect(cancelada).toMatchObject({idAtencion:a.idAtencion,idPedido:p.idPedido,estado:'CANCELADA',observaciones:motivo});
    expect(await s.call('programador','GET',`/api/v1/atenciones/${a.idAtencion}`)).toEqual(cancelada);
    await s.pedidoEstado(p.idPedido,'RECIBIDO');
    const seg=await s.seguimiento(p.idPedido,'RECIBIDO'); expect(seg).toEqual(expect.arrayContaining([expect.objectContaining({estado:'RECIBIDO',observacion:motivo})]));
  }
});
test('CP12 - CA02.3 CA02.6 conductor ocupado rechaza sin modificar asignaciones', async () => {
  const s=sesion(), x=await s.programar(), p=await s.pedido();
  await s.rechazarCrear({...x.datos,idPedido:p.idPedido,idCisterna:s.cisternas[1].idCisterna});
});
test('CP13 - CA02.3 CA02.6 cisterna ocupada rechaza sin modificar asignaciones', async () => {
  const s=sesion(), x=await s.programar(), p=await s.pedido();
  await s.rechazarCrear({...x.datos,idPedido:p.idPedido,idConductor:s.conductores[1].idTrabajador});
});
test('CP14 - CA03.3 CA03.5 conductor ajeno no inicia ni finaliza', async () => {
  const s=sesion(), a=await s.conductor('asignado'); await s.conductor('ajeno');
  const primera=await s.programar(a.idTrabajador);
  await s.rechazarCambio(primera.a,undefined,'/iniciar','ajeno',404);
  const segunda=await s.programar(a.idTrabajador);
  await s.call('asignado','PATCH',`/api/v1/atenciones/${segunda.a.idAtencion}/iniciar`);
  await s.rechazarCambio(segunda.a,undefined,'/finalizar','ajeno',404);
});
test('CP15 - CA04.4 CA04.5 CA04.7 CA04.8 cancelaciones rechazadas conservan datos', async () => {
  const s=sesion();
  for(const motivo of [undefined,'','   ','M'.repeat(251)]) {
    const {a}=await s.programar();
    await s.rechazarCambio(a,motivo===undefined?{}:{observaciones:motivo},'/cancelar');
  }
  const {a}=await s.programar();
  await s.call('programador','PATCH',`/api/v1/atenciones/${a.idAtencion}/cancelar`,{observaciones:'Cancelación válida previa'});
  await s.rechazarCambio(a,{observaciones:'No debe aceptarse nuevamente'},'/cancelar');
});
