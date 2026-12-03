// Resúmenes derivados del JSON original de Playwright; no ejecuta pruebas.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=__dirname;
const report=JSON.parse(fs.readFileSync(path.join(root,'resultados.json'),'utf8'));
const specs=[];
function visit(s){for(const x of s.specs||[])specs.push(x);for(const x of s.suites||[])visit(x);}
for(const s of report.suites)visit(s);
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rel=p=>path.relative(root,p).replace(/\\/g,'/');
const all=specs.map((s,i)=>{
 const t=s.tests[0],r=t.results.at(-1),cp=s.title.match(/^CP\d+/)?.[0];
 const id=`EV-${String(i+1).padStart(2,'0')}`;
 const attachments=(r.attachments||[]).map(a=>({name:a.name,contentType:a.contentType,
   ...(a.path?{path:rel(a.path)}:{}),...(a.body?{contenido:Buffer.from(a.body,'base64').toString('utf8')}: {})}));
 const e={id,cp,titulo:s.title,archivo:s.file,linea:s.line,proyecto:t.projectName,
   fecha:r.startTime,duracionMs:r.duration,estado:r.status,errores:r.errors||[],adjuntos:attachments};
 fs.writeFileSync(path.join(root,`${id}.json`),JSON.stringify(e,null,2));return e;
});
const ids=(cp,ampliado)=>all.filter(e=>e.cp===cp&&(ampliado===undefined||e.titulo.includes('ampliado')===ampliado)).map(e=>e.id);
const refs=(...cps)=>[...new Set(cps.flatMap(cp=>ids(cp)))];
const ca=[
 ['RF01','HU05','CA05.1','Credenciales válidas y acceso según el rol',refs('CP01','CP06','CP08','CP09')],
 ['RF01','HU05','CA05.2','Contraseña incorrecta: respuesta 401 y permanencia en login',refs('CP02')],
 ['RF01','HU05','CA05.3','Campos vacíos juntos y por separado impiden enviar el login',refs('CP03')],
 ['RF02','HU06','CA06.1','Perfil coincide con la cuenta ADMIN autenticada',refs('CP04')],
 ['RF03','HU07','CA07.1','ADMIN accede al módulo de usuarios',refs('CP05')],
 ['RF03','HU07','CA07.2','Búsqueda parcial y limpieza restablecen las filas del listado',refs('CP05')],
 ['RF04','HU01','CA01.1','Pedido válido obtiene identificador y RECIBIDO',refs('CP06')],
 ['RF04','HU01','CA01.4','Datos, detalles y seguimiento inicial consultados por API',refs('CP06')],
 ['RF05','HU01','CA01.2','Rechazo al omitir fecha, prioridad o detalles',refs('CP07')],
 ['RF05','HU01','CA01.3','Rechazo de cantidades 0 y 0.009 y producto inactivo',refs('CP07')],
 ['RF05','HU01','CA01.5','Rechazo de producto repetido en una solicitud',refs('CP07')],
 ['RF05','HU01','CA01.6','Cantidad 0.01 aceptada y consultada después de guardar',refs('CP07')],
 ['RF06','HU02','CA02.1','Programación crea PROGRAMADA y pedido EN_PREPARACION',refs('CP08')],
 ['RF06','HU02','CA02.2','Fin igual o anterior al inicio: rechazo',refs('CP08')],
 ['RF06','HU02','CA02.5','Conductor y cisterna inactivos: rechazo',refs('CP08')],
 ['RF07','HU02','CA02.3','Conflictos de conductor y cisterna aislados en casos independientes',refs('CP12','CP13')],
 ['RF07','HU02','CA02.4','Segunda atención activa rechazada en PROGRAMADA y EN_CURSO',refs('CP08')],
 ['RF07','HU02','CA02.6','Snapshots antes/después conservan pedidos, seguimiento y asignaciones ante rechazo',refs('CP08','CP12','CP13')],
 ['RF08','HU03','CA03.1','Inicio registra EN_CURSO, hora real y pedido DESPACHADO',refs('CP09')],
 ['RF08','HU03','CA03.2','Finalización registra FINALIZADA, hora real y pedido ENTREGADO',refs('CP09')],
 ['RF08','HU03','CA03.3','Conductor ajeno recibe 404 al intentar iniciar o finalizar',refs('CP14')],
 ['RF08','HU03','CA03.4','Seguimiento conserva las transiciones del flujo',refs('CP09')],
 ['RF08','HU03','CA03.5','Snapshots sin cambios tras las operaciones del conductor ajeno',refs('CP14')],
 ['RF09','HU04','CA04.1','Edición persiste recursos, horario y observaciones conservando identificadores',refs('CP10')],
 ['RF09','HU04','CA04.2','Edición rechazada para atención CANCELADA',refs('CP10')],
 ['RF09','HU04','CA04.6','Edición rechaza horarios, recursos inactivos y ambos conflictos sin modificar datos',refs('CP10')],
 ['RF10','HU04','CA04.3','Cancelación conserva motivo, registra CANCELADA y devuelve pedido a RECIBIDO con seguimiento',refs('CP11')],
 ['RF10','HU04','CA04.4','Motivo ausente, vacío o con espacios: rechazo',refs('CP15')],
 ['RF10','HU04','CA04.5','Motivo de 250 aceptado; 251 rechazado',refs('CP11','CP15')],
 ['RF10','HU04','CA04.7','Cancelación repetida sobre CANCELADA: rechazo',refs('CP15')],
 ['RF10','HU04','CA04.8','Snapshots antes/después conservan estado y datos ante cancelaciones rechazadas',refs('CP15')],
].map(([rf,hu,criterio,verificacion,evidencias])=>({rf,hu,criterio,verificacion,evidencias,
 estado:evidencias.length&&evidencias.every(id=>all.find(e=>e.id===id)?.estado==='passed')?'Pass':'Pendiente/Fail'}));
