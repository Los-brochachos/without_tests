const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
function files(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(path.join(dir,e.name)):[path.join(dir,e.name)]);}
const source=files(path.join(root,'without_frontend/src')).filter(p=>/\.(ts|html|css)$/.test(p)&&!p.endsWith('.spec.ts'));
const lines=source.reduce((n,p)=>{const s=fs.readFileSync(p,'utf8');return n+s.split(/\r?\n/).length-(s.endsWith('\n')?1:0)},0);
const historical=JSON.parse(fs.readFileSync(path.join(root,'without_teste2e/resultados-without/resultados.json'),'utf8')).stats;
const axe=JSON.parse(fs.readFileSync(path.join(__dirname,'resumen-axe.json'),'utf8'));
const metrics={dateLocal:'2026-11-09 America/Lima',frontend:{files:source.length,physicalLines:lines,kloc:lines/1000,tests:{passed:26,failed:6,total:32,passRate:26/32*100}},backend:{tests:{passed:141,failed:0,total:141,passRate:100}},currentCombinedUnitTests:{passed:167,failed:6,total:173,passRate:167/173*100},historicalE2E:{...historical,passRate:100,rerun:false},accessibility:{pages:axe.length,rulePageViolations:axe.reduce((n,p)=>n+p.violations.length,0),affectedNodeOccurrences:axe.reduce((n,p)=>n+p.violations.reduce((m,v)=>m+v.nodes,0),0),criticalNodeOccurrences:axe.reduce((n,p)=>n+p.violations.filter(v=>v.impact==='critical').reduce((m,v)=>m+v.nodes,0),0),needsReviewNodeOccurrences:axe.reduce((n,p)=>n+p.incomplete.reduce((m,v)=>m+v.nodes,0),0),confirmedDefects:7,grouping:'5 contrast defects (one per affected page), 1 registration landmark defect, 1 document-language defect verified in source',observedDefectsPerFrontendKloc:7/(lines/1000)},sourceFiles:source.map(p=>path.relative(root,p))};
fs.writeFileSync(path.join(__dirname,'metricas.json'),JSON.stringify(metrics,null,2));
console.log(JSON.stringify({...metrics,sourceFiles:undefined},null,2));
