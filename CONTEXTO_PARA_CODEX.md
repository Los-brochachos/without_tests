# Continuidad del proyecto WITHOUT para otro Codex

**Actualizado:** 26 de noviembre de 2026, zona America/Lima.

**Empezar por la sección 14.** Contiene el estado más reciente del informe, los acuerdos con el profesor y las diferencias encontradas en la segunda PC. Las secciones 12 y 13 conservan el contexto histórico de la primera PC. Esta actualización no representa nuevas ejecuciones de pruebas.

Este documento resume una conversación extensa y verificaciones locales. No es un resultado de nuevas pruebas, no contiene credenciales y no sustituye los reportes originales. Sirve para continuar el trabajo en otro equipo o conversación. Las autorizaciones técnicas y el estado de la base del equipo anterior no deben suponerse vigentes en otro equipo.

## 1. Objetivo actual

Preparar el proyecto integrador final de aseguramiento y calidad de software de WITHOUT. Antes se trabajó T3/PC13, con código, pruebas, cobertura, AXE, defectos e informe. El trabajo final exige actividades adicionales; no basta con cambiar la portada de PC13.

El usuario está trabajando en VS Code con la extensión Codex. Prefiere explicaciones claras en español, pasos concretos, texto listo para Word y comandos PowerShell para abrir evidencias. No conoce todos los términos de QA. Distinguir siempre implementación, diseño, ejecución real, resultado histórico y actividad pendiente.

## 2. Estructura actual y cambio de carpetas

La carpeta raíz del equipo original es `C:\Users\Smartgo\Desktop\T2_GRUPO_06`. En otro equipo usar la raíz real, no imponer esta ruta.

```text
T2_GRUPO_06/
├── without_backend/
├── without_frontend/
└── without_tests/
    ├── .git/
    ├── CONTEXTO_PARA_CODEX.md
    ├── without_teste2e/
    │   ├── package.json
    │   ├── tsconfig.json
    │   ├── playwright.config.ts
    │   ├── tests/e2e/
    │   └── resultados-without/
    └── evidencias_calidad/
        ├── axe-*.json
        ├── resumen-axe.json
        ├── inicio.png y otras capturas
        └── punto-3/
```

Backend, frontend y el contenedor de pruebas tienen repositorios Git independientes; comprobar límites y estado antes de operar con Git.

Antes, `without_teste2e` era la carpeta contenedora y dentro estaban otra `without_teste2e` y `evidencia-calidad`. El usuario pidió expresamente la estructura actual. El contenedor se renombró a `without_tests` y las evidencias a **`evidencias_calidad`** (guion bajo, plural). No volver a anidar otra carpeta del mismo nombre.

Después del cambio se corrigieron dos rutas:

- El import inicial de `without_teste2e/playwright.config.ts` es `./tests/e2e/entorno`.
- `tsconfig.json` incluye `playwright*.config.ts` y `tests/**/*.ts`, sin prefijo repetido.

El 26/11/2026 se verificó TypeScript sin errores y Playwright identificó 33 ejecuciones en 11 archivos. **Solo se listaron: no se ejecutaron casos ni se tocó MySQL en esa verificación.**

### Rutas antiguas: atención

Numerosos Markdown, enlaces HTML y scripts históricos siguen usando `evidencia-calidad`, el nombre anterior del contenedor o rutas absolutas del equipo original. No considerar una evidencia perdida solo por un enlace roto: buscar su ubicación actual.

`metricas.cjs`, `punto-3/generar-resumenes.cjs` y `punto-3/VerificarBaseTest.java` contienen supuestos de ubicación anteriores. Revisarlos antes de ejecutarlos. No regenerar resúmenes históricos indiscriminadamente: algunos conservan valores fijos y pueden sobrescribir estados actuales con textos viejos.

## 3. Producto implementado

- Frontend: Angular 22.2, TypeScript 6, PrimeNG 22, Tailwind CSS 4, RxJS.
- Backend: Java 25, Spring Boot 4.1.1, MVC, Security, JWT, JPA/Hibernate, MySQL, Bean Validation y Lombok. Confirmar versiones desde los manifiestos antes de instalar.
- Hay Swagger/OpenAPI, paginación de pedidos y cierre de sesión por inactividad.
- Roles: CLIENTE, PROGRAMADOR, CONDUCTOR, TECNICO, ANALISTA, ADMIN y SUPERADMIN. Este último utiliza una jerarquía de roles.
- Flujos: autenticación, perfil, pedidos/detalles/seguimiento, programación, modificación y cancelación de atenciones, inicio/finalización por conductor, administración, alertas, fallas y mantenimiento.
- Hay español/quechua y preferencias visuales. `IdiomaService` actualiza `document.documentElement.lang`; los diccionarios quechuas requieren validación lingüística, no certificarlos solo por existir.
- `src/index.html` conserva una declaración inicial `lang="en"`. Evaluar carga inicial y estado posterior, sin ignorar el cambio dinámico.

En la revisión del 25–26/11 se encontraron como HEAD:

| Componente | Commit | Fecha del commit |
|---|---|---|
| Backend | b26e3a5 | 15/11/2026 |
| Frontend | 62f7164 | 15/11/2026 |

El borrador del usuario menciona 892f890 y 5c4a6bd: existen, pero son referencias anteriores. Si cambia HEAD, actualizar este dato y asociar cada ejecución con su versión real. No atribuir resultados del 10/11 al código del 15/11.