const rfs=Array.from({length:10},(_,i)=>{
 const rf=`RF${String(i+1).padStart(2,'0')}`,rows=ca.filter(c=>c.rf===rf);
 const evidencias=[...new Set(rows.flatMap(c=>c.evidencias))];
 return {rf,hu:rows[0].hu,criterios:rows.map(c=>c.criterio),casos:[...new Set(evidencias.map(id=>all.find(e=>e.id===id).cp))],evidencias,
  estado:rows.every(c=>c.estado==='Pass')?'Pass en el alcance ejecutado':'Pendiente/Fail'};
});
const resumen={tipo:'Elaboración derivada de resultados reales de Playwright',fechaGeneracion:new Date().toISOString(),
 fechaEjecucion:report.stats.startTime,herramienta:'Playwright / Chromium local',
 frontend:'http://localhost:4202',backend:'http://localhost:8082',base:'localhost:3306/withoutdb_test',
 backendCommit:'0f4fe032ce3182647436276884fb9c9447e2d267',frontendCommit:'5b28fd3a11273c091ac499dde9ae7182fadd6162',
 estadisticasOriginales:report.stats,pruebasAutomatizadas:all.length,casosFuncionalesUnicos:[...new Set(all.map(e=>e.cp))].length,
 requisitos:rfs,criterios:ca,evidencias:all.map(e=>({id:e.id,cp:e.cp,archivo:`${e.id}.json`,estado:e.estado})),
 sha256ResultadoOriginal:crypto.createHash('sha256').update(fs.readFileSync(path.join(root,'resultados.json'))).digest('hex')};
