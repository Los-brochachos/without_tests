# Punto 3 — Índice de evidencias

> **Última verificación frontend:** se corrigieron los seis fallos de pruebas y se obtuvieron **32/32 aprobadas**, cobertura de líneas **19,12 %** y ramas **23,57 %**. Ver [ejecución posterior a la corrección](FRONTEND_CORREGIDO_2026-11-10.md). Los registros anteriores con seis fallos se conservan como evidencia histórica.

> **Actualización del 10/11/2026:** ya existen reportes reales de cobertura para ambos componentes y una corrida completa backend de 203 pruebas aprobadas. Consultar [cobertura y resultados actualizados](COBERTURA_COMPLETA_2026-11-10.md). Los estados “pendiente” de cobertura que aparecen debajo describen la recopilación inicial; no usar esas figuras de ausencia para la entrega actual. Los HTML/JSON/XML originales fechados están enlazados en la actualización. El frontend mantiene seis fallos. No volver a ejecutar `generar-resumenes.cjs` sin actualizar su interpretación histórica.

Elaboración: 10/11/2026, America/Lima. Todos los HTML de esta carpeta son **resúmenes documentales**, no salidas de nuevas pruebas ni capturas de herramientas. No se ejecutaron pruebas, no se instalaron dependencias ni se modificaron código, configuraciones o base de datos.

## 3.1 Cobertura

Frontend y backend: porcentajes de líneas y ramas **no disponibles**; fecha de medición y reporte original **no disponibles**. Las figuras 2A/2B documentan pendientes, no acreditan cobertura. Falta proveedor compatible con Vitest 5.0.3 y JaCoCo compatible con Java 25. Esperar autorización antes de instalar/configurar.

**Detención backend:** no se encontró entorno aislado verificable. AuthPersistenceTest usa la base configurada y contextLoads carga el contexto completo; el rollback de una prueba no aísla cambios de esquema, inicializadores ni efectos ajenos a la transacción. No ejecutar backend hasta disponer de datasource, esquema y usuario exclusivos verificados.

## 3.2 Aprobación y fallo

| Evidencia histórica | Fecha Lima | Ejecutadas | Aprobadas | Fallidas | Pass rate | Fail rate |
|---|---|---:|---:|---:|---:|---:|
| Frontend | 09/11/2026, fecha inferida de metadatos; inicio 20:26:25 en log | 32 | 26 | 6 | 81,25 % | 18,75 % |
| Backend (mezcla de niveles) | 09/11/2026, fin 20:26:15 -05:00 explícito | 141 | 141 | 0 | 100,00 % | 0,00 % |
| Playwright | 28/10/2026, inicio 02:19:25.632 | 33 | 33 | 0 | 100,00 % | 0,00 % |
| **Consolidado histórico descriptivo** | **Fechas distintas; no es una corrida actual** | **206** | **200** | **6** | **97,09 %** | **2,91 %** |

Fórmulas: aprobadas/ejecutadas × 100 y fallidas/ejecutadas × 100. Backend: 0 errores y 0 omitidas. E2E: 0 omitidas y 0 inestables; JSON detallado verificado. Frontend: cierre 26 aprobadas y 6 fallidas, sin omitidas indicadas en el resumen. No mezclar cobertura con aprobación.

## 3.3 Densidad

Ver figura 4: D01–D07, 7 / 21,280 = **0,329 defectos/KLOC**. Una incidencia de contraste por plantilla; no se deduplicó por causa raíz común entre plantillas. 21 280 líneas físicas medidas por lectura ahora, sin ejecutar producto. Nota de integridad: el script anterior contaba un archivo vacío como una línea; el inventario corregido está en trazabilidad.json.

## 3.4 Defectos críticos

Ver figura 5: **0 críticos confirmados**, sin afirmar ausencia. Los riesgos condicionados por entorno, seguridad y concurrencia siguen pendientes. Los fallos de scripts de prueba se excluyen del inventario de defectos de producto.

## Figuras: ubicación, captura y apertura

La ruta base exacta es:

`C:\Users\Smartgo\Desktop\T2_GRUPO_06\evidencia-calidad\punto-3`

Para cada HTML: doble clic en el Explorador → Chrome/Edge, o PowerShell: `Start-Process -FilePath 'RUTA_COMPLETA_DEL_HTML'`. No requiere servidor ni instalación. Si una tabla no cabe, usar varias capturas legibles; no reducir hasta volver ilegible el texto. Los enlaces a originales pueden abrirse desde el navegador o copiarse al Explorador/VS Code.

### Figura 2A — Cobertura frontend

