# Evaluación de calidad técnica, inclusión y accesibilidad — WITHOUT

**Fecha:** 9 de noviembre de 2026, America/Lima.  
**Producto:** frontend Angular, backend Spring Boot y suite Playwright del proyecto WITHOUT.  
**Resultado:** calidad parcialmente verificada. Backend con pruebas aprobadas; frontend con seis pruebas fallidas. La muestra pública presenta barreras de accesibilidad y requiere correcciones antes de considerar acreditada su accesibilidad. Esta evaluación no certifica conformidad WCAG del producto completo.

## 1. Alcance y método

Se ejecutaron las pruebas unitarias existentes del frontend y backend. Se consultó por separado la evidencia E2E histórica. Se aplicó **AXE Core 4.11.0**, en Chromium sin interfaz, a las rutas públicas `/inicio`, `/nosotros`, `/contacto`, `/productos`, `/login` y `/register`, servidas localmente por Angular. Resolución: 1440 × 1000. Se incluyeron etiquetas WCAG A/AA de las versiones 2.0, 2.1 y 2.2, además de buenas prácticas.

El análisis corresponde al estado inicial de cada página, sin enviar formularios ni crear registros. No se evaluaron las pantallas autenticadas, los estados de error, los menús desplegados, el diseño móvil, el recorrido completo por teclado ni el uso con lector de pantalla. Los resultados `incomplete` requieren revisión humana y no se contaron como defectos confirmados. La [documentación de AXE](https://www.deque.com/axe/core-documentation/api-documentation/) distingue esos resultados de las violaciones y recomienda analizar también los estados que se hagan visibles mediante interacción.

Se revisaron las plantillas para complementar el análisis automatizado. No se modificó el código funcional ni se corrigieron pruebas durante esta evaluación: los resultados representan la línea base encontrada. Los cambios locales preexistentes forman parte del estado evaluado; no se atribuye esta evidencia a un commit limpio.

## 2. Indicadores de calidad

| Indicador | Fórmula / criterio | Resultado | Interpretación |
|---|---|---|---|
| Cobertura de código por pruebas | Líneas, ramas y funciones ejecutadas / instrumentadas × 100 | **No disponible** | Falta el proveedor `@vitest/coverage-v8` o Istanbul. El intento de instalación compatible falló con `Cannot read properties of null (reading 'edgesOut')`. El backend no tiene JaCoCo configurado en su `pom.xml`. No equivale a 0 % y no puede inferirse del número de pruebas. |
| Aprobación unitaria frontend | 26 / 32 × 100 | **81,25 %** | 26 aprobadas y 6 fallidas; 6 archivos aprobados y 2 fallidos. |
| Aprobación unitaria backend | 141 / 141 × 100 | **100 %** | Sin fallos, errores ni pruebas omitidas en esta ejecución. |
| Aprobación unitaria conjunta | 167 / 173 × 100 | **96,53 %** | Agregado descriptivo; debe acompañarse de los resultados por componente. |
| Aprobación E2E histórica | 33 / 33 × 100 | **100 %**, 28/10/2026 | 11 casos × Chromium, Firefox y WebKit; 0 omitidas y 0 inestables. No se volvió a ejecutar ni se mezcla con la tasa actual. |
| Densidad observada de defectos del frontend | 7 / 11,718 KLOC | **0,60 defectos/KLOC** | Inventario acotado: cinco defectos de contraste, uno por página afectada; un defecto de landmark; un defecto global de idioma. |
| Defectos críticos confirmados | Incidencias con impacto crítico en la muestra | **0 detectados** | AXE: 22 ocurrencias serias y 1 moderada; ninguna crítica. No demuestra ausencia de defectos críticos en módulos no evaluados ni constituye auditoría de seguridad. |

**Denominador de densidad:** 11 718 líneas físicas de 104 archivos `.ts`, `.html` y `.css` bajo `without_frontend/src`, excluyendo `.spec.ts`; incluye comentarios y líneas vacías. Se excluyen backend, dependencias, pruebas y artefactos generados. `metricas.json` conserva el inventario de archivos. Es una densidad observada de esta revisión, no una estimación de todos los defectos existentes; su comparación futura requiere mantener el mismo alcance y método de conteo. Las 23 ocurrencias de AXE no se usan como 23 defectos independientes.

### Fallos de la suite frontend

| Hallazgo | Evidencia | Diagnóstico inicial | Acción |
|---|---|---|---|
| T01: expectativas de recursos por rol divergentes | `dashboard.spec.ts`: fallan ADMIN y CONDUCTOR; se espera `atenciones` y se recibe `atenciones/asignadas` para conductor | Posible prueba desactualizada o cambio de contrato no reflejado. Requiere validar el contrato esperado antes de corregir. | Conciliar requisitos, endpoints y expectativas; conservar comprobaciones de permisos y recursos por rol. |
| T02: mock de autenticación incompleto | Cuatro pruebas en `sidebar.spec.ts`: `this.auth.getAccessToken is not a function` | La prueba suministra únicamente `usuario`; el componente utiliza `ApiService`, que necesita `getAccessToken`. Es un defecto de infraestructura de pruebas confirmado. | Completar el doble de Auth y simular/verificar HTTP, o proporcionar un doble de ApiService. Revisar luego las expectativas por rol. |

Los seis resultados fallidos no se contabilizan automáticamente como seis defectos funcionales. T01 y T02 se gestionan en el backlog de calidad de pruebas, separados de los siete defectos del producto usados en la densidad.

## 3. Resultados de AXE

| Ruta | Reglas con violación | Ocurrencias confirmadas | Impacto | Ocurrencias pendientes de revisión |
|---|---:|---:|---|---:|
| `/inicio` | 1 | 4 | Serio: contraste | 4 |
| `/nosotros` | 1 | 6 | Serio: contraste | 5 |
| `/contacto` | 1 | 4 | Serio: contraste | 5 |
| `/productos` | 1 | 6 | Serio: contraste | 5 |
| `/login` | 0 | 0 | Sin violaciones automáticas detectadas | 1 |
| `/register` | 2 | 3 | 2 serias: contraste; 1 moderada: landmark | 11 |
| **Total** | **6 combinaciones regla–página** | **23** | **22 serias y 1 moderada** | **31** |

Se detectaron dos reglas distintas: `color-contrast` y `landmark-complementary-is-top-level`. Las 31 ocurrencias pendientes se distribuyen entre contraste y valores ARIA. No son necesariamente 31 elementos únicos. Cero violaciones en login no significa accesibilidad completa: también hereda el problema de idioma y tiene contraste pendiente de revisión.

## 4. Barreras, personas afectadas y correcciones

| ID | Barrera y ubicación | ¿A quién afecta? | ¿Cómo corregirla? |
|---|---|---|---|
| A01 | Contraste insuficiente en 4 elementos de inicio: subtítulos y enlaces a productos | Personas con baja visión, personas mayores y quienes usan pantallas con reflejos | Ajustar color y fondo hasta cumplir 4,5:1 para texto normal o 3:1 para texto grande. Verificar enlaces en reposo y sus estados. |
| A02 | Contraste insuficiente en 6 elementos de nosotros: subtítulos y números de tarjetas | Personas con baja visión y dificultades para distinguir texto tenue | Oscurecer textos; si los números son exclusivamente decorativos, revisar su semántica y presentación sin retirar información necesaria. |
| A03 | Contraste insuficiente en 4 elementos de contacto: textos secundarios y enlaces | Usuarios que necesitan encontrar información de contacto y personas con baja visión | Reemplazar grises y azules débiles por colores con contraste suficiente sobre cada fondo. |
| A04 | Contraste insuficiente en 6 elementos de productos: subtítulos y numeración sobre fondo azul | Clientes con baja visión que consultan la oferta del servicio | Aumentar opacidad/contraste del texto, comprobar fondos y mantener legibilidad de toda información útil. |
| A05 | Contraste insuficiente en 2 elementos de registro: pie del panel y texto secundario | Nuevos clientes con baja visión y personas mayores | Ajustar colores y opacidad; repetir AXE en escritorio y móvil. |
| A06 | `<aside>` de registro anidado dentro del `<main>` del layout público | Personas que navegan por regiones mediante lector de pantalla | Si el panel solo presenta bienvenida, usar un contenedor sin landmark; si es contenido complementario real, reorganizarlo como región de nivel superior. Es una buena práctica detectada por AXE, no se presenta como incumplimiento WCAG automático. |
| A07 | `without_frontend/src/index.html` declara `<html lang="en">` aunque el contenido es español | Usuarios de lectores de pantalla y síntesis de voz | Cambiar a `lang="es"` o `es-PE` y marcar otros idiomas solo donde corresponda; verificar pronunciación. Relacionado con WCAG 3.1.1. AXE acepta `en` como código válido y no detecta por sí solo esta discrepancia semántica. |

Los selectores, HTML afectados, proporciones de contraste y explicaciones exactas están en `axe-<ruta>.json`. Las capturas acompañan el estado de página analizado; los JSON son la evidencia del análisis automático.

Ejemplos medidos: los subtítulos azules `#0077cc` sobre `#f4f7fb` alcanzan **4,33:1**, por debajo de 4,5:1. Los números grandes de nosotros alcanzan **1,09:1** sobre blanco, por debajo de 3:1. La instrucción de campos obligatorios en registro alcanza **2,63:1**, por debajo de 4,5:1. El contraste se relaciona con WCAG 1.4.3.

## 5. Relación con ODS 10, inclusión digital y accesibilidad

La meta 10.2 del [ODS 10 de Naciones Unidas](https://sdgs.un.org/goals/goal10) promueve la inclusión de todas las personas, independientemente de su edad, discapacidad y otras condiciones. En este producto, poder leer información de servicios, registrarse y acceder a la atención son condiciones prácticas para participar en igualdad de oportunidades.

Los problemas de contraste dificultan que personas con baja visión consulten información y creen una cuenta. La declaración de idioma incorrecta puede perjudicar la pronunciación y comprensión con síntesis de voz. Una estructura de regiones confusa dificulta orientarse con tecnologías de asistencia. Corregir estas barreras contribuye a inclusión digital; esta revisión no mide por sí sola el cumplimiento del ODS ni demuestra mejoras sociales cuantificadas.

La inclusión también requiere evaluar condiciones aún no medidas: conexión limitada, dispositivos pequeños, ampliación del texto, destreza motora, navegación por teclado y comprensión de errores. Deben incorporarse a una siguiente evaluación con usuarios y tecnologías de asistencia.

## 6. Conclusión y criterio de cierre

El backend presenta una señal positiva de confiabilidad en las 141 pruebas ejecutadas. La suite frontend aún no ofrece una línea base completamente aprobada y falta cobertura instrumentada. En accesibilidad se confirmaron siete defectos de producto con el criterio de agrupación documentado y quedaron 31 ocurrencias automatizadas por revisar.

Se propone cerrar esta actividad tras corregir los hallazgos, obtener las 173 pruebas unitarias aprobadas, medir cobertura real, repetir AXE y completar verificaciones manuales en formularios, navegación y módulos autenticados. El [backlog](BACKLOG_MEJORAS.md) contiene prioridades, responsables propuestos y criterios verificables. Los umbrales son propuestas internas, no requisitos previamente aprobados del curso ni una certificación.

## 7. Evidencias y reproducción

- [Métricas e inventario](metricas.json) y [script de cálculo](metricas.cjs).
- [Pruebas frontend](unitarias-frontend.log) y [pruebas backend](unitarias-backend.log).
- [Resumen AXE](resumen-axe.json), archivos `axe-*.json` completos y capturas `<ruta>.png`.
- [Script AXE](auditar.cjs), con versión fijada en `herramientas/package-lock.json`.
- E2E histórico: `../without_teste2e/resultados-without/resultados.json` y `consola-final.txt`. La fecha de inicio UTC registrada es `2026-10-28T07:19:25.632Z` (02:19 en Lima).

Desde `without_backend`: `./mvnw.cmd -o test`. Desde `without_frontend`: `npx.cmd ng test --watch=false`. Para cobertura, instalar primero un proveedor compatible con Vitest 5.0.3 y ejecutar `npx.cmd ng test --watch=false --coverage`; la instalación no se logró en esta evaluación.

Para repetir AXE, iniciar `npx.cmd ng serve --host 127.0.0.1` desde frontend. Desde la raíz, instalar `npm.cmd install --prefix evidencia-calidad/herramientas axe-core@4.11.0` y ejecutar `node evidencia-calidad/auditar.cjs`. Requiere las dependencias y Chromium de Playwright en `without_teste2e`. Sobrescribe JSON y capturas de esta carpeta; conservar una copia si se necesita comparar versiones.

`metricas.cjs` recalcula líneas y agrega AXE; los conteos unitarios son la instantánea de los logs de esta evaluación y deben actualizarse al repetir pruebas. Las pruebas E2E escriben datos y no se ejecutaron de nuevo para esta actividad. Las carpetas de caché y dependencias de herramientas están excluidas por `.gitignore`; no son parte de la entrega.
