const fs = require('node:fs');
const path = require('node:path');
const {chromium} = require('../without_teste2e/node_modules/playwright');
async function main() {
  const browser = await chromium.launch({headless: true});
  const page = await browser.newPage({viewport:{width:1440,height:1000}});
  const summary = [];
  for (const route of ['inicio','nosotros','contacto','productos','login','register']) {
    await page.goto(`http://127.0.0.1:4200/${route}`);
    await page.locator('h1').first().waitFor();
    await page.evaluate(() => document.fonts.ready);
    await page.addScriptTag({path:path.join(__dirname,'herramientas/node_modules/axe-core/axe.min.js')});
    const result = await page.evaluate(async () => axe.run(document, {runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}}));
    fs.writeFileSync(path.join(__dirname,`axe-${route}.json`),JSON.stringify(result,null,2));
    await page.screenshot({path:path.join(__dirname,`${route}.png`),fullPage:true});
    summary.push({route, version:result.testEngine.version, violations:result.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.length,targets:v.nodes.map(n=>n.target),description:v.help})),incomplete:result.incomplete.map(v=>({id:v.id,nodes:v.nodes.length})),passes:result.passes.length});
  }
  await browser.close();
  fs.writeFileSync(path.join(__dirname,'resumen-axe.json'), JSON.stringify(summary,null,2));
  console.log(JSON.stringify(summary,null,2));
}
main().catch(e=>{console.error(e);process.exitCode=1;});
