# Backlog de mejoras — evaluación del 09/11/2026

Prioridades propuestas: **P1** siguiente iteración, **P2** iteración posterior. Responsables por rol, pendientes de asignación. Los hallazgos se mantienen abiertos; esta actividad registró la línea base.

| ID | Prioridad | Estado | Mejora y origen | Responsable propuesto | Criterio de aceptación |
|---|---|---|---|---|---|
| B01 | P1 | Pendiente | Corregir contraste A01–A05 en cinco páginas públicas | Frontend / diseño | Las 22 ocurrencias serias registradas se corrigen; AXE no devuelve `color-contrast` para esos elementos; validar ratios, estados de enlaces y vista móvil. |
| B02 | P1 | Pendiente | Corregir idioma del documento A07 | Frontend | `html` declara `es` o `es-PE`; contenido español se pronuncia correctamente con lector de pantalla. |
| B03 | P1 | Pendiente | Reparar mock y aislamiento HTTP de sidebar, T02 | QA / frontend | Las cuatro pruebas alcanzan sus aserciones sin errores de Auth; llamadas HTTP controladas y verificadas; ajustar expectativas solo tras validar requisitos. |
| B04 | P1 | Pendiente | Conciliar contrato de dashboard para ADMIN y CONDUCTOR, T01 | QA / backend / frontend | Contratos de rol acordados; ambas pruebas aprueban sin eliminar verificaciones de permisos, recursos ni enlaces. Suite frontend completa: 32/32. |
| B05 | P1 | Pendiente | Habilitar cobertura de frontend y backend | QA / desarrollo | Resolver instalación del proveedor compatible con Vitest; configurar JaCoCo; publicar cobertura de líneas y ramas, denominadores y exclusiones. Acordar objetivo inicial; propuesta: 80 % de líneas y 70 % de ramas, priorizando autenticación, roles, pedidos y atenciones. |
| B06 | P2 | Pendiente | Corregir landmark de registro A06 | Frontend | Resolver `landmark-complementary-is-top-level`; revisar árbol de regiones y navegación con lector de pantalla. |
| B07 | P1 | Pendiente de revisión | Resolver las 31 ocurrencias `incomplete` | QA accesibilidad | Cada ocurrencia tiene decisión documentada, evidencia y corrección cuando corresponda; no convertir automáticamente pendientes en aprobados. |
| B08 | P1 | Pendiente de evaluación | Evaluar estados dinámicos y pantallas autenticadas | QA / frontend | AXE por rol en pedidos, atenciones y perfil; revisar formulario inválido, avisos, carga y modales. Documentar barreras y anexar resultados sin datos personales. |
| B09 | P1 | Pendiente de evaluación | Evaluar teclado, lector de pantalla y formularios | QA / usuarios participantes | Completar login, registro y solicitud de pedido con teclado; foco visible y orden lógico; sin trampas; etiquetas y errores anunciados y asociados. Registrar navegador y tecnología de asistencia. |
| B10 | P2 | Pendiente de evaluación | Evaluar inclusión en móvil y conexión limitada | QA / diseño | Revisar a 320 CSS px y zoom 200 % / 400 %, sin pérdida de contenido ni controles; probar red limitada, mensajes de espera y recuperación; documentar resultados y problemas reales. |
| B11 | P2 | Pendiente | Automatizar regresión de calidad y accesibilidad | QA / integración | Pipeline conserva resultados unitarios, cobertura y AXE; bloquea regresiones con severidad seria/crítica y pruebas fallidas. Las excepciones requieren justificación y responsable. |
| B12 | P2 | Pendiente | Renovar evidencia E2E histórica | QA | En entorno de prueba aislado, ejecutar 11 casos × 3 navegadores, registrar versión, fecha y 33 resultados; investigar fallos y conservar evidencia sin credenciales. |

**Orden recomendado:** B01–B05, B07–B09; luego B06 y B10–B12. La ausencia de defectos críticos detectados en esta muestra no elimina la necesidad de verificar los flujos autenticados.

**Vínculo con inclusión y ODS 10:** B01/B02/B06/B09 eliminan barreras visuales y de tecnologías de asistencia; B08 amplía la evaluación a tareas reales; B10 aborda restricciones de dispositivo y conectividad. La aprobación de pruebas y la cobertura ayudan a conservar estas mejoras entre versiones.
