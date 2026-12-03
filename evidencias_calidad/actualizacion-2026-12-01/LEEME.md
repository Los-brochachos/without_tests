# Evidencias actuales — 1 de diciembre de 2026

Este resumen es una elaboración basada en las ejecuciones reales de esta carpeta. Las evidencias históricas se conservaron. No se modificó código de producción ni se instalaron dependencias.

## Capturas reales

Se capturaron con Chromium las rutas públicas del frontend local en http://localhost:4201, con ventana de 1440 × 1000 y sesión sin autenticar. Cada ruta tiene una imagen `*-principal.png` y otra `*-completa.png`: inicio, nosotros, contacto, productos, login y register. Para la figura de interfaz principal usar **inicio-principal.png**. Abrir las imágenes con doble clic desde el Explorador de Windows.

Los archivos `axe-*.json` son resultados nuevos de AXE Core sobre esas seis páginas; `resumen-axe-actual.json` es un resumen derivado. Las capturas visuales por sí solas no prueban resultados AXE. Los hallazgos actuales no deben reemplazar automáticamente el inventario histórico D01–D07 sin reconciliación. No se evaluaron áreas autenticadas, navegación manual por teclado ni lectores de pantalla.

## Pruebas y cobertura actuales

| Componente | Ejecutadas | Aprobadas | Fallidas/errores | Aprobación | Evidencia |
|---|---:|---:|---:|---:|---|
| Frontend Angular/Vitest | 93 | 93 | 0 | 100 % | frontend-pruebas.log |
| Backend Maven/JUnit | 262 | 262 | 0 | 100 % | backend-pruebas.log |
| E2E funcional Playwright | No ejecutadas en esta actualización | — | — | — | Pendiente de un destino local seguro |

Las pruebas frontend y backend fueron ejecuciones separadas del mismo día. No son una única corrida E2E.

| Cobertura | Frontend V8/Vitest | Backend JaCoCo |
|---|---:|---:|
| Statements | 40,26 % | No aplica |
| Instrucciones | No aplica | 62,96 % |
| Líneas | 42,42 % | 52,84 % |
| Ramas | 39,10 % | 48,24 % |
| Funciones / métodos | 36,78 % (funciones) | 44,93 % (métodos) |

Abrir con doble clic `cobertura-frontend/index.html` y `cobertura-backend/index.html` en un navegador. Son copias de los reportes generados en esta actualización. JaCoCo muestra instrucciones en su primera columna porcentual; no confundirla con líneas.

El backend se verificó primero contra localhost:3306/withoutdb_test (cero tablas antes de ejecutar). Las pruebas usaron el perfil test y create-drop; no se usó la base normal. Comando: `mvnw.cmd -o -Djacoco.destFile=target/jacoco-actualizacion-20261201.exec -Djacoco.dataFile=target/jacoco-actualizacion-20261201.exec test jacoco:report`. Frontend: `npm.cmd run test:coverage`.

Referencias HEAD observadas: frontend `5b28fd3a11273c091ac499dde9ae7182fadd6162`; backend `0f4fe032ce3182647436276884fb9c9447e2d267`. La ejecución corresponde al árbol local disponible, no certifica una ejecución de CI de esos commits.

## Pendientes

- Ejecutar los E2E funcionales contra un entorno local aislado. No se ejecutaron contra Render/TiDB.
- Revisar manualmente los hallazgos nuevos de AXE y actualizar el inventario de defectos con evidencias.
- Lighthouse y WAVE no se ejecutaron en esta actualización.
- No atribuir las métricas históricas de densidad a este código sin volver a medir el alcance.
