import { Page } from '@playwright/test';

export const tiempoRespuesta = 20000;

export async function esperarRespuesta(page: Page, path: string, method = 'GET') {
  try {
    return await page.waitForResponse(
      response => new URL(response.url()).pathname === path && response.request().method() === method,
      { timeout: tiempoRespuesta },
    );
  } catch (error) {
    throw new Error(`No se observó la respuesta a ${method} ${path}.`, { cause: error });
  }
}

