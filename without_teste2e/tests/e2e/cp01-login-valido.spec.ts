import { test, expect, correo, ingresar, evidencia } from './soporte-actividad08';

test('CP01 - Login válido y acceso al dashboard', async ({ page }, info) => {
  await test.step('Ingresar con la cuenta ADMIN existente', () => ingresar(page));
  await test.step('Validar dashboard y menú administrativo', async () => {
    // 'Usuarios' ahora es un boton que despliega un submenu (antes era un link directo).
    await expect(page.getByRole('navigation', { name: 'Navegación principal' }).getByRole('button', { name: 'Usuarios', exact: true })).toBeVisible();
    // Al entrar, el panel carga el resumen y el boton dice "Actualizando..."
    // con un spinner; recien despues cambia a "Actualizar datos". Se espera
    // primero a que ese estado de carga termine (hasta 20s), para no chocar
    // con el texto intermedio del boton.
    await expect(page.getByRole('button', { name: 'Actualizando...' })).toBeHidden({ timeout: 20000 });
    await expect(page.getByRole('button', { name: 'Actualizar datos', exact: true })).toBeEnabled();
    await evidencia(page, info, 'CP01-dashboard');
  });
});

