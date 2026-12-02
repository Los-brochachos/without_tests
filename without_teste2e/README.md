# Pruebas E2E de WITHOUT

Suite de 11 casos funcionales contra Angular y Spring Boot reales. No utiliza respuestas simuladas.

## GitHub Actions

Cada ejecución arranca Angular y Spring Boot en el runner, crea un MySQL temporal
y carga las cuentas y datos ficticios del perfil `dev`. El runner descarta el
servicio MySQL al terminar, incluso si un caso falla. El workflow toma el frontend
y el backend de `main`; si esos repositorios son privados, configura
`E2E_REPOS_TOKEN` con acceso de lectura a ambos.

## Requisitos locales

- Frontend de desarrollo en `http://localhost:4200`.
- Backend en `http://localhost:8080`, perfil `dev`, con una base MySQL vacía y exclusiva para E2E. El seeder carga los datos al arrancar.
- Dependencias y navegadores instalados con `npm ci` y `npx playwright install`.

Por ejemplo, en PowerShell, desde `without_backend`:

```powershell
$env:SPRING_PROFILES_ACTIVE = 'dev'
$env:SPRING_DATASOURCE_URL = 'jdbc:mysql://127.0.0.1:3306/without_e2e_local?createDatabaseIfNotExist=true'
.\mvnw.cmd "-Dmaven.test.skip=true" spring-boot:run
```

Desde `without_frontend`, ejecuta `npm start` tras instalar las dependencias.
Crea el archivo `.env` en `without_teste2e` con las cuentas del seeder:

```dotenv
E2E_CORREO=admin@without.example
E2E_CLAVE=without1234*
```

Si ya tienes un `.env`, quita los valores de Render y usa las cuentas ficticias.
La suite rechaza URL remotas. Los pedidos y atenciones de una ejecución local
persisten en su base E2E. Para repetir con datos iniciales, arranca con otro
esquema vacío o recrea exclusivamente `without_e2e_local` con el backend detenido.

## Ejecución desde esta carpeta

```powershell
npx.cmd playwright test
```

Ejecuta 11 casos en Chromium, Firefox y WebKit: 33 ejecuciones. Para Chromium solamente:

```powershell
npx.cmd playwright test --project=chromium
```

Para el flujo de registro de pedido:

```powershell
npx.cmd playwright test cp06-registrar-pedido.spec.ts --project=chromium --headed
```

La configuración detiene la suite al primer fallo. Si hay un error de conexión, revisar los servidores antes de repetirla.

## Resultados

- `resultados-without/reporte-html/index.html`: reporte visual.
- `resultados-without/resultados.json`: resultados y duración verificables.
- `resultados-without/evidencias/`: capturas adjuntas, videos y trazas por caso y navegador.
- `resultados-without/consola-final.txt`: consola de la ejecución completa realizada durante la adaptación.
- `resultados-without/consola-ajuste-*.txt`: intentos de ajuste, no confundir con el reporte final.

```powershell
npx.cmd playwright show-report resultados-without/reporte-html
```

Una nueva ejecución reemplaza el reporte HTML, JSON y las evidencias de la ejecución anterior. La consola final guardada durante la adaptación no se actualiza automáticamente con ese comando.

Las carpetas copiadas `playwright-report`, `test-results` y `resultados-actividad08` contienen resultados históricos y no son evidencia de WITHOUT. No se utilizan en la configuración actual. El archivo `tests/e2e/actividad08.config.ts` redirige a la configuración principal para evitar configuraciones divergentes.

## Casos

| Caso | Comprobación |
|---|---|
| CP01 | Login válido de ADMIN y acceso al dashboard |
| CP02 | Rechazo de contraseña incorrecta |
| CP03 | Campos obligatorios del login |
| CP04 | Consulta de Mi perfil mediante `/usuarios/me` |
| CP05 | Navegación y búsqueda de usuarios |
| CP06 | Registro de pedido y persistencia al reabrirlo desde Mis pedidos |
| CP07 | Campos obligatorios y cantidad cero en pedidos |
| CP08 | Programación y rechazo de una segunda atención activa |
| CP09 | Inicio/finalización por conductor y fechas reales persistidas |
| CP10 | Edición de atención programada y persistencia |
| CP11 | Cancelación con motivo obligatorio y persistencia |

Las credenciales locales y los resultados están excluidos de Git. No publicar `.env` ni trazas sin revisar: las trazas pueden incluir solicitudes de autenticación.