## 4. Seguridad, base de datos y autorizaciones

- No publicar ni imprimir contraseñas, tokens, `.env`, cookies o trazas de autenticación. No trasladar credenciales a este documento.
- El usuario autorizó anteriormente corregir el estado inicial de detalles, reparar las seis pruebas frontend, integrar herramientas de cobertura y ejecutar sobre la base de pruebas. No interpretar eso como permiso para modificar datos de producción o desplegar.
- Para una solicitud de análisis, no modificar archivos ni ejecutar pruebas que escriban datos.
- Las credenciales locales están en la configuración habitual y no se reproducen aquí.
- Perfil `test`: `without_backend/src/test/resources/application-test.properties` apunta a `jdbc:mysql://localhost:3306/withoutdb_test`.
- Por decisión explícita del usuario, las pruebas heredan las credenciales locales; **no necesitan TEST_DB_USER/TEST_DB_PASSWORD en la configuración actual**. La cuenta no está necesariamente limitada por permisos a la base de pruebas. No afirmar aislamiento por usuario.
- Hibernate usa **create-drop**: crea tablas al abrir el contexto y las elimina al cerrarlo. No prometer tablas persistentes tras ejecutar.
- `TestDatabaseInitializer` exige el perfil test, rechaza dev/prod y restringe host/puerto/base a localhost:3306/withoutdb_test, sin parámetros JDBC. Revisarlo y verificar la conexión efectiva ANTES de ejecutar en otro equipo.
- Los inicializadores de datos de desarrollo están bajo `dev`. No activar ese perfil para integración aislada. El seeder no es una copia de seguridad.
- Actualmente también existe `ConsultasJpaTest`, con integración MySQL real. No asumir que solo dos clases del backend conectan a MySQL.
- Playwright crea y modifica pedidos/atenciones y puede crear recursos de preparación. Su configuración no arranca servidores automáticamente. El README E2E histórico usa dev y datos del seeder: no confundirlo con el entorno aislado de las pruebas Maven.
- No ejecutar dos contextos/procesos create-drop concurrentes sobre la misma base.

## 5. Pruebas y cobertura: evidencia histórica real

