import { Page } from '@playwright/test';

export async function enlaceAtenciones(page: Page, nombre: string) {
  const menu = page.getByRole('navigation', { name: 'Navegación principal' });
  const grupo = menu.getByRole('button', { name: 'Atenciones', exact: true });
  if (await grupo.getAttribute('aria-expanded') !== 'true') {
    await grupo.click();
  }
  return menu.getByRole('link', { name: nombre, exact: true });
}