fs.writeFileSync(path.join(root,'matriz-trazabilidad.json'),JSON.stringify(resumen,null,2));
const links=es=>es.map(id=>`<a href="${id}.json">${id}</a>`).join(', ');
const table=(heads,rows)=>`<table><thead><tr>${heads.map(x=>`<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const pass=all.filter(e=>e.estado==='passed').length;
const cps=[...new Set(all.map(e=>e.cp))].sort();
const html=`<!doctype html><html lang="es"><meta charset="utf-8"><title>WITHOUT — Trazabilidad y resultados actuales</title>
<style>body{font:15px/1.5 Arial,sans-serif;color:#14283d;max-width:1500px;margin:32px auto;padding:0 24px}h1,h2{color:#073d65}table{border-collapse:collapse;width:100%;margin:20px 0}th,td{border:1px solid #b7c9d6;padding:9px;text-align:left;vertical-align:top}th{background:#e8f2fa}a{color:#005ba5}.nota{background:#fff5d9;padding:15px}small{font-size:13px}@media print{body{margin:0;font-size:10pt}thead{display:table-header-group}tr{break-inside:avoid}}</style>
<h1>WITHOUT — Matriz de trazabilidad y resultados de ejecución</h1>
<p><strong>Ejecución real:</strong> ${esc(new Date(report.stats.startTime).toLocaleString('es-PE',{timeZone:'America/Lima'}))} (America/Lima). Playwright, Chromium local.</p>
<p><strong>${pass}/${all.length} pruebas automatizadas aprobadas; ${cps.length} casos funcionales únicos; ${rfs.length} requisitos seleccionados y ${ca.length} criterios vinculados.</strong></p>
<p class="nota">Este documento es una elaboración basada en el <a href="resultados.json">JSON original</a> y el <a href="reporte-html/index.html">reporte original de Playwright</a>. Combina 11 recorridos UI y 12 pruebas complementarias UI/API; no son 23 casos funcionales distintos. No representa aceptación por usuarios ni sesiones exploratorias. Los resultados solo acreditan los datos, variantes y ambiente ejecutados; no demuestran ausencia de defectos.</p>
<h2>Tabla para el apartado 2.5 — Trazabilidad</h2>
${table(['RF / HU','Criterios','Casos','Resultado obtenido','Evidencias'],rfs.map(r=>[esc(r.rf+' / '+r.hu),esc(r.criterios.join(', ')),esc(r.casos.join(', ')),esc(r.estado),links(r.evidencias)]))}
<p><em>Nota.</em> Evidencias del 1 de diciembre de 2026. Elaboración propia a partir de reportes originales. Las asociaciones por requisito se limitan a los criterios y variantes detallados a continuación.</p>
<h2>Tabla para el apartado 4 — Resultados de los 15 casos funcionales</h2>
${table(['Caso','Resultado esperado / comprobaciones','Resultado obtenido','Estado','Evidencia'],cps.map(cp=>{
 const es=all.filter(e=>e.cp===cp),criterios=ca.filter(c=>c.evidencias.some(id=>es.some(e=>e.id===id)));
 return [esc(cp),esc([...new Set(criterios.map(c=>c.verificacion))].join('; ')),esc(`${es.filter(e=>e.estado==='passed').length}/${es.length} pruebas de soporte aprobadas; consultar adjuntos para datos y respuestas.`),esc(es.every(e=>e.estado==='passed')?'Pass':'Fail/Pendiente'),links(es.map(e=>e.id))];
}))}
<h2>Detalle de los 31 criterios</h2>
${table(['RF / HU','Criterio','Verificación ejecutada','Estado','Evidencia'],ca.map(c=>[esc(c.rf+' / '+c.hu),esc(c.criterio),esc(c.verificacion),esc(c.estado),links(c.evidencias)]))}
<h2>Índice de evidencias originales por prueba</h2>
${table(['ID','Prueba','Estado / fecha','Código','Adjuntos'],all.map(e=>[links([e.id]),esc(e.titulo),esc(e.estado+' / '+e.fecha),esc(e.archivo+':'+e.linea),e.adjuntos.map(a=>a.path?`<a href="${esc(a.path)}">${esc(a.name)}</a>`:esc(a.name+' (incluido en '+e.id+'.json)')).join('<br>')]))}
<h2>Ambiente, intentos y reproducción</h2>
<p>Frontend localhost:4202, backend localhost:8082 y MySQL localhost:3306/withoutdb_test. Antes de arrancar se comprobó la base de pruebas vacía. El backend se inició con perfil dev para cargar datos ficticios y destino JDBC explícito a withoutdb_test, con create-drop. Esto es un ambiente E2E exclusivo; no es el perfil test de JUnit. No se usó la base habitual ni Render/TiDB. No se modificó código de producción ni se instalaron dependencias.</p>
<p>Referencias: backend <code>${resumen.backendCommit}</code>; frontend <code>${resumen.frontendCommit}</code>. Se ejecutó el árbol local. <a href="ejecucion-final.log">Log final</a>.</p>
<p>La primera ejecución de 11 pruebas aprobó. El primer intento ampliado tuvo 22 aprobaciones y un fallo del script por esperar coincidencia exacta al buscar admin (superadmin también coincide). Se preservó en <a href="intento-ampliado-1/reporte-html/index.html">intento-ampliado-1</a>. Se corrigió únicamente la expectativa del script para comprobar búsqueda parcial y restablecimiento de las filas originales; la repetición final aprobó. No se contabilizó ese fallo como defecto del producto.</p>
<p>Reproducción, con los servidores aislados activos: desde without_tests/without_teste2e ejecutar <code>node_modules\\.bin\\playwright.cmd test --config playwright.trazabilidad.config.ts</code>. La configuración toma la credencial ficticia del seeder en memoria y fija ambos destinos locales; no usar el .env del despliegue. Deshabilitados trace y video para no almacenar solicitudes de autenticación. La configuración original de Playwright permanece intacta.</p>
<p>Al abrir localmente el reporte original, los adjuntos pueden requerir servirlo mediante <code>node_modules\\.bin\\playwright.cmd show-report ../evidencias_calidad/trazabilidad-2026-12-01/reporte-html --port 9324</code>. Esta matriz HTML puede abrirse con doble clic y sus tablas copiarse a Word.</p>
<h2>Pendientes fuera de esta ejecución</h2><ul><li>Ejecutar y documentar PA01–PA05 como escenarios de aceptación independientes.</li><li>Realizar PE01–PE03 con fichas y duración real.</li><li>Compatibilidad actual en Firefox y WebKit: esta ejecución solo usó Chromium.</li><li>Seguridad especializada, rendimiento y concurrencia simultánea no quedan acreditados por estas pruebas secuenciales.</li><li>Para CA04.2 y CA04.7, el estado no permitido representativo fue CANCELADA; no se afirma haber agotado todas las combinaciones de estados.</li></ul>
</html>`;
fs.writeFileSync(path.join(root,'MATRIZ_TRAZABILIDAD.html'),html);
console.log(JSON.stringify({pruebas:all.length,aprobadas:pass,casos:cps.length,requisitos:rfs.length,criterios:ca.length,inicio:report.stats.startTime}));
