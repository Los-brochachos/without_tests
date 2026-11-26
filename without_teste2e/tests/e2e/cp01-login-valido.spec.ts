import { test, expect, correo, ingresar, evidencia } from './soporte-actividad08';

test('CP01 - Login válido y acceso al dashboard', async ({ page }, info) => {
  await test.step('Ingresar con la cuenta ADMIN existente', () => ingresar(page));
  await test.step('Validar dashboard y menú administrativo', async () => {
    await expect(page.getByRole('navigation', { name: 'Navegación principal' }).getByRole('link', { name: 'Usuarios', exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Actualizar datos', exact: true })).toBeEnabled();
    await evidencia(page, info, 'CP01-dashboard');
  });
});

