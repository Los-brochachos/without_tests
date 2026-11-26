# Pruebas nuevas de detalles de pedidos — 10/11/2026

Esta es una ejecución nueva, separada de los resultados históricos de 141 pruebas backend. No se modificaron producción, configuración ni base de datos. No se corrigieron pruebas existentes ni se instalaron dependencias.

## Alcance e aislamiento

- `DetallePedidoServiceTest`: unidad pura, repositorios Mockito y mapper real; no carga Spring ni JPA.
- `DetallePedidoSecurityTest`: integración limitada MVC/seguridad en memoria, con `@ContextConfiguration` e importaciones explícitas. Servicio de negocio, JWT y búsqueda de usuarios simulados. No utiliza `@SpringBootTest`, auto-configuración de datasource, repositorios reales ni seeder.
- Se ejecutaron además cuatro suites existentes de servicios con repositorios simulados: PedidoServiceTest, ProductoServiceTest, SeguimientoPedidoServiceTest y FallaServiceTest.
- Se excluyeron explícitamente AuthPersistenceTest y WithoutBackendApplicationTests. No se ejecutó la suite backend completa ni pruebas concurrentes con base real.

## Casos incorporados

| Suite nueva | Ejecuciones | Aprobadas | Fallidas | Comportamientos |
|---|---:|---:|---:|---|
| DetallePedidoServiceTest | 19 | 18 | 1 | Pertenencia al cliente; usuario/cliente inexistente; estados no editables; productos inactivos y duplicados; precio histórico; incremento exacto; baja lógica; detalle ajeno, inexistente o inactivo; estado obligatorio al agregar |
| DetallePedidoSecurityTest | 25 | 25 | 0 | Autenticación, permisos por rol, identidad de sesión frente a parámetros falsificados, cantidades nulas/negativas/cero/menores al mínimo, producto obligatorio, límite válido 0.01 y respuestas 400/404 |
| **Total nuevo** | **44** | **43** | **1** | Incluye invocaciones parametrizadas |

**Ejecución seleccionada completa:** 97 ejecutadas, 96 aprobadas, 1 fallida, 0 errores y 0 omitidas (53 existentes + 44 nuevas). Finalizó el **10/11/2026 a las 03:22:20 -05:00**. Maven devuelve `BUILD FAILURE` debido al defecto detectado; no se ocultó ni deshabilitó la prueba.

## Defecto detectado — no corregido

`DetallePedidoServiceTest.agregarDetallePropioDebeGuardarEstadoActivoYPrecioVigente` comprueba que un detalle agregado a un pedido propio se guarde activo, con cantidad solicitada y precio vigente.

Resultado real: `expected: <ACTIVO> but was: <null>`.

El mapper `without_backend/src/main/java/com/without/without_backend/mappers/pedido/DetallePedidoMapper.java` no asigna el estado al construir el detalle; `DetallePedidoService.agregarDetalleValidado` tampoco lo establece antes de guardar. La entidad declara `estado` como no nulo y los listados consultan detalles activos. La prueba confirma el valor nulo entregado al repositorio simulado; no se reprodujo una excepción SQL ni se escribió en MySQL. Severidad propuesta: alta por afectar el alta de detalles. Cualquier corrección de producción requiere autorización separada.

No se recalculó ni reemplazó el inventario histórico D01–D07: este hallazgo pertenece a la ejecución nueva.

## Comando ejecutado

Desde `without_backend`:

```powershell
.\mvnw.cmd -o "-Dtest=DetallePedidoServiceTest,DetallePedidoSecurityTest,PedidoServiceTest,ProductoServiceTest,SeguimientoPedidoServiceTest,FallaServiceTest" compiler:compile@default-compile compiler:testCompile@default-testCompile surefire:test
```

Se invocaron objetivos concretos para evitar el fallo de JaCoCo en `initialize`; las ejecuciones de compilador nombradas conservan la configuración Lombok del proyecto. No se ejecuta el ciclo `verify` ni la aplicación. El selector de pruebas es deliberadamente explícito: no quitarlo para repetir esta verificación sin MySQL.

## Evidencias originales de esta ejecución

- [Log completo seleccionado](nuevas-pruebas-sin-mysql.log), cierre con totales y fecha.
- [Resultado nuevo de servicio](com.without.without_backend.services.pedido.DetallePedidoServiceTest.txt), copia del reporte Surefire.
- [Resultado nuevo de seguridad MVC](com.without.without_backend.controllers.pedido.DetallePedidoSecurityTest.txt), copia del reporte Surefire.
- XML originales de estas dos suites: `without_backend/target/surefire-reports/TEST-com.without.without_backend.services.pedido.DetallePedidoServiceTest.xml` y `TEST-com.without.without_backend.controllers.pedido.DetallePedidoSecurityTest.xml`. El directorio target puede sobrescribirse en ejecuciones posteriores.

Abrir el log en VS Code y capturar su bloque final, o los TXT de cada suite. No se generaron capturas artificiales.

## Cobertura todavía pendiente

El intento inicial quedó en [baseline-unitarias-seleccionadas.log](baseline-unitarias-seleccionadas.log). JaCoCo falló antes de ejecutar pruebas porque no pudo cargar `org/jacoco/core/runtime/AgentOptions`. En la caché local se encontró el plugin, pero no un conjunto utilizable de sus dependencias. Incluso `jacoco.skip=true` falló al cargar el objetivo.

No hay una medición nueva de cobertura ni comparación antes/después. No se descargó nada: falta autorizar la resolución o reparación de dependencias JaCoCo. Una vez disponible, se podrá instrumentar esta selección sin MySQL; su alcance seguirá siendo parcial y no sustituirá pruebas con base aislada. Las figuras históricas y los reportes originales de cobertura pendientes no se marcaron como completados.
