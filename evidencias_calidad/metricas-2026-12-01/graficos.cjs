// Gráficos derivados de evidencias; no representan nuevas ejecuciones.
const fs=require('node:fs'),path=require('node:path');
const esc=x=>String(x).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
function grafico(nombre,titulo,datos,max,unidad,nota){
 const ancho=1200,alto=150+datos.length*92;
 let svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${ancho}" height="${alto}" viewBox="0 0 ${ancho} ${alto}" role="img"><title>${esc(titulo)}</title><desc>${esc(nota)}</desc><rect width="100%" height="100%" fill="white"/><g font-family="Arial,sans-serif" fill="#142d45"><text x="35" y="43" font-size="26" font-weight="bold">${esc(titulo)}</text>`;
 for(let i=0;i<datos.length;i++){const [label,n,color]=datos[i],y=85+i*92;
 svg+=`<text x="35" y="${y+24}" font-size="19">${esc(label)}</text><rect x="420" y="${y}" width="${650*n/max}" height="38" rx="3" fill="${color}"/><text x="${430+650*n/max}" y="${y+26}" font-size="20">${esc(String(n).replace('.',','))}${unidad}</text>`;}
 svg+=`<text x="35" y="${alto-28}" font-size="15">${esc(nota)}</text></g></svg>`;
 fs.writeFileSync(path.join(__dirname,nombre),svg);
}
const actual=path.resolve(__dirname,'../actualizacion-2026-12-01');
const fe=JSON.parse(fs.readFileSync(path.join(actual,'cobertura-frontend/coverage-summary.json'),'utf8')).total;
const xml=fs.readFileSync(path.join(actual,'cobertura-backend/jacoco.xml'),'utf8');
const m=[...xml.matchAll(/<counter type="LINE" missed="(\d+)" covered="(\d+)"/g)].at(-1);
const be=Math.round(Number(m[2])*10000/(Number(m[1])+Number(m[2])))/100;
const pruebas=JSON.parse(fs.readFileSync(path.resolve(__dirname,'../trazabilidad-2026-12-01/resultados.json'),'utf8'));
grafico('figura-14-pruebas-locales.svg','Pruebas aprobadas por suite local — 01/12/2026',[
 ['Backend: Maven / JUnit',262,'#125b91'],['Frontend: Angular / Vitest',93,'#168478'],['Funcionales: Playwright',pruebas.stats.expected,'#8864ad']],300,'',
 'Fuente: logs y JSON originales. Suites independientes; las 23 pruebas Playwright cubren 15 casos únicos.');
grafico('figura-15-cobertura-lineas.svg','Cobertura de líneas — 01/12/2026',[
 ['Backend: JaCoCo',be,'#125b91'],['Frontend: Vitest Coverage',fe.lines.pct,'#168478']],100,' %',
 'Fuente: contadores de los reportes originales. Cada herramienta tiene su propio alcance y denominador.');
grafico('figura-16-severidad.svg','Incidencias DEF01–DEF08 por severidad',[
 ['Crítica: 0 de 8',0,'#8c2438'],['Alta: 6 de 8',75,'#bb5b28'],['Media: 1 de 8',12.5,'#b18b25'],['Baja: 1 de 8',12.5,'#168478']],100,' %',
 'Fuente: clasificación del informe. Incluye incidencias corregidas; DEF09 se excluye por clasificación provisional.');
console.log('Tres gráficos SVG derivados guardados. No se ejecutaron pruebas.');