Las rutas de esta tabla son relativas a **without_tests/**.

| Evidencia | Resultado | Fecha Lima | Ubicación actual |
|---|---|---|---|
| Backend completo anterior | 203 ejecutadas, 203 aprobadas, 0 fallos | 10/11/2026, fin 03:52:10 | evidencias_calidad/punto-3/backend-suite-completa-2026-11-10.log |
| Frontend después de correcciones | 32 ejecutadas, 32 aprobadas, 0 fallos | 10/11/2026, inicio 03:57:18 | evidencias_calidad/punto-3/frontend-corregido-2026-11-10.log |
| Playwright | 11 casos × 3 navegadores = 33 aprobadas | 28/10/2026, inicio 02:19:25 | without_teste2e/resultados-without/resultados.json y consola-final.txt |

### Cobertura del backend conservada (JaCoCo 0.8.14, 10/11)

Directorio: `evidencias_calidad/punto-3/jacoco-backend-suite-completa-2026-11-10/`.

| Métrica | Cubiertas / medibles | Porcentaje |
|---|---|---|
| Instrucciones | 7677 / 12258 | 62,63 % |
| Líneas | 1345 / 2668 | 50,41 % |
| Ramas | 261 / 522 | 50,00 % |
| Métodos | 231 / 545 | 42,39 % |

Originales: `index.html`, `jacoco.xml` y archivo `.exec`. El primer porcentaje del HTML es de instrucciones, no líneas.

### Cobertura frontend conservada (Vitest 5.0.3 + V8, después de reparar pruebas)

Directorio: `evidencias_calidad/punto-3/vitest-frontend-corregido-2026-11-10/`.

| Métrica | Cubiertas / medibles | Porcentaje |
|---|---|---|
| Statements | 278 / 1549 | 17,94 % |
| Branches | 186 / 789 | 23,57 % |
| Functions | 95 / 499 | 19,03 % |
| Lines | 202 / 1056 | 19,12 % |

Originales: `index.html` y `coverage-summary.json`. Alcance de aquella medición: 64 archivos TypeScript bajo src/app, excluyendo spec. No es cobertura de HTML/CSS ni E2E.

También existen reportes de selecciones anteriores de 20, 44, 68 y 97 pruebas y frontend con seis fallos. **No sumarlos:** contienen casos repetidos y estados de versiones anteriores. No borrar historia ni tratar esas cifras como últimas.

### Evidencia local más reciente observada, pendiente de consolidar

El 25/11 se inspeccionaron 30 XML en `without_backend/target/surefire-reports`, que sumaban **262 pruebas, 0 fallos, 0 errores y 0 omitidas**, con reportes del 15/11. Esto fue una lectura de artefactos, NO una ejecución nueva. Verificar consistencia de timestamps, selección, versión y log antes de presentarlo como una corrida única reproducible.

El JaCoCo de target todavía tenía fecha 10/11; no atribuir esos porcentajes a las 262 pruebas. Se encontraron 30 clases de prueba backend y 17 `.spec.ts` frontend. Número de archivos no es número de casos ni cobertura.

## 6. Correcciones ya hechas y defectos

- Cuatro fallos sidebar provenían de mock incompleto de Auth: se agregó getAccessToken y control HTTP simulado.
- Dos fallos dashboard provenían de expectativas antiguas: conductor consulta atenciones/asignadas y ADMIN incluye trabajadores. El menú actual debe reevaluarse porque hubo cambios posteriores.
- No se eliminaron pruebas para obtener 32/32; se comprobaron perfil, encabezado Bearer y navegación.
- Defecto de producto D08: `DetallePedidoService.agregarDetalleValidado` no asignaba estado al detalle nuevo. Se agregó `detalle.setEstado(Estado.ACTIVO)` antes de guardar.
- Su prueba original es **DetallePedidoServiceTest.agregarDetallePropioDebeGuardarEstadoActivoYPrecioVigente**, NO PedidoServiceTest.insertarPedidoCreaDetalleYSeguimiento. El borrador del usuario confunde ambas; corregir trazabilidad.
- Log de corrección: `evidencias_calidad/punto-3/correccion-estado-detalle.log` (68 aprobadas). El fallo inicial con repositorio simulado confirmó estado nulo, no una excepción SQL reproducida en la base habitual.

### Línea base de accesibilidad y densidad

AXE Core 4.11.0 se ejecutó mediante script el **09/11/2026, 20:27 Lima** sobre seis páginas públicas. No fue una sesión de la extensión axe DevTools.

| ID original | Ubicación | Evidencia histórica | Severidad propuesta |
|---|---|---|---|
| D01 | Inicio | 4 ocurrencias de contraste | Alta |
| D02 | Nosotros | 6 ocurrencias de contraste | Alta |
| D03 | Contacto | 4 ocurrencias de contraste | Alta |
| D04 | Productos | 6 ocurrencias de contraste | Alta |
| D05 | Registro | 2 ocurrencias de contraste | Alta |
| D06 | Registro | 1 ocurrencia landmark-complementary-is-top-level, selector aside | Baja |
| D07 | HTML inicial | lang=en para contenido español, confirmado por código | Media |

Son **23 ocurrencias AXE = 22 de contraste + 1 de estructura**, agrupadas en seis incidencias. D07 se añadió por revisión del código. Hay 31 ocurrencias incomplete pendientes de revisión humana; no son defectos automáticamente confirmados.

Reportes: `evidencias_calidad/axe-inicio.json`, `axe-nosotros.json`, `axe-contacto.json`, `axe-productos.json`, `axe-login.json`, `axe-register.json`, `resumen-axe.json`. Las capturas PNG corresponden a la interfaz, no a la extensión AXE. Un ejemplo medido: Sectores industriales en inicio, contraste 4,33:1 frente a 4,5:1.

D06 es una buena práctica semántica, no automáticamente una infracción WCAG. El JSON sí conserva regla y cantidad: el borrador dice erróneamente que falta esa información. La persistencia del problema en la versión actual requiere reevaluación.

D01–D07 no tienen cierre documentado. No afirmar vigencia de todos por haberlos observado históricamente. En D07 considerar que ahora IdiomaService cambia lang a es/qu. D08 fue corregido. Separar defectos del producto, defectos de scripts y riesgos no reproducidos.

Línea base física documentada en `evidencias_calidad/punto-3/trazabilidad.json`:

- Frontend: 104 archivos, 11 717 líneas (.ts/.html/.css bajo src, sin .spec.ts).
- Backend: 156 archivos, 9563 líneas (.java bajo src/main/java).
- Total: **21 280 líneas físicas = 21,280 KLOC**. Incluye comentarios y vacíos; archivo vacío cuenta cero. No incluye pruebas, dependencias, recursos ni generados.
- Densidad inicial: **7 / 21,280 = 0,329 defectos/KLOC**. Agrupación por plantilla, no siete causas raíz independientes.
- No añadir D08 retroactivamente ni presentar ese tamaño como actual. Falta densidad nueva si se quiere evaluar la versión final.
- Un script antiguo contó app.css vacío como una línea: metricas.json conserva 11 718 frontend. El inventario corregido es el de trazabilidad.json.
- Críticos confirmados en la evaluación anterior: **0**, sin demostrar ausencia. Riesgos pendientes: configuración, privilegios, concurrencia y divulgación de errores. No inferir vulnerabilidades explotadas a partir de riesgos.

## 7. Entrega final: requisitos del profesor

PDF grupal: `EF_grupoXX.pdf`, penalización de 2 puntos por nombre/formato incorrecto. El borrador más reciente dice **Grupo 9**, aunque la carpeta se llame GRUPO_06. Confirmar el grupo oficial; si es 9, nombre `EF_grupo09.pdf`. Esta consigna final NO exige paper adicional; PC13 anterior sí lo pedía.

Estructura: portada, resumen ejecutivo, 1 descripción, 2 validación de requisitos, 3 casos, 4 resultados, 5 defectos, 6 ISO/IEC 25010, 7 accesibilidad/ODS10, 8 automatización, 9 integración continua, 10 métricas, 11 mejoras e IA, 12 conclusiones, anexos con evidencias/scripts/capturas/repositorio. Incluir participación de todos.

Mínimos:

- 10 requisitos funcionales, relacionados con historias, casos y evidencias; añadir criterios de aceptación.
- 15 casos funcionales DISEÑADOS Y EJECUTADOS, con esperado/obtenido/Pass-Fail.
- 5 escenarios de aceptación ejecutados.
- 3 sesiones exploratorias reales documentadas (objetivo, responsable, fecha, duración real, recorrido, datos, hallazgos y evidencias).
- 5 incidencias: ID, descripción, evidencia, severidad, prioridad, estado, acción correctiva.
- ISO/IEC 25010: usabilidad, rendimiento, fiabilidad, seguridad, compatibilidad, mantenibilidad, accesibilidad. Declarar edición, adaptar sin afirmar certificación; documentar criterios y límites.
- Herramientas enumeradas: WAVE, Lighthouse y axe DevTools. No está claro si son alternativas; hasta aclaración, planificar las tres. AXE Core histórico no demuestra uso de la extensión.
- Al menos 3 pruebas automatizadas con código, evidencia y resultados. Ya existe Playwright; no añadir frameworks sin necesidad.
- Pipeline GitHub Actions O Jenkins: compilación, pruebas y resultados, con ejecución real y capturas. Un YAML sin corrida no cumple.
- Métricas: aprobación, fallo, cobertura de requisitos, densidad, distribución por severidad; gráficos y conclusiones. Cobertura de requisitos NO es cobertura de código.
- Corrección A15 para sección 11: **3 mejoras técnicas + 3 mejoras de proceso + 3 riesgos futuros + 3 aportes de IA**, cada uno justificado, y reflexión de aproximadamente **80–100 palabras** sobre uso reflexivo de IA.

## 8. Borrador del usuario y evaluación previa

El usuario redactó hasta apartado 7. Su documento tiene buena descripción y planificación, pero no está terminado como evaluación ejecutada:

- Diseña RF01–RF10 y HU01–HU07, CP01–CP15, PA01–PA05 y PE01–PE03.
- CP01–CP11 son casos anteriores con comprobaciones ampliadas; no extender el Pass histórico a comprobaciones nuevas sin ejecutarlas.
- CP12: conductor ocupado; CP13: cisterna ocupada; CP14: atención ajena; CP15: cancelar sin motivo.
- CP11 existente YA comprueba motivo vacío/espacios. CP15 puede separarse, pero explicar su ejecución y no duplicar conteos sin criterio.
- CP07 agrupa muchas variantes; registrar resultado individual de cada variante.
- PA01–PA05 y PE01–PE03 están diseñados/planificados, no acreditados como ejecutados. No inventar sesiones retrospectivas.
- Falta apartado 4 de resultados y apartados 8–12 en el texto recibido, además del resumen ejecutivo y anexos.
- Las evidencias de matriz dicen genéricamente “Unidad 3”; sustituir por identificadores/rutas/fechas y resultados precisos.
- Dice que los scripts Playwright están ausentes: **falso para esta carpeta**, sí se conservan.
- Confunde la prueba original de D08; ver sección 6.
- Dice que D06 no tiene regla/cantidad: sí existe el detalle en axe-register.json.
- Hay restos de conversación (“vamos ir con este punto”, “5:31 PM”) y salto de tabla 14 a 20; limpiar antes de exportar.
- Las tablas/fuentes con APA necesitan numeración coherente, títulos y notas; no son evidencias nuevas por estar redactadas.

## 9. Qué falta ejecutar o acreditar

1. Inventariar la versión final, dependencias y pruebas actuales.
2. Completar matriz RF-HU-CA-CP-evidencia, con estados reales.
3. Diseñar con detalle y ejecutar 15 casos funcionales, 5 aceptaciones y 3 exploratorias, en entorno preparado.
4. Renovar cobertura y resultados, sin mezclar fechas o alcances.
5. Aplicar WAVE/Lighthouse/axe DevTools y revisar teclado, foco, formularios, lectores de pantalla y temas/idiomas. No existe evidencia verificada previa de las tres extensiones/herramientas actuales.
6. Actualizar incidencias según evidencia y corregir solo dentro del alcance autorizado.
7. Configurar CI y conservar una corrida real. No se encontró configuración local de GitHub Actions/Jenkins en la revisión; no se verificó el estado remoto.
8. Medir rendimiento de manera reproducible: la duración de una suite no es rendimiento de la aplicación.
9. Preparar gráficos, mejoras A15, conclusiones y PDF con grupo confirmado.

## 10. Comandos de orientación

Desde la raíz, comprobación TypeScript de las pruebas sin ejecutar casos ni generar JS:

```powershell
node .\without_frontend\node_modules\typescript\bin\tsc --noEmit --project .\without_tests\without_teste2e\tsconfig.json
```

Desde `without_tests/without_teste2e`, solo listar casos sin reemplazar los reporteros de evidencia con nuevas salidas:

```powershell
.\node_modules\.bin\playwright.cmd test --list --reporter=list
```

Frontend, desde `without_frontend` (ejecuta pruebas y escribe cobertura):

```powershell
npm.cmd run test:coverage
```

Backend, SOLO tras verificar MySQL y aislamiento en el nuevo equipo (ejecuta pruebas y crea/elimina tablas test):

```powershell
.\mvnw.cmd test jacoco:report
```

Antes de una corrida nueva conservar originales y usar un archivo JaCoCo .exec nuevo o un procedimiento de limpieza seguro: no mezclar instrumentación anterior. En portátil nuevo pueden faltar Java, Node, MySQL, dependencias y navegadores de Playwright. Avisar antes de instalar o alterar configuraciones; no copiar node_modules como única estrategia de instalación reproducible.

Para abrir un reporte sin ejecutar pruebas:

```powershell
Start-Process '.\without_tests\evidencias_calidad\punto-3\vitest-frontend-corregido-2026-11-10\index.html'
Start-Process '.\without_tests\evidencias_calidad\punto-3\jacoco-backend-suite-completa-2026-11-10\index.html'
```

## 11. Primer mensaje recomendado para continuar

> Lee `without_tests/CONTEXTO_PARA_CODEX.md`. Verifica primero las rutas y el estado actual del repositorio. Ayúdame a completar la entrega EF, diferenciando evidencia histórica, código implementado y actividades pendientes. No publiques credenciales ni ejecutes pruebas que escriban en MySQL hasta verificar la base de pruebas en este equipo. No inventes resultados, capturas, requisitos aprobados ni sesiones exploratorias. Primero presenta el diagnóstico y las siguientes acciones que correspondan a mi solicitud.

Este archivo conserva contexto técnico, no la conversación completa. Copiarlo junto con código y reportes; el historial de Codex no se transporta con Git. Verificar archivos ignorados: los reportes y configuraciones locales pueden no estar en el repositorio remoto. Revisar datos sensibles antes de compartir la carpeta.

## 12. Actualización posterior: trabajo del informe EF, apartados 1–7

Después de crear este archivo, el usuario fue enviando su borrador por partes. Se revisaron los adjuntos y se entregaron versiones corregidas en el chat, listas para copiar a Word. **No se creó ni actualizó un documento Word/PDF ni se guardó aquí el texto completo de esos apartados.** Pedir el borrador consolidado del usuario si se necesita revisar exactamente lo que incorporó. Los adjuntos en la carpeta personal .codex del equipo original no se trasladan automáticamente.

### Dinámica acordada

- Mantener las 12 secciones principales exigidas por el profesor. Organizar subapartados sin inventar requisitos adicionales de la rúbrica.
- Diferenciar diseño, ejecución, evidencia histórica y pendiente. No redactar como completadas las actividades que solo están planificadas.
- El usuario decidió que el subapartado de commits del Punto 1 puede retirarse porque no es un requisito explícito. Mantener identificación de versión/fecha dentro del ambiente y las ejecuciones; no insistir en una tabla independiente obligatoria.
- No se realizaron pruebas, instalaciones, cambios de frontend/backend ni operaciones de base de datos durante estas revisiones documentales.

### Apartado 1 entregado

Descripción/problemática, objetivos, alcance, siete roles, arquitectura/tecnologías y relación potencial con ODS 10. Los objetivos incluyen los mínimos de la consigna. No afirmar beneficios sociales ya medidos. Español/quechua y temas visuales son implementaciones cuya calidad requiere evaluación.

### Apartado 2 entregado

Se mantuvieron RF01–RF10 y HU01–HU07, con prioridades, criterios observables y una matriz RF–HU–CA–CP–evidencia.

- RF09 exige programador, atención PROGRAMADA, recursos activos/disponibles, horario válido y conservación de identificadores.
- RF10 precisa atención PROGRAMADA y pedido EN_PREPARACION, motivo no vacío de hasta 250 caracteres y retorno a RECIBIDO.
- Se conservaron los CA ligados a historias, aunque su número no coincida con RF.
- Nuevos criterios de diseño: CA01.5 productos repetidos; CA01.6 cantidad 0.01 válida; CA02.5 recursos inactivos; CA02.6 conservación de datos tras rechazo; CA03.5 rechazo sin cambios; CA04.5 límites 250/251; CA04.6 edición inválida; CA04.7 cancelación en estado no permitido; CA04.8 cancelación rechazada sin cambios. No presentarlos como criterios históricos ya ejecutados.
- La matriz usa E-HIST para el JSON Playwright del 28/10, S-CP para scripts y P-BE para pruebas Java; no equiparar código existente con Pass.
- Diferenciar cobertura de diseño, cobertura de ejecución y cumplimiento completo. Un requisito con un caso ejecutado puede conservar criterios pendientes.

### Apartado 3 entregado

Diseño de 15 CP, 5 PA y 3 PE. Datos válidos/invalidos/límite, ambiente y registro de estados. Se explicaron las diferencias entre mocks, integración MySQL create-drop y pruebas funcionales con servidores y datos persistentes durante el recorrido. El perfil test de Maven NO configura automáticamente Playwright.

- CP07 incluye variantes de campos obligatorios, 0/0.009 inválidos, 0.01 válido, producto inactivo y repetido.
- CP08 incluye programación válida, horarios inválidos, recursos inactivos y segunda atención activa.
- CP10 incluye edición válida y rechazos por estado, horario, recursos y disponibilidad.
- CP11 incluye motivo válido y 250 caracteres.
- CP14 separa iniciar atención ajena PROGRAMADA y finalizar otra ajena EN_CURSO.
- CP15 se amplió y tituló **Cancelaciones rechazadas**: vacío, espacios, 251 caracteres y estado no PROGRAMADA. Ajustar las referencias antiguas que solo dicen «sin motivo» si se consolida el informe.
- Variantes CPxx-Vxx con resultado y evidencia propios. No inflar el total de casos principales contando variantes y navegadores como casos nuevos.
- PA01 registro; PA02 programación; PA03 entrega; PA04 cancelación; PA05 protección de atenciones.
- PE01 sesión (incluye expiración/inactividad), PE02 pedidos/paginación, PE03 atenciones y acciones repetidas. Treinta minutos es duración propuesta, no sesión realizada.

### Apartado 4 entregado

El usuario no lo tenía. Se preparó un registro honesto con resultados existentes y actividades pendientes, **sin ejecutar los 15 CP finales**:

- CP01–CP11: Pass histórico según alcance original del 28/10; no extenderlo a nuevas comprobaciones.
- CP12–CP15 y variantes ampliadas: sin resultados finales documentados.
- PA01–PA05 y PE01–PE03: no ejecutados como escenarios/sesiones finales acreditados.
- Tabla con backend 203/203 y frontend 32/32 del 10/11; conjunto backend posterior 262/262 en 30 XML del 15/11, pendiente de consolidar como corrida con versión/log.
- No sumar estas filas ni corridas intermedias: hay pruebas repetidas.
- Se repitió la lectura de los 30 XML: todos indicaban fecha 15/11, total 262, fallos/errores/omitidas cero. Esa lectura no fue una ejecución nueva.

### Apartado 5 entregado

Numeración consolidada DEF01–DEF08 equivalente a D01–D08.

- DEF01–DEF05: contraste histórico, pendiente de reevaluar, no «corregido».
- DEF06: una ocurrencia de landmark-complementary-is-top-level en registro, buena práctica; severidad propuesta baja, prioridad baja; no «regla desconocida».
- DEF07: idioma inicial y efecto dinámico es/qu; no asumir comportamiento completo por lectura estática.
- DEF08: corregido/verificado históricamente; prueba correcta DetallePedidoServiceTest.agregarDetallePropioDebeGuardarEstadoActivoYPrecioVigente.
- Severidad y prioridad del informe son propuestas, no traducción automática de impacto AXE ni CVSS.
- Críticos confirmados anteriores: cero; no afirmar ausencia. Separar riesgos no reproducidos y defectos de scripts.

### Apartado 6 entregado

Evaluación cualitativa preliminar, sin calificaciones numéricas inventadas. Usabilidad, rendimiento, fiabilidad, seguridad, compatibilidad, mantenibilidad y accesibilidad.

- Se mantuvo ISO/IEC 25010:2011 como referencia académica explícita del borrador, indicando que está retirada y existen sucesoras. No presentarla como edición vigente ni afirmar certificación. Fuente oficial consultada: https://www.iso.org/standard/35733.html ; edición 2023: https://www.iso.org/standard/78176.html . No afirmar que los siete aspectos de la consigna sean la lista completa de características de ISO.
- La paginación en memoria es una observación implementativa; falta medir rendimiento. Duración de tests no es tiempo de respuesta de la aplicación.
- El bloqueo del conductor no prueba ausencia de todas las carreras. Seguridad implementada no equivale a auditoría exhaustiva.
- Se corrigió expresamente la falsa ausencia de scripts Playwright.
- Cobertura y compatibilidad históricas no acreditan automáticamente la versión final.

### Apartado 7 entregado

Se explicó AXE Core histórico frente a las herramientas pendientes. Seis páginas públicas históricas (incluye login), sin extender cobertura a módulos autenticados ni estados interactivos.

- AXE Core: archivos JSON reales, 23 ocurrencias (22 contraste + 1 estructura), 31 incomplete pendientes.
- **WAVE, Lighthouse y axe DevTools: sin reportes verificados de esta evaluación final.** No se ejecutaron en estas conversaciones recientes.
- Teclado, lector de pantalla, validación lingüística y temas visuales: pendientes de documentar.
- No transformar una captura de la web en supuesto reporte de extensión. Los PNG muestran interfaz; los JSON prueban resultados automáticos.
- ODS 10: contribución potencial a inclusión, sin impacto social medido.

### Numeración propuesta de tablas para el borrador consolidado

Punto 1: tablas 1–3, sin tabla de commits si el usuario la quitó.
Punto 2: tablas 5–9 en el texto entregado; **revisar si queda un hueco de tabla 4** tras retirar la tabla de commits. No renumerar a ciegas sin ver el Word final.
Punto 3: tablas 10–15 (incluye tabla nueva de variantes).
Punto 4: tablas 16–20.
Punto 5: tablas 21–25.
Punto 6: tablas 26–34.
Punto 7: tablas 35–39.

La numeración es la utilizada en las respuestas, no una comprobación de un documento final. Revisar secuencia global de tablas/figuras y referencias antes de exportar.

### Siguiente trabajo esperado

Al cerrar esta etapa, quedaban por redactar los apartados 8–12. Esa redacción ya avanzó en la segunda PC. Consultar la sección 14 para los pendientes actuales.

## 13. Estado Git comprobado directamente en GitHub el 26/11/2026

Se consultó `git status`, el historial y `git ls-remote origin refs/heads/main`. No se hizo fetch, pull, push, commit ni cambio de rama. Resultados de ese momento:

| Repositorio | Rama | HEAD local | main remoto | Situación |
|---|---|---|---|---|
| without_backend | main | b26e3a5 | 892f890 | Un commit local pendiente de push |
| without_frontend | main | 62f7164 | 5c4a6bd | Un commit local pendiente de push |
| without_tests | main | e42d1e3 | e42d1e3 | Sincronizado antes de esta actualización del contexto |

Remotos verificados:

- https://github.com/Los-brochachos/without_backend.git
- https://github.com/Los-brochachos/without_frontend.git
- https://github.com/Los-brochachos/without_tests.git

Los tres directorios estaban limpios antes de editar este archivo. Los commits pendientes backend/frontend son del 15/11; **no son cambios nuevos hechos durante la revisión del informe**. No hay que crear commits duplicados: si el usuario quiere compartirlos, basta con publicar los existentes, previa instrucción correspondiente.

Esta comprobación pertenece a la primera PC. Para el estado de la segunda copia y del informe, consultar la sección 14.

## 14. Continuidad más reciente del informe EF

El usuario compartió la consigna completa y dos versiones del borrador como texto pegado. La última versión revisada contiene la portada del Grupo 9 y los apartados **1–9**. Después se entregaron en el chat los textos de **10 (métricas), 11 (mejoras e IA) y 12 (conclusiones)**, listos para integrar. Los apartados 1–12 ya tienen redacción de trabajo. Verificar en el Word si incorporó los tres últimos. Quedan el **resumen ejecutivo**, que va después de la portada y se cierra con los resultados finales, y los **anexos**. No se abrió ni editó un Word o PDF durante esta revisión. La consigna pide PDF grupal, participación de todos y nombre `EF_grupoXX.pdf`, con penalización de dos puntos por nombre o formato incorrecto. Para Grupo 9 corresponde `EF_grupo09.pdf`, si ese es el grupo oficial.

### Revisión de la segunda PC

La raíz de esta copia fue `D:\Descargas\without`. La lectura local de Git encontró backend en `Erick` (`c42dda9`), frontend en `Erick` (`3533f1c`) y tests en `main` (`4856cec`). Son repositorios independientes. El estado remoto no se consultó en esta revisión. Las referencias `b26e3a5` y `62f7164` del equipo anterior no estaban disponibles en el historial local de esta copia. Antes de ejecutar o atribuir resultados en la otra PC, comprobar rama, commit y archivos en el equipo correspondiente.

- Backend: `PedidoService` usa paginación de Spring Data mediante `Pageable`, `findAll(pageable)` y consultas paginadas por estado o cliente. Corregir la observación antigua de «paginación en memoria» del punto 6 si sigue en el Word. El `Dockerfile` de despliegue empaqueta con las pruebas omitidas. Se encontraron solamente dos XML locales de Surefire con 20 pruebas aprobadas en total. El conjunto anterior de 30 XML con 262 resultados requiere recuperarse y asociarse con su corrida y versión.
- Frontend: se encontraron 18 archivos `.spec.ts` en esta copia. Sigue existiendo `lang="en"` en el HTML inicial y el servicio de idioma lo actualiza a partir de la preferencia. El marcador local `.last-run.json` indicaba `failed` con la lista de fallos vacía. No permite establecer una causa ni el resultado de la suite actual.
- Tests: existen los 11 scripts CP01–CP11 y la configuración de Playwright para Chromium, Firefox y WebKit. Los originales `resultados.json` y `consola-final.txt` del 28/10 faltaban en esta copia. La salida `resultados-without/` está ignorada por Git. `evidencias_calidad/metricas.json` conserva el resumen agregado de 33 ejecuciones aprobadas. Recuperar los originales desde la primera PC o conservar los reportes de una nueva corrida. Los seis JSON originales de AXE Core sí estaban disponibles y se verificaron 23 ocurrencias y 31 pendientes de revisión. Los logs históricos del 10/11 respaldan backend 203/203 y frontend 32/32.
- En este trabajo se inspeccionaron archivos y se redactó el informe. No se ejecutaron suites, no se usó MySQL y no se cambió Render. No se creó el workflow ni se hizo commit o push.

### Apartado 8. Automatización

El texto presenta Playwright y TypeScript, e incluye fragmentos reales de tres scripts de `without_teste2e/tests/e2e/`: `cp01-login-valido.spec.ts` (administrador, menú Usuarios y botón Actualizar datos), `cp06-registrar-pedido.spec.ts` (creación HTTP 201, estado RECIBIDO y persistencia del pedido) y `cp09-registrar-atencion.spec.ts` (conductor, transiciones a EN_CURSO y FINALIZADA, y horas reales). Tablas 40–41. La evidencia histórica se presenta con su alcance y fecha. Para los anexos, incorporar código completo o enlaces al repo y reportes de ejecución. Evitar enlaces absolutos de esta PC en el PDF.

### Apartado 9. Integración continua

**Acuerdo posterior con el profesor. Cada push al repositorio del backend activará GitHub Actions y ejecutará toda la suite del backend, incluidas las pruebas de integración con MySQL.** Esto reemplaza la idea inicial de ejecutar únicamente dos clases JUnit. Render ya se usó para desplegar WITHOUT. Mantener separado el estado del despliegue y el de la CI. Vincular Render a la aprobación de los checks era una opción discutida y no se acordó ni se configuró durante esta revisión.

El diseño redactado contempla `without_backend/.github/workflows/ci.yml`, evento `push`, Java 25, MySQL temporal con `withoutdb_test` y ejecución sin filtros con `./mvnw -B verify`. El workflow deberá comprobar la configuración efectiva del perfil de pruebas y usar el MySQL temporal dentro de la corrida conforme a las restricciones del inicializador. Publicar los XML de Surefire como artefactos, incluidos los disponibles si alguna prueba falla. Revisar el proyecto real al implementar. No basarse en el YAML antiguo con `-Dtest=PedidoServiceTest,DetallePedidoServiceTest`. La tabla del flujo es la 42.

El usuario decidió **dejar el apartado 9 sin figuras en el cuerpo**. Las capturas requeridas por la consigna van en los **anexos**, junto con el enlace al workflow y el reporte Surefire. Conservar evidencia de una corrida real por push con fecha, rama, commit, estado, compilación y pruebas, artefacto y totales de aprobadas, fallidas, errores y omitidas. El apartado sigue redactado en futuro hasta que el workflow exista y se ejecute.

### Apartado 10. Métricas y resultados

- Tabla 43, resultados históricos por corrida. Playwright 33/33 del 28/10, backend 203/203 y frontend 32/32 del 10/11. Cada fila tiene 100 % de aprobación y 0 % de fallos. Las omisiones se registran aparte. No sumar corridas con pruebas repetidas ni usar esos datos como medición final. El conjunto de 262 resultados reportados en XML quedó fuera de esta tabla por su evidencia pendiente.
- Tabla 44, cobertura de diseño de requisitos **10/10 (100 %)**. La de ejecución final se calcula como requisitos con al menos un caso ejecutado y respaldado en la versión evaluada, dividido entre 10. Queda pendiente. Evaluar aparte el cumplimiento de todos los criterios de cada requisito.
- Densidad histórica **7 / 21,280 KLOC = 0,329 incidencias/KLOC**. El inventario de esa línea base fue de 21 280 líneas entre frontend y backend. Para la densidad final, usar incidencias y tamaño del mismo alcance y versión. DEF08 se incorporó después al registro consolidado.
- Tabla 45, distribución del registro consolidado de ocho incidencias. Crítica 0 (0 %), alta 6 (75 %, DEF01–DEF05 y DEF08), media 1 (12,5 %, DEF07), baja 1 (12,5 %, DEF06). Cinco incidencias altas son de contraste pendientes de reevaluación. DEF08 tiene corrección verificada históricamente.
- **Figura 1**, pruebas aprobadas por suite (Playwright 33, backend 203, frontend 32). **Figura 2**, incidencias por severidad (crítica 0, alta 6, media 1, baja 1). Los SVG se crearon en la raíz de la segunda PC, fuera del repo de tests, como `figura-1-pruebas-aprobadas.svg` y `figura-2-incidencias-severidad.svg`. Copiarlos con el informe o regenerarlos con esos datos si no se trasladaron. El texto pegado más reciente no tenía figuras rotuladas antes del punto 10. Si el Word incorpora otras, verificar la secuencia antes de exportar.

### Apartados 11 y 12. Mejoras, IA y conclusiones

El punto 11 se redactó con cuatro tablas (46–49) y una reflexión de aproximadamente 90 palabras. Contiene tres mejoras técnicas (contraste, idioma inicial y automatizar CP12/CP13/CP15), tres mejoras de proceso (trazabilidad versionada, revisión de CI antes de integrar y cierre/reapertura con pruebas), tres riesgos (asignaciones concurrentes, regresiones de accesibilidad y datos de prueba inestables) y tres aportes de IA (sugerir casos límite, revisar trazabilidad y formular hipótesis a partir de reportes). Cada propuesta tiene justificación. La reflexión centra la responsabilidad en QA, la validación humana contra requisitos y evidencia, y la protección de credenciales y datos personales.

El punto 12 se entregó con seis conclusiones que recogen la trazabilidad de diseño, resultados históricos, defectos, prioridades de accesibilidad, evaluación ISO/IEC 25010, automatización, CI pendiente y revisión humana del uso de IA. Actualizar las conclusiones y el resumen ejecutivo cuando haya nuevos resultados acreditados.

### Pendientes prioritarios

1. Integrar 10–12 en el Word si aún faltan. Unificar CP15 como «Cancelaciones rechazadas» en la matriz y evitar contar dos veces el rechazo de motivo ya verificado históricamente en CP11. Corregir la observación de paginación y revisar el salto de Tabla 3 a Tabla 5 que quedó al retirar la tabla de commits. Las referencias 40–49 siguen la numeración del borrador antes de corregir ese salto.
2. Implementar y verificar el workflow de alcance completo acordado con el profesor. Conservar las capturas y reportes en anexos.
3. Ejecutar y acreditar 15 casos funcionales y sus variantes, 5 escenarios de aceptación y 3 sesiones exploratorias documentadas. Usar entorno de pruebas y comprobar aislamiento antes de operaciones que modifiquen datos. Registrar versión, caso, esperado, obtenido, estado y evidencia.
4. Completar WAVE, Lighthouse y axe DevTools, comprobaciones de teclado y lector de pantalla, reevaluación de incidencias y medición de rendimiento. Los reportes AXE Core históricos son evidencia del motor mediante script.
5. Actualizar matriz, métricas y conclusiones. Preparar resumen ejecutivo, anexos y PDF con nombre y grupo confirmados. Verificar que las evidencias y enlaces sean accesibles desde la otra PC o para el docente. El traspaso de este Markdown requiere copiarlo o publicarlo por separado.
