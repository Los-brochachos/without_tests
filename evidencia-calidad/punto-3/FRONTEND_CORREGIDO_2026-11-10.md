# Verificación de correcciones frontend — 10/11/2026

## Resultado nuevo

**32 pruebas aprobadas de 32, 0 fallidas; 8 archivos aprobados.** Inicio: 10/11/2026 03:57:18 Lima; duración de pruebas: 6,47 segundos. Aprobación 100 %, fallo 0 %.

Esta corrida sucede después de corregir los seis fallos de las pruebas. No reemplaza ni borra los resultados históricos de 26/32. No se ejecutaron backend ni Playwright en esta verificación y no se accedió a MySQL.

## Cambios

- `dashboard.spec.ts`: expectativas independientes actualizadas al contrato actual de recursos: conductor consulta `atenciones/asignadas`; ADMIN también consulta trabajadores. Se mantienen comprobaciones del encabezado Bearer, cantidad de enlaces y separación de pantallas por módulo.
- `sidebar.spec.ts`: mock de Auth con `getAccessToken`, proveedores HTTP de pruebas y verificación de solicitudes pendientes. Cada montaje comprueba la URL de perfil según rol, el encabezado Bearer y la presentación de la respuesta.
- Se actualizaron las expectativas de navegación: grupos desplegables, enlace Crear pedido, 11 secciones de ADMIN y destino del perfil. Se agregó comprobación de apertura del grupo de atenciones y su estado ARIA.

No se eliminaron ni deshabilitaron pruebas. No se cambió código funcional para adaptarlo a expectativas antiguas; las rutas y módulos existentes respaldan las expectativas actualizadas.

## Cobertura real posterior

| Métrica | Cubiertas / medibles | Porcentaje |
|---|---:|---:|
| Líneas | 202 / 1056 | **19,12 %** |
| Ramas | 186 / 789 | **23,57 %** |
| Funciones | 95 / 499 | 19,03 % |
| Sentencias | 278 / 1549 | 17,94 % |

El aumento se debe a que las pruebas alcanzan comprobaciones y comportamientos antes interrumpidos por fallos. Aprobar todas las pruebas no significa que todo el código esté cubierto. El reporte conserva el mismo alcance de TypeScript bajo `src/app` y las mismas exclusiones de archivos de prueba.

## Evidencias originales

- [Log de esta ejecución](frontend-corregido-2026-11-10.log).
- [Reporte HTML de cobertura conservado](vitest-frontend-corregido-2026-11-10/index.html).
- [Contadores JSON](vitest-frontend-corregido-2026-11-10/coverage-summary.json).

Abrir el HTML con doble clic en Chrome/Edge. Para la tasa de aprobación, capturar el cierre del log que muestra `Tests 32 passed (32)`.

**Pie de figura sugerido:** Resultados de la suite frontend de WITHOUT después de corregir su configuración de pruebas y expectativas de navegación: 32 pruebas aprobadas, cobertura de líneas del 19,12 % y de ramas del 23,57 %. Fuente: ejecución real de Angular/Vitest del 10 de noviembre de 2026, 03:57:18 (UTC−5).

Comando ejecutado desde `without_frontend`: `npm.cmd run test:coverage`.
