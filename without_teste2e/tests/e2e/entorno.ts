import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseEnv } from 'node:util';

const file = resolve(__dirname, '../../.env');
if (existsSync(file)) {
  const values = parseEnv(readFileSync(file, 'utf8'));
  // La configuración local prevalece sobre valores antiguos de CMD/PowerShell.
  for (const key of ['E2E_BASE_URL', 'E2E_CORREO', 'E2E_CLAVE', 'E2E_CLIENTE_CORREO', 'E2E_CLIENTE_CLAVE', 'E2E_PROGRAMADOR_CORREO', 'E2E_PROGRAMADOR_CLAVE', 'E2E_CONDUCTOR_CORREO', 'E2E_CONDUCTOR_CLAVE', 'E2E_API_URL']) {
    if (values[key] !== undefined) process.env[key] = values[key];
  }
}
