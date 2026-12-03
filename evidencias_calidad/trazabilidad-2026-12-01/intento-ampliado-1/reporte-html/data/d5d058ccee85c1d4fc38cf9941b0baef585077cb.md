# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cp12-trazabilidad-ampliada.spec.ts >> CP05 ampliado - CA07.2 limpiar búsqueda restablece listado
- Location: tests\e2e\cp12-trazabilidad-ampliada.spec.ts:118:5

# Error details

```
Error: expect(locator).toHaveCount(expected) failed

Locator:  getByRole('table').locator('tbody tr')
Expected: 1
Received: 2
Timeout:  5000ms

Call log:
  - Expect "toHaveCount" getByRole('table').locator('tbody tr') with timeout 5000ms
  - waiting for getByRole('table').locator('tbody tr')
    14 × locator resolved to 2 elements
       - unexpected value "2"

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - generic [ref=e4]:
    - banner [ref=e6]:
      - generic [ref=e7]:
        - generic [aria-hidden] [ref=e9]: 
        - generic [ref=e10]:
          - heading "Panel de control" [level=1] [ref=e11]
          - paragraph [ref=e12]: Sistema de Monitoreo de Atención
      - generic [ref=e13]:
        - button "Activar modo oscuro" [ref=e14]:
          - generic [aria-hidden] [ref=e15]: 
        - button "Notificaciones" [ref=e16]:
          - generic [aria-hidden] [ref=e17]: 
        - button "Opciones de usuario" [ref=e19]:
          - generic [ref=e20]: A
          - generic [ref=e21]:
            - paragraph [ref=e22]: admin@without.example
            - paragraph [ref=e23]: admin
          - generic [aria-hidden] [ref=e24]: 
    - generic [ref=e25]:
      - text: 
      - generic [ref=e26]:
        - text: 
        - complementary [ref=e28]:
          - generic [ref=e30]:
            - generic [aria-hidden] [ref=e32]: 
            - generic [ref=e33]:
              - paragraph [ref=e34]: Andrea Torres
              - paragraph [ref=e35]: Personal · ADMIN
          - generic [ref=e36]:
            - generic [ref=e37]: Buscar navegación
            - generic [ref=e38]:
              - generic [aria-hidden]: 
              - searchbox "Buscar navegación" [ref=e39]: usuarios
          - generic [ref=e40]:
            - paragraph [ref=e41]: Menú principal
            - navigation "Navegación principal" [ref=e42]:
              - link "Resumen" [ref=e43] [cursor=pointer]:
                - /url: /dashboard
                - generic [aria-hidden] [ref=e44]: 
              - generic [ref=e46]:
                - button "Usuarios" [expanded] [ref=e47]:
                  - generic [aria-hidden] [ref=e48]: 
                  - generic [aria-hidden] [ref=e50]: 
                - link "Listar usuarios" [ref=e52] [cursor=pointer]:
                  - /url: /dashboard/usuarios
                  - generic [aria-hidden] [ref=e53]: 
          - generic [ref=e55]:
            - generic [ref=e56]:
              - generic [aria-hidden] [ref=e58]: 
              - generic [ref=e59]:
                - paragraph [ref=e60]: ¿Necesitas ayuda?
                - paragraph [ref=e61]: Consulta el centro de soporte
            - paragraph [ref=e63]: Sistema de Monitoreo de Atención
      - main [ref=e64]:
        - generic [ref=e68]:
          - generic [ref=e69]:
            - generic [ref=e70]:
              - link " Volver al inicio" [ref=e71] [cursor=pointer]:
                - /url: /dashboard
                - generic [ref=e72]: 
                - text: Volver al inicio
              - paragraph [ref=e73]: Seguridad
              - heading "Usuarios" [level=1] [ref=e74]
              - paragraph [ref=e75]: Cuentas de acceso al sistema con su rol y estado.
            - button " Actualizar listado" [ref=e76]:
              - generic [ref=e77]: 
              - text: Actualizar listado
          - article [ref=e78]:
            - generic [ref=e79]:
              - generic [ref=e80]:
                - generic [ref=e81]:
                  - generic [ref=e82]: 
                  - generic [ref=e84]:
                    - heading "Listado de usuarios" [level=2] [ref=e85]
                    - paragraph [ref=e86]: 10 registros por página.
                - generic [ref=e87]:
                  - generic [ref=e88]: 
                  - text: 2 usuarios
              - generic [ref=e89]:
                - generic [ref=e90]:
                  - generic [ref=e91]: Buscar
                  - generic [ref=e92]:
                    - generic: 
                    - searchbox "Buscar" [active] [ref=e93]: admin@without.example
                - generic [ref=e94]:
                  - generic [ref=e95]: Rol
                  - combobox "Rol" [ref=e96] [cursor=pointer]:
                    - option "Todos los roles" [selected]
                    - option "SUPERADMIN"
                    - option "ADMIN"
                    - option "ANALISTA"
                    - option "PROGRAMADOR"
                    - option "CONDUCTOR"
                    - option "TECNICO"
                    - option "CLIENTE"
                - generic [ref=e97]:
                  - generic [ref=e98]: Estado
                  - combobox "Estado" [ref=e99] [cursor=pointer]:
                    - option "Todos" [selected]
                    - option "ACTIVO"
                    - option "INACTIVO"
            - table [ref=e101]:
              - caption [ref=e102]: Usuarios
              - rowgroup [ref=e103]:
                - row [ref=e104]:
                  - columnheader "Usuario" [ref=e105]
                  - columnheader "Correo" [ref=e106]
                  - columnheader "Rol" [ref=e107]
                  - columnheader "Estado" [ref=e108]
                  - columnheader "Acciones" [ref=e109]
              - rowgroup [ref=e110]:
                - row [ref=e111]:
                  - cell "#1" [ref=e112]
                  - cell " superadmin@without.example" [ref=e113]:
                    - generic [ref=e114]: 
                    - text: superadmin@without.example
                  - cell "SUPERADMIN" [ref=e115]
                  - cell "ACTIVO" [ref=e116]
                  - cell " Protegida" [ref=e117]:
                    - generic "Cuenta protegida" [ref=e118]:
                      - generic [ref=e119]: 
                      - text: Protegida
                - row [ref=e120]:
                  - cell "#2" [ref=e121]
                  - cell " admin@without.example" [ref=e122]:
                    - generic [ref=e123]: 
                    - text: admin@without.example
                  - cell "ADMIN" [ref=e124]
                  - cell "ACTIVO" [ref=e125]
                  - cell " Protegida" [ref=e126]:
                    - generic "Tu propia cuenta" [ref=e127]:
                      - generic [ref=e128]: 
                      - text: Protegida
            - generic [ref=e130]:
              - paragraph [ref=e131]: 2 resultados encontrados
              - generic [ref=e132]:
                - button " Anterior" [disabled] [ref=e133]:
                  - generic [ref=e134]: 
                  - text: Anterior
                - generic [ref=e135]: Página 1 de 1
                - button "Siguiente " [disabled] [ref=e136]:
                  - text: Siguiente
                  - generic [ref=e137]: 
  - generic:
    - alertdialog
```