1. **Ruta exacta:** `C:\Users\Smartgo\Desktop\T2_GRUPO_06\evidencia-calidad\punto-3\figura-2a-cobertura-frontend.html`.
2. **Contenido:** Disponibilidad de cobertura frontend, causa y acción pendiente.
3. **Estado:** PENDIENTE: no existe reporte real de cobertura. El HTML existe, pero NO sustituye el reporte de cobertura pendiente.
4. **Abrir:** doble clic en este HTML; el procedimiento anterior aplica a la ruta exacta.
5. **Pie académico:** Figura 2A. Estado de disponibilidad de cobertura del frontend de WITHOUT. No se dispone de una medición instrumentada de líneas y ramas; su generación permanece pendiente. Elaboración propia, 10 de noviembre de 2026.

### Figura 2B — Cobertura backend

1. **Ruta exacta:** `C:\Users\Smartgo\Desktop\T2_GRUPO_06\evidencia-calidad\punto-3\figura-2b-cobertura-backend.html`.
2. **Contenido:** Disponibilidad de JaCoCo y condición de aislamiento que impide ejecutar.
3. **Estado:** PENDIENTE: sin reporte JaCoCo y sin aislamiento verificado. El HTML existe, pero NO sustituye el reporte de cobertura pendiente.
4. **Abrir:** doble clic en este HTML; el procedimiento anterior aplica a la ruta exacta.
5. **Pie académico:** Figura 2B. Cobertura del backend de WITHOUT pendiente de instrumentación con JaCoCo y de verificación de un entorno de pruebas aislado. Elaboración propia, 10 de noviembre de 2026.

### Figura 3A — Pruebas frontend

1. **Ruta exacta:** `C:\Users\Smartgo\Desktop\T2_GRUPO_06\evidencia-calidad\punto-3\figura-3a-pruebas-frontend.html`.
2. **Contenido:** Conteos, tasas, fecha inferida, fallos y enlace al log frontend.
3. **Estado:** LISTA PARA CAPTURAR COMO RESUMEN HISTÓRICO VERIFICADO. Puede capturarse el resumen indicando “Elaboración propia basada en evidencia original”.
4. **Abrir:** doble clic en este HTML; el procedimiento anterior aplica a la ruta exacta.
5. **Pie académico:** Figura 3A. Resultados históricos de las pruebas frontend de WITHOUT: 26 aprobadas y 6 fallidas de 32 ejecutadas; aprobación de 81,25 % y fallo de 18,75 %. Fuente: log conservado del 9 de noviembre de 2026; fecha de calendario apoyada en metadatos. Elaboración propia.

### Figura 3B — Pruebas backend

1. **Ruta exacta:** `C:\Users\Smartgo\Desktop\T2_GRUPO_06\evidencia-calidad\punto-3\figura-3b-pruebas-backend.html`.
2. **Contenido:** Conteos, tasas y fecha explícita del log backend; advierte mezcla de niveles.
3. **Estado:** LISTA PARA CAPTURAR COMO RESUMEN HISTÓRICO VERIFICADO. Puede capturarse el resumen indicando “Elaboración propia basada en evidencia original”.
4. **Abrir:** doble clic en este HTML; el procedimiento anterior aplica a la ruta exacta.
5. **Pie académico:** Figura 3B. Resultados históricos de pruebas backend de WITHOUT, incluidos distintos niveles de prueba: 141 ejecutadas y aprobadas, sin fallos ni errores. Fuente: log del 9 de noviembre de 2026. Elaboración propia.

### Figura 3C — Pruebas Playwright

1. **Ruta exacta:** `C:\Users\Smartgo\Desktop\T2_GRUPO_06\evidencia-calidad\punto-3\figura-3c-pruebas-playwright.html`.
2. **Contenido:** 33 resultados E2E y enlaces a JSON, consola e informe Playwright.
3. **Estado:** LISTA PARA CAPTURAR COMO RESUMEN HISTÓRICO VERIFICADO. Puede capturarse el resumen indicando “Elaboración propia basada en evidencia original”.
4. **Abrir:** doble clic en este HTML; el procedimiento anterior aplica a la ruta exacta.
5. **Pie académico:** Figura 3C. Resultados históricos E2E de WITHOUT: 33 ejecuciones aprobadas correspondientes a 11 casos en Chromium, Firefox y WebKit; aprobación de 100 % y fallo de 0 %. Fuente: Playwright, 28 de octubre de 2026. Elaboración propia.

### Figura 4 — Densidad observada de defectos

