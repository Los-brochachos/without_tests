import { Page } from '@playwright/test';
import { tiempoRespuesta } from './esperar-respuesta';

// Envía la petición al backend real y conserva su respuesta antes de entregarla
// al navegador. Evita perder el cuerpo cuando la aplicación cambia de ruta.
export async function capturarJson(page: Page, path: string, method = 'POST') {
  let resolve!: (value: { status: number; body: any; entrada: any; headers: Record<string, string>; url: string }) => void;
  let reject!: (reason: unknown) => void;
  const respuesta = new Promise<{ status: number; body: any; entrada: any; headers: Record<string, string>; url: string }>((ok, fail) => { resolve = ok; reject = fail; });
  await page.route(url => url.pathname === path, async route => {
    if (route.request().method() !== method) { await route.fallback(); return; }
    try {
      const request = route.request();
      const response = await route.fetch({ maxRedirects: 0, maxRetries: 0, timeout: tiempoRespuesta });
      const body = await response.json();
      const resultado = { status: response.status(), body, entrada: request.postDataJSON(), headers: await request.allHeaders(), url: request.url() };
      await route.fulfill({ response });
      resolve(resultado);
    } catch (error) {
      reject(new Error(`No se pudo capturar la respuesta a ${method} ${path}.`, { cause: error }));
      await route.abort().catch(() => {});
    }
  });
  const limite = setTimeout(
    () => reject(new Error(`No se capturó la respuesta a ${method} ${path} en ${tiempoRespuesta} ms.`)),
    tiempoRespuesta,
  );
  respuesta.then(() => clearTimeout(limite), () => clearTimeout(limite));
  return { respuesta };
}
