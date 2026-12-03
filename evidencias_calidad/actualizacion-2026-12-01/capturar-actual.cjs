// Capturas reales de páginas públicas y AXE Core; no envía formularios ni usa credenciales.
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('../../without_teste2e/node_modules/playwright');
async function main() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
  const summaries = [];
  try {
    for (const route of ['inicio', 'nosotros', 'contacto', 'productos', 'login', 'register']) {
      await page.goto(`http://localhost:4201/${route}`, { waitUntil: 'networkidle', timeout: 60000 });
      await page.locator('h1').first().waitFor({ timeout: 20000 });
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.race([Promise.all([...document.images].filter(img => img.complete).map(img => img.decode().catch(() => {}))), new Promise(resolve => setTimeout(resolve, 5000))]);
      });
      await page.screenshot({ path: path.join(__dirname, `${route}-completa.png`), fullPage: true });
      await page.screenshot({ path: path.join(__dirname, `${route}-principal.png`) });
      await page.addScriptTag({ path: path.resolve(__dirname, '../herramientas/node_modules/axe-core/axe.min.js') });
      const result = await page.evaluate(() => axe.run(document, {
        runOnly: { type: 'tag', values: ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice'] }
      }));
      fs.writeFileSync(path.join(__dirname, `axe-${route}.json`), JSON.stringify(result, null, 2));
      summaries.push({ route, url: page.url(), timestamp: result.timestamp, engine: result.testEngine,
        language: await page.locator('html').getAttribute('lang'),
        violations: result.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.length, targets: v.nodes.map(n => n.target) })),
        incomplete: result.incomplete.map(v => ({ id: v.id, nodes: v.nodes.length })) });
      fs.writeFileSync(path.join(__dirname, 'resumen-axe-actual.json'), JSON.stringify(summaries, null, 2));
      console.log(`${route}: captura real guardada; ${result.violations.length} reglas con violaciones`);
    }
  } finally { await browser.close(); }
}
main().catch(error => { console.error(error.message); process.exitCode = 1; });