1. **Ruta exacta:** `C:\Users\Smartgo\Desktop\T2_GRUPO_06\evidencia-calidad\punto-3\figura-4-densidad-defectos.html`.
2. **Contenido:** Inventario D01–D07, criterio de agrupación, alcance y cálculo.
3. **Estado:** LISTA PARA CAPTURAR: inventario histórico y recuento actual de lectura. Puede capturarse el resumen indicando “Elaboración propia basada en evidencia original”.
4. **Abrir:** doble clic en este HTML; el procedimiento anterior aplica a la ruta exacta.
5. **Pie académico:** Figura 4. Densidad observada de defectos de WITHOUT: siete incidencias de producto documentadas sobre 21,280 KLOC físicos, equivalentes a 0,329 defectos/KLOC. Inventario AXE histórico y verificación documental del alcance del 10 de noviembre de 2026. Elaboración propia.

### Figura 5 — Defectos críticos

1. **Ruta exacta:** `C:\Users\Smartgo\Desktop\T2_GRUPO_06\evidencia-calidad\punto-3\figura-5-defectos-criticos.html`.
2. **Contenido:** Conteo limitado de críticos y matriz de riesgos pendientes.
3. **Estado:** LISTA PARA CAPTURAR COMO CLASIFICACIÓN DOCUMENTAL LIMITADA. Puede capturarse el resumen indicando “Elaboración propia basada en evidencia original”.
4. **Abrir:** doble clic en este HTML; el procedimiento anterior aplica a la ruta exacta.
5. **Pie académico:** Figura 5. Clasificación documental de hallazgos de WITHOUT: cero defectos críticos confirmados en la evidencia disponible, con riesgos de configuración, concurrencia y manejo de errores pendientes de verificación. El resultado no demuestra ausencia de defectos críticos. Elaboración propia, 10 de noviembre de 2026.

## Originales que conviene capturar

- Frontend: `C:\Users\Smartgo\Desktop\T2_GRUPO_06\evidencia-calidad\unitarias-frontend.log`, líneas 99–102; incluye hora, no fecha de calendario.
- Backend: `C:\Users\Smartgo\Desktop\T2_GRUPO_06\evidencia-calidad\unitarias-backend.log`, líneas 1713–1721; mostrar exclusivamente cierre y fecha, no información de conexión.
- E2E: `C:\Users\Smartgo\Desktop\T2_GRUPO_06\without_teste2e\resultados-without\consola-final.txt`, cierre “33 passed”; acompañar fecha del JSON original.
- Playwright HTML: `C:\Users\Smartgo\Desktop\T2_GRUPO_06\without_teste2e\resultados-without\reporte-html\index.html`. Para servirlo, en without_teste2e: `.\node_modules\.bin\playwright.cmd show-report resultados-without/reporte-html`. Esto abre el reporte existente; no repite pruebas. No capturar credenciales, trazas ni datos personales.
- AXE: `C:\Users\Smartgo\Desktop\T2_GRUPO_06\evidencia-calidad\axe-<ruta>.json`; reglas, selectores, ratios y timestamp originales. Abrir con VS Code.

Los archivos originales se mantienen en su lugar. No copiar logs completos a una entrega pública sin revisión de datos sensibles. Los resúmenes no contienen credenciales.

## Pendientes

| Pendiente | Estado real | Requisito |
|---|---|---|
| Cobertura frontend líneas y ramas | No existe reporte verificado | Autorizar proveedor compatible, resolver instalación y ejecutar cobertura |
| Entorno backend aislado | No acreditado | Autorizar y verificar base, usuario y esquema exclusivos, perfil e inicializadores |
| Cobertura backend líneas y ramas | No existe reporte verificado | Tras aislamiento, autorizar JaCoCo y ejecutar instrumentación |
| Fechas de frontend con trazabilidad fuerte | Fecha inferida de metadatos | Futuras ejecuciones con timestamp completo y versión del código |
| Corrida actual común y reproducible | No realizada | Autorizar ejecuciones seguras por componente; E2E requiere datos aislados |
| Cierre de los seis fallos frontend | Sin corregir | Autorización separada y validación de contratos |
| Nueva auditoría AXE y revisión de 31 incomplete | No realizadas | Autorizar ejecución y revisión manual de estados y roles |
| Seguridad/concurrencia/error | Riesgos no reproducidos | Diseñar y autorizar pruebas en entorno aislado |
| Capturas académicas originales | No creadas ahora | Abrir originales y capturar sin información sensible |

Material listo: tres resúmenes de pruebas históricas, inventario/densidad y clasificación limitada de críticos. Material faltante: reportes reales de cobertura de ambos componentes.
