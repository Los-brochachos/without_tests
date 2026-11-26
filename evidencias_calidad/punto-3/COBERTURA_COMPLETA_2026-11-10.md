# Cobertura y ejecución actualizadas — 10/11/2026

Este resumen se basa en **dos ejecuciones nuevas y reales**, una por componente. No es una única corrida E2E y no sustituye ni modifica los logs históricos.

| Componente | Ejecutadas | Aprobadas | Fallidas | Líneas | Ramas |
|---|---:|---:|---:|---:|---:|
| Backend: suite completa de Maven | 203 | 203 | 0 | **50,41 %** (1345/2668) | **50,00 %** (261/522) |
| Frontend: suite completa de Angular/Vitest | 32 | 26 | 6 | **17,70 %** (187/1056) | **18,25 %** (144/789) |

Frontend: aprobación 81,25 %, fallo 18,75 %. Backend: aprobación 100 %, fallo 0 %. No se ejecutó nuevamente Playwright.

## Figura 2A — Reporte frontend real

- [Abrir HTML original conservado de Vitest](vitest-frontend-2026-11-10/index.html).
- [Contadores originales JSON](vitest-frontend-2026-11-10/coverage-summary.json).
- [Log original de ejecución](frontend-vitest-coverage-2026-11-10.log).
- Ruta exacta del HTML: `C:\Users\Smartgo\Desktop\T2_GRUPO_06\evidencia-calidad\punto-3\vitest-frontend-2026-11-10\index.html`.
- Fecha: 10/11/2026, inicio de pruebas 03:53:37 Lima. El log registra fecha UTC en compilación y hora local al iniciar pruebas.
- Vitest 5.0.3 y coverage-v8 5.0.3. Reporte de 64 archivos TypeScript bajo `src/app`, excluyendo `.spec.ts`. No mide accesibilidad, HTML/CSS ni cobertura de E2E. Funciones: 16,23 %; sentencias: 16,65 %.
- **Estado:** listo para abrir con doble clic en Chrome/Edge y capturar los porcentajes globales. La ejecución falla por seis pruebas, pero el reporte es real y se conserva mediante `reportOnFailure: true`.

**Pie sugerido:** Figura 2A. Cobertura del código TypeScript del frontend de WITHOUT mediante Vitest Coverage V8: 17,70 % de líneas y 18,25 % de ramas. Ejecución del 10 de noviembre de 2026 con 26 pruebas aprobadas y seis fallidas. Fuente: reporte original de Vitest.

### Integración frontend

Se agregó `@vitest/coverage-v8` como dependencia de desarrollo, se actualizó el lockfile y se configuraron reporteros HTML, LCOV, JSON de resumen y resumen de consola. `vitest-base.config.mts` permite producir cobertura aun cuando existan fallos. El comando reproducible desde `without_frontend` es:

```powershell
npm.cmd run test:coverage
```

Angular genera los reportes en `without_frontend/coverage/without-frontend/`. Las dependencias pares se resolvieron con npm tras un primer intento en que faltaba Vite. No se modificó código funcional del frontend ni las seis pruebas fallidas. Los fallos siguen siendo dos expectativas divergentes de dashboard y cuatro errores por mock incompleto de Auth en sidebar.

El instalador npm informó siete vulnerabilidades en el árbol de dependencias (una baja, una moderada y cinco altas). No se ejecutó `npm audit fix` ni se atribuye aquí su origen; su evaluación queda separada de la cobertura.

## Figura 2B — Reporte backend completo real

- [Abrir HTML original conservado de JaCoCo](jacoco-backend-suite-completa-2026-11-10/index.html).
- [Contadores originales XML](jacoco-backend-suite-completa-2026-11-10/jacoco.xml).
- [Log original completo](backend-suite-completa-2026-11-10.log).
- Ruta exacta: `C:\Users\Smartgo\Desktop\T2_GRUPO_06\evidencia-calidad\punto-3\jacoco-backend-suite-completa-2026-11-10\index.html`.
- Fecha de fin: **10/11/2026 03:52:10 -05:00**, explícita en el log.
- **Estado:** listo para capturar. La fila Total de JaCoCo incluye varios porcentajes: el primero es de instrucciones. Para líneas, usar los contadores LINE del XML y su detalle de clases; no presentar el porcentaje de instrucciones como líneas.
- Denominador: 2668 líneas ejecutables y 522 ramas en 126 clases de producción analizadas. No equivale al conteo físico usado para densidad ni incluye los archivos de pruebas.

**Pie sugerido:** Figura 2B. Cobertura de la suite completa backend de WITHOUT mediante JaCoCo 0.8.14: 50,41 % de líneas y 50,00 % de ramas. Las 203 pruebas ejecutadas aprobaron el 10 de noviembre de 2026. Fuente: reporte original de JaCoCo.

### Ejecución backend

Se verificó previamente la conexión a `localhost:3306/withoutdb_test`. Los dos contextos `@SpringBootTest` activan `test` y el inicializador que impide usar otra base. El resto utiliza unidades o contextos limitados con mocks. Hibernate creó y eliminó las tablas con `create-drop`; una consulta de lectura posterior confirmó cero tablas en `withoutdb_test`.

Comando ejecutado desde `without_backend`, sin selector `-Dtest`:

```powershell
.\mvnw.cmd -o "-Djacoco.destFile=target/jacoco-suite-completa-20261110.exec" "-Djacoco.dataFile=target/jacoco-suite-completa-20261110.exec" test jacoco:report
```

El archivo `.exec` era nuevo para esta corrida y quedó copiado junto al HTML conservado. JaCoCo no mezcló los datos de las selecciones anteriores. `BUILD SUCCESS`, sin errores ni omitidas.

Los 203 casos incluyen pruebas parametrizadas, mocks, seguridad MVC, arranque e integración con MySQL; no deben describirse todos como unitarios. La prueba del estado del detalle, corregida previamente, ahora aprueba.

## Uso en el informe académico

La fila anterior “backend: suite completa pendiente” ya puede sustituirse por **50,41 % de líneas / 50,00 % de ramas**, con fecha 10/11/2026 y este reporte. La cobertura frontend ya está disponible aunque seis pruebas continúan fallando. Mantener las ejecuciones históricas y las selecciones de 20/68 pruebas separadas: no sumarlas a estos totales, porque se repetirían casos.

Las figuras 2A/2B antiguas que documentaban ausencia de reportes quedan como estado anterior. Para la entrega actual, capturar los reportes originales enlazados en este documento. Falta revisar/corregir los seis fallos frontend y ampliar pruebas de comportamiento en áreas con poca cobertura; ninguna de esas tareas se marca como completada.
