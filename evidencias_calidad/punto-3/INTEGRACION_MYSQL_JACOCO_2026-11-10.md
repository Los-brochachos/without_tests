# Ejecución real — MySQL de pruebas y JaCoCo

**Fecha:** 10/11/2026, fin 03:39:56 -05:00 (Lima). Es una medición nueva; no reemplaza los resultados históricos de 141 pruebas ni la selección anterior de 97.

## Configuración autorizada

Se reutilizaron las credenciales locales existentes sin mostrarlas ni duplicarlas. El perfil `test` cambia el destino a `jdbc:mysql://localhost:3306/withoutdb_test`. El inicializador rechaza otro host, puerto, nombre de base, parámetros JDBC y los perfiles dev/prod antes de crear el datasource. La conexión de producción y el código funcional no se modificaron.

La verificación JDBC de lectura confirmó el destino `withoutdb_test` y cero tablas antes de ejecutar. Hibernate creó el esquema con `create-drop`; la integración con autenticación y repositorios reales aprobó. Al cerrar el contexto se eliminaron las tablas y una consulta posterior confirmó cero tablas. Los datos ficticios de AuthPersistenceTest se revierten. No se ejecutó el seeder de desarrollo ni se solicitó acceso a los datos de la base habitual.

Las tablas son temporales: no deben esperarse tablas persistentes al abrir MySQL después de la ejecución. No se hizo una comparación de datos antes/después de la base habitual.

## Resultados

| Suite seleccionada | Tipo | Ejecutadas | Fallos | Errores |
|---|---|---:|---:|---:|
| AuthPersistenceTest | Integración Spring/JPA/MySQL | 1 | 0 | 0 |
| WithoutBackendApplicationTests | Arranque del contexto con perfil test | 1 | 0 | 0 |
| TestDatabaseInitializerTest | Validación de configuración sin conexiones | 18 | 0 | 0 |
| **Total de esta corrida** | **Selección limitada** | **20** | **0** | **0** |

**BUILD SUCCESS.** Aprobación 100 %; fallo 0 %; sin omitidas. No se ejecutaron los demás casos ni se corrigió el defecto conocido de alta de detalle con estado nulo.

## Cobertura real de esta selección

| Métrica | Cubiertas | No cubiertas | Total instrumentado | Cobertura |
|---|---:|---:|---:|---:|
| Líneas | 438 | 2229 | 2667 | **16,42 %** |
| Ramas | 21 | 501 | 522 | **4,02 %** |

Fuente: contadores LINE y BRANCH del [XML original conservado](jacoco-backend-2026-11-10/jacoco.xml). JaCoCo 0.8.14 analizó 126 clases de producción. La cobertura es baja porque solo se ejecutó esta selección; no se presenta como cobertura de todas las pruebas existentes. Las 18 pruebas del inicializador evalúan código bajo src/test y no incrementan el denominador de producción. El denominador de líneas ejecutables JaCoCo es distinto de las 21 280 líneas físicas utilizadas para densidad.

## Originales y captura de Figura 2B

- [Reporte HTML real y conservado](jacoco-backend-2026-11-10/index.html): abrir con doble clic en Explorador/Chrome/Edge. No necesita servidor. Capturar la fila Total y las columnas de cobertura de líneas y ramas. No confundir el primer porcentaje (instrucciones) con cobertura de líneas: consultar también el XML y la tabla anterior.
- Ruta exacta: `C:\Users\Smartgo\Desktop\T2_GRUPO_06\evidencia-calidad\punto-3\jacoco-backend-2026-11-10\index.html`.
- [Log Maven original](integracion-mysql-jacoco-2026-11-10.log): cierre de resultados, carga del archivo .exec, análisis y fecha. Evitar publicar el log completo sin revisar información de infraestructura.
- Datos de ejecución: `without_backend/target/jacoco-mysql-20261110.exec` (copiados también junto al reporte conservado).
- Reporte de trabajo original: `without_backend/target/site/jacoco/index.html`; puede sobrescribirse en otras ejecuciones.

**Pie sugerido:** Figura 2B. Cobertura del backend de WITHOUT obtenida con JaCoCo 0.8.14 mediante una selección de 20 pruebas de integración, contexto y validación de configuración: 16,42 % de líneas y 4,02 % de ramas de producción. Medición del 10 de noviembre de 2026, 03:39:56 (UTC−5). Fuente: reporte JaCoCo original.

## Comando ejecutado

Desde without_backend:

```powershell
.\mvnw.cmd -U "-Dtest=TestDatabaseInitializerTest,AuthPersistenceTest,WithoutBackendApplicationTests" "-Djacoco.destFile=target/jacoco-mysql-20261110.exec" "-Djacoco.dataFile=target/jacoco-mysql-20261110.exec" test jacoco:report
```

Maven resolvió las dependencias faltantes de JaCoCo con autorización del usuario. La configuración del plugin no se cambió. El archivo de ejecución era nuevo para esta corrida, sin mezcla con las mediciones históricas.

## Estado actualizado

Cobertura backend: **reporte real generado para selección limitada**. Las páginas previas que indicaban ausencia de JaCoCo describen el estado anterior a esta corrida; este documento y el reporte fechado son la actualización. Cobertura frontend, suite completa y defecto conocido de detalles permanecen pendientes.