# Test source

```ts
  24  |     expect(r.status(), `Preparación de sesión ${rol}`).toBe(200);
  25  |     this.tokens[rol] = (await r.json()).access_token;
  26  |   }
  27  |   async call(rol: string, method: string, path: string, data?: any, esperado = 200) {
  28  |     const r = await this.request.fetch(`${base}${path}`, {
  29  |       method, headers: { Authorization: `Bearer ${this.tokens[rol]}` }, data,
  30  |     });
  31  |     const text = await r.text();
  32  |     let body: any; try { body = JSON.parse(text); } catch { body = text; }
  33  |     const seguro = (x: any): any => x && typeof x === 'object'
  34  |       ? Array.isArray(x) ? x.map(seguro) : Object.fromEntries(Object.entries(x).map(([k,v]) => [k, /contrase|password|token|secret/i.test(k) ? '[OMITIDO]' : seguro(v)])) : x;
  35  |     this.registros.push({ fecha: new Date().toISOString(), rol, method, path,
  36  |       entrada: seguro(data), esperadoHTTP: esperado, obtenidoHTTP: r.status(), respuesta: seguro(body) });
  37  |     expect(r.status(), `${method} ${path}: ${text.slice(0, 250)}`).toBe(esperado);
  38  |     return body;
  39  |   }
  40  |   async preparar() {
  41  |     await this.login('admin', 'admin@without.example');
  42  |     await this.login('cliente', 'cliente1@without.example');
  43  |     await this.login('programador', 'programador1@without.example');
  44  |     this.producto = (await this.call('cliente', 'GET', '/api/v1/productos/activos'))[0];
  45  |     this.cisternas = await this.call('programador', 'GET', '/api/v1/cisternas/activas');
  46  |     this.conductores = await this.call('programador', 'GET', '/api/v1/conductores/activos');
  47  |   }
  48  |   datosPedido() { return { fechaEntregaEstimada: '2037-06-01', prioridad: 'MEDIA', detalles: [{ idProducto: this.producto.idProducto, cantidad: 2 }] }; }
  49  |   async pedido() { return this.call('cliente', 'POST', '/api/v1/pedidos', this.datosPedido(), 201); }
  50  |   async pedidoEstado(id: number, estado: string) {
  51  |     const p = await this.call('cliente', 'GET', `/api/v1/pedidos/mis-pedidos/${id}`);
  52  |     expect(p.estado).toBe(estado); return p;
  53  |   }
  54  |   async seguimiento(id: number, estado: string) {
  55  |     const s = await this.call('cliente', 'GET', `/api/v1/pedidos/${id}/seguimiento`);
  56  |     expect(s).toEqual(expect.arrayContaining([expect.objectContaining({ idPedido: id, estado, fechaHora: expect.any(String) })]));
  57  |     return s;
  58  |   }
  59  |   datosAtencion(p: any, conductor = this.conductores[0].idTrabajador, cisterna = this.cisternas[0].idCisterna) {
  60  |     const fecha = new Date(Date.UTC(2037, 5, 1, 8) + p.idPedido * 7200000);
  61  |     return { idPedido: p.idPedido, idConductor: conductor, idCisterna: cisterna,
  62  |       fechaInicioProgramada: fecha.toISOString().slice(0,19),
  63  |       fechaFinProgramada: new Date(+fecha + 3600000).toISOString().slice(0,19), observaciones: 'Prueba local de trazabilidad' };
  64  |   }
  65  |   async programar(conductor?: number) {
  66  |     const p = await this.pedido(); const datos = this.datosAtencion(p, conductor);
  67  |     const a = await this.call('programador', 'POST', '/api/v1/atenciones', datos, 201);
  68  |     expect(a).toMatchObject({ idPedido: p.idPedido, estado: 'PROGRAMADA' });
  69  |     return { p, a, datos };
  70  |   }
  71  |   async conductor(rol: string, inactivo = false) {
  72  |     const id = marca(), correo = `traza.${id}@without.example`;
  73  |     const c = await this.call('admin', 'POST', '/api/v1/conductores', {
  74  |       correo, contraseña: clave, nombres: 'Prueba', apellidos: 'Trazabilidad', dni: id.slice(-8),
  75  |       telefono: '999999999', direccion: 'Entorno local aislado', fechaIngreso: '2026-12-01',
  76  |       licenciaConducir: `T${id}`, categoriaLicencia: 'A_IIIC', fechaVencimientoLicencia: '2040-01-01',
  77  |     }, 201);
  78  |     if (inactivo) await this.call('admin', 'DELETE', `/api/v1/conductores/${c.idTrabajador}`, undefined, 204);
  79  |     else await this.login(rol, correo);
  80  |     return c;
  81  |   }
  82  |   async snapshot(pedido: number) {
  83  |     return { pedido: await this.call('cliente','GET',`/api/v1/pedidos/mis-pedidos/${pedido}`),
  84  |       seguimiento: await this.call('cliente','GET',`/api/v1/pedidos/${pedido}/seguimiento`),
  85  |       atenciones: await this.call('programador','GET','/api/v1/atenciones') };
  86  |   }
  87  |   async rechazarCrear(datos: any) {
  88  |     const antes = await this.snapshot(datos.idPedido);
  89  |     await this.call('programador','POST','/api/v1/atenciones',datos,400);
  90  |     expect(await this.snapshot(datos.idPedido)).toEqual(antes);
  91  |   }
  92  |   async rechazarCambio(a: any, data: any, sufijo = '', rol = 'programador', status = 400) {
  93  |     const antes = await this.snapshot(a.idPedido);
  94  |     await this.call(rol,'PATCH',`/api/v1/atenciones/${a.idAtencion}${sufijo}`,data,status);
  95  |     expect(await this.snapshot(a.idPedido)).toEqual(antes);
  96  |   }
  97  | }
  98  | const sesiones = new Map<TestInfo, Sesion>();
  99  | test.beforeEach(async ({ request }, info) => { const s = new Sesion(request); sesiones.set(info,s); await s.preparar(); });
  100 | test.afterEach(async ({}, info) => {
  101 |   const s = sesiones.get(info);
  102 |   await info.attach('evidencia-http-sin-credenciales', { body: JSON.stringify(s?.registros ?? [], null, 2), contentType: 'application/json' });
  103 |   sesiones.delete(info);
  104 | });
  105 | const sesion = () => sesiones.get(test.info())!;
  106 | 
  107 | test('CP03 ampliado - CA05.3 campos omitidos por separado', async ({ page }, info) => {
  108 |   await page.goto('/login');
  109 |   let envios = 0; page.on('request', r => { if (r.method()==='POST' && r.url().endsWith('/auth/login')) envios++; });
  110 |   await page.locator('#correo').fill('admin@without.example');
  111 |   await page.locator('form button[type=submit]').click();
  112 |   await expect(page.getByText('La contraseña es obligatoria.', { exact:true })).toBeVisible();
  113 |   await page.locator('#correo').fill(''); await page.locator('input[type=password]').fill(clave);
  114 |   await page.locator('form button[type=submit]').click();
  115 |   await expect(page.getByText('El correo es obligatorio.', { exact:true })).toBeVisible();
  116 |   expect(envios).toBe(0); await evidencia(page,info,'CP03-variantes-independientes');
  117 | });
  118 | test('CP05 ampliado - CA07.2 limpiar búsqueda restablece listado', async ({ page }, info) => {
  119 |   await ingresar(page); await page.locator('#buscar-menu').fill('usuarios');
  120 |   await page.getByRole('link',{name:'Listar usuarios',exact:true}).click();
  121 |   const tabla=page.getByRole('table'); await expect(tabla.locator('tbody tr').first()).toBeVisible();
  122 |   const inicial=await tabla.locator('tbody tr').count();
  123 |   const buscar=page.getByRole('searchbox',{name:'Buscar',exact:true});
> 124 |   await buscar.fill('admin@without.example'); await expect(tabla.locator('tbody tr')).toHaveCount(1);
      |                                                                                       ^ Error: expect(locator).toHaveCount(expected) failed
  125 |   await buscar.fill(''); await expect(tabla.locator('tbody tr')).toHaveCount(inicial);
  126 |   await evidencia(page,info,'CP05-listado-restablecido');
  127 | });
  128 | test('CP06 ampliado - CA01.1 CA01.4 datos persistidos y seguimiento inicial', async () => {
  129 |   const s=sesion(), p=await s.pedido(); expect(p.idPedido).toBeGreaterThan(0);
  130 |   const guardado=await s.pedidoEstado(p.idPedido,'RECIBIDO');
  131 |   expect(guardado).toMatchObject({ fechaEntregaEstimada:'2037-06-01',prioridad:'MEDIA' });
  132 |   const detalles=await s.call('cliente','GET',`/api/v1/pedidos/${p.idPedido}/detalles`);
  133 |   expect(detalles).toHaveLength(1); expect(detalles[0]).toMatchObject({ idProducto:s.producto.idProducto,cantidad:2,estado:'ACTIVO',precioUnitario:s.producto.precioUnitario });
  134 |   await s.seguimiento(p.idPedido,'RECIBIDO');
  135 | });
  136 | test('CP07 ampliado - CA01.2 CA01.3 CA01.5 CA01.6 ocho variantes de pedido', async () => {
  137 |   const s=sesion();
  138 |   for (const campo of ['fechaEntregaEstimada','prioridad','detalles']) await test.step(`Omitir ${campo}`,async()=>{
  139 |     const d:any=s.datosPedido(); delete d[campo]; await s.call('cliente','POST','/api/v1/pedidos',d,400);
  140 |   });
  141 |   for (const cantidad of [0,0.009,0.01]) await test.step(`Cantidad ${cantidad}`,async()=>{
  142 |     const d=s.datosPedido(); d.detalles[0].cantidad=cantidad;
  143 |     const r=await s.call('cliente','POST','/api/v1/pedidos',d,cantidad===0.01?201:400);
  144 |     if(cantidad===0.01) { const ds=await s.call('cliente','GET',`/api/v1/pedidos/${r.idPedido}/detalles`); expect(ds[0].cantidad).toBe(0.01); }
  145 |   });
  146 |   const producto=await s.call('admin','POST','/api/v1/productos',{nombre:`Inactivo ${marca()}`,tipoGas:'Prueba',unidadMedida:'m3',precioUnitario:2},201);
  147 |   await s.call('admin','DELETE',`/api/v1/productos/${producto.idProducto}`,undefined,204);
  148 |   const inactivo=s.datosPedido(); inactivo.detalles[0].idProducto=producto.idProducto;
  149 |   await s.call('cliente','POST','/api/v1/pedidos',inactivo,400);
  150 |   const repetido=s.datosPedido(); repetido.detalles.push({...repetido.detalles[0]});
  151 |   await s.call('cliente','POST','/api/v1/pedidos',repetido,400);
  152 | });
  153 | test('CP08 ampliado - CA02.1 CA02.2 CA02.4 CA02.5 CA02.6 programación y rechazos', async () => {
  154 |   const s=sesion(), p=await s.pedido(), d=s.datosAtencion(p);
  155 |   for(const fin of [d.fechaInicioProgramada,new Date(new Date(d.fechaInicioProgramada+'Z').getTime()-3600000).toISOString().slice(0,19)])
  156 |     await s.rechazarCrear({...d,fechaFinProgramada:fin});
  157 |   const inactivo=await s.conductor('inactivo',true); await s.rechazarCrear({...d,idConductor:inactivo.idTrabajador});
  158 |   const cisternas=await s.call('admin','GET','/api/v1/cisternas'); const cisterna=cisternas.find((c:any)=>c.estado==='INACTIVO'); expect(cisterna).toBeTruthy();
  159 |   await s.rechazarCrear({...d,idCisterna:cisterna.idCisterna});
  160 |   await s.call('programador','POST','/api/v1/atenciones',d,201); await s.pedidoEstado(p.idPedido,'EN_PREPARACION');
  161 |   await s.seguimiento(p.idPedido,'EN_PREPARACION'); await s.rechazarCrear(d);
  162 |   const c=await s.conductor('conductor'), x=await s.programar(c.idTrabajador);
  163 |   await s.call('conductor','PATCH',`/api/v1/atenciones/${x.a.idAtencion}/iniciar`);
  164 |   await s.rechazarCrear(x.datos);
  165 | });
  166 | test('CP09 ampliado - CA03.1 CA03.2 CA03.4 estados horas y seguimiento persistidos', async () => {
  167 |   const s=sesion(), c=await s.conductor('conductor'), {p,a}=await s.programar(c.idTrabajador);
  168 |   const iniciada=await s.call('conductor','PATCH',`/api/v1/atenciones/${a.idAtencion}/iniciar`);
  169 |   expect(iniciada.estado).toBe('EN_CURSO'); expect(iniciada.fechaInicio).toBeTruthy();
  170 |   await s.pedidoEstado(p.idPedido,'DESPACHADO'); await s.seguimiento(p.idPedido,'DESPACHADO');
  171 |   const final=await s.call('conductor','PATCH',`/api/v1/atenciones/${a.idAtencion}/finalizar`);
  172 |   expect(final.estado).toBe('FINALIZADA'); expect(final.fechaFin).toBeTruthy(); expect(final.fechaInicio).toBe(iniciada.fechaInicio);
  173 |   expect(Date.parse(final.fechaFin)).toBeGreaterThanOrEqual(Date.parse(final.fechaInicio));
  174 |   await s.pedidoEstado(p.idPedido,'ENTREGADO');
  175 |   const seguimiento=await s.seguimiento(p.idPedido,'ENTREGADO');
  176 |   expect(seguimiento.map((x:any)=>x.estado)).toEqual(expect.arrayContaining(['RECIBIDO','EN_PREPARACION','DESPACHADO','ENTREGADO']));
  177 |   expect(await s.call('programador','GET',`/api/v1/atenciones/${a.idAtencion}`)).toEqual(final);
  178 | });
  179 | test('CP10 ampliado - CA04.1 CA04.2 CA04.6 edición y conservación ante rechazo', async () => {
  180 |   const s=sesion(), {p,a,datos}=await s.programar();
  181 |   const otro=await s.conductor('otro');
  182 |   const cambio={...datos,idConductor:otro.idTrabajador,idCisterna:s.cisternas[1].idCisterna,observaciones:'Modificada por prueba local'};
  183 |   const editada=await s.call('programador','PATCH',`/api/v1/atenciones/${a.idAtencion}`,cambio);
  184 |   expect(editada).toMatchObject({...cambio,idAtencion:a.idAtencion,idPedido:p.idPedido,estado:'PROGRAMADA'});
  185 |   expect(await s.call('programador','GET',`/api/v1/atenciones/${a.idAtencion}`)).toEqual(editada);
  186 |   for(const fin of [cambio.fechaInicioProgramada,new Date(new Date(cambio.fechaInicioProgramada+'Z').getTime()-3600000).toISOString().slice(0,19)])
  187 |     await s.rechazarCambio(a,{...cambio,fechaFinProgramada:fin});
  188 |   const inactivo=await s.conductor('inactivo',true); await s.rechazarCambio(a,{...cambio,idConductor:inactivo.idTrabajador});
  189 |   const ci=(await s.call('admin','GET','/api/v1/cisternas')).find((x:any)=>x.estado==='INACTIVO');
  190 |   await s.rechazarCambio(a,{...cambio,idCisterna:ci.idCisterna});
  191 |   const ocupada=await s.programar(s.conductores[1].idTrabajador);
  192 |   const intervalo={...cambio,fechaInicioProgramada:ocupada.datos.fechaInicioProgramada,fechaFinProgramada:ocupada.datos.fechaFinProgramada};
  193 |   await s.rechazarCambio(a,{...intervalo,idConductor:ocupada.a.idConductor});
  194 |   await s.rechazarCambio(a,{...intervalo,idCisterna:ocupada.a.idCisterna});
  195 |   await s.call('programador','PATCH',`/api/v1/atenciones/${a.idAtencion}/cancelar`,{observaciones:'Preparar estado no editable'});
  196 |   await s.rechazarCambio(a,cambio);
  197 | });
  198 | test('CP11 ampliado - CA04.3 CA04.5 cancelar con motivo de 250 caracteres', async () => {
  199 |   const s=sesion();
  200 |   for(const motivo of ['Cancelación solicitada por cliente','M'.repeat(250)]) {
  201 |     const {p,a}=await s.programar();
  202 |     const cancelada=await s.call('programador','PATCH',`/api/v1/atenciones/${a.idAtencion}/cancelar`,{observaciones:motivo});
  203 |     expect(cancelada).toMatchObject({idAtencion:a.idAtencion,idPedido:p.idPedido,estado:'CANCELADA',observaciones:motivo});
  204 |     expect(await s.call('programador','GET',`/api/v1/atenciones/${a.idAtencion}`)).toEqual(cancelada);
  205 |     await s.pedidoEstado(p.idPedido,'RECIBIDO');
  206 |     const seg=await s.seguimiento(p.idPedido,'RECIBIDO'); expect(seg).toEqual(expect.arrayContaining([expect.objectContaining({estado:'RECIBIDO',observacion:motivo})]));
  207 |   }
  208 | });
  209 | test('CP12 - CA02.3 CA02.6 conductor ocupado rechaza sin modificar asignaciones', async () => {
  210 |   const s=sesion(), x=await s.programar(), p=await s.pedido();
  211 |   await s.rechazarCrear({...x.datos,idPedido:p.idPedido,idCisterna:s.cisternas[1].idCisterna});
  212 | });
  213 | test('CP13 - CA02.3 CA02.6 cisterna ocupada rechaza sin modificar asignaciones', async () => {
  214 |   const s=sesion(), x=await s.programar(), p=await s.pedido();
  215 |   await s.rechazarCrear({...x.datos,idPedido:p.idPedido,idConductor:s.conductores[1].idTrabajador});
  216 | });
  217 | test('CP14 - CA03.3 CA03.5 conductor ajeno no inicia ni finaliza', async () => {
  218 |   const s=sesion(), a=await s.conductor('asignado'); await s.conductor('ajeno');
  219 |   const primera=await s.programar(a.idTrabajador);
  220 |   await s.rechazarCambio(primera.a,undefined,'/iniciar','ajeno',404);
  221 |   const segunda=await s.programar(a.idTrabajador);
  222 |   await s.call('asignado','PATCH',`/api/v1/atenciones/${segunda.a.idAtencion}/iniciar`);
  223 |   await s.rechazarCambio(segunda.a,undefined,'/finalizar','ajeno',404);
  224 | });
```