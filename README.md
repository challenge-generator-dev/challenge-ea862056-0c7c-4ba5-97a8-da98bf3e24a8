# Construcción de Endpoints REST para Catálogo de Productos

El sistema debe exponer un catálogo de productos a través de endpoints REST. Cada producto tiene un nombre, precio y stock. Los endpoints deben validar la entrada y manejar errores de manera centralizada.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | Construccion de APIs REST con Express |
| **Nivel** | advanced-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 12 horas |

## Stack

- **Lenguaje:** TypeScript 5.7
- **Framework:** Express 4
- **Version:** Node.js 22

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y verificar que compila y arranca antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y compila ejecutando `npm install --no-audit --no-fund && npm run build` en la raíz del repositorio.
- Confirma que el comando termina sin errores: el proyecto arranca y sus pruebas corren.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** El proyecto compila/arranca sin errores con `npm install --no-audit --no-fund && npm run build`.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Definición de Endpoints

**Objetivo:** Definir los endpoints necesarios para exponer el catálogo de productos.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Documenta método, ruta, parámetros, respuesta exitosa y códigos de error de GET /products y GET /products/:productId.
- Respalda el contrato con las piezas p1, p2 y p3: las rutas solo coordinan HTTP, el caso de uso orquesta puertos y el repositorio adapta la fuente de productos.
- Mantén la documentación alineada con las rutas efectivamente registradas y no agregues endpoints de escritura.

**Entregable:** Contrato HTTP de los endpoints de lectura del catálogo, acompañado del esqueleto ejecutable que registra las rutas y delega en puertos.

<details>
<summary>Pistas de conocimiento</summary>

- Considera los métodos HTTP apropiados para cada operación.
- Piensa en la estructura de datos que mejor representa un producto.

</details>

### Fase 2: Implementación de Validaciones

**Objetivo:** Implementar validaciones en los endpoints para asegurar la integridad de los datos.

**Tiempo estimado:** 4 horas

**Instrucciones:**

- Agregar validaciones en los endpoints para asegurar que los productos tengan nombre, precio y stock válidos.
- Manejar errores de validación de manera centralizada.

**Entregable:** Código que implementa las validaciones y manejo de errores en los endpoints.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza middlewares para centralizar las validaciones.
- Considera cómo comunicar los errores al cliente.

</details>

### Fase 3: Pruebas Unitarias

**Objetivo:** Escribir pruebas unitarias para los endpoints implementados.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Implementa p6 y haz que el controlador consuma su contrato mediante el puerto ProductPresenter.
- Escribe pruebas Jest para p1-p6 sustituyendo puertos y clientes por dobles; no levantes un servidor HTTP ni uses una fuente de datos real.
- Incluye caminos exitosos y errores de validación, producto inexistente, indisponibilidad y mapeo, verificando también que no se filtren campos internos.

**Entregable:** Suite Jest de pruebas unitarias para las piezas del catálogo y mapper de representación pública que hace verificable el contrato de respuesta.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza mocks para simular la respuesta de los endpoints.
- Asegúrate de cubrir todos los casos de éxito y error.

</details>

### Fase 4: Refactorización y Optimización

**Objetivo:** Refactorizar y optimizar el código implementado.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Mueve a p7 cualquier filtrado, orden o paginación que permanezca en ProductCatalogService o InMemoryProductRepository; conserva el servicio como orquestador de puertos.
- Conserva rutas, parámetros, códigos de estado y cuerpos de respuesta, eliminando duplicación y evitando mutaciones del arreglo de productos.
- Ejecuta la suite completa y agrega regresiones para páginas fuera de rango, paginación inválida, rangos de precio inválidos y estabilidad entre páginas.

**Entregable:** Refactor del catálogo con ProductQueryEngine como responsable único del filtrado, orden determinista y paginación, respaldado por pruebas de regresión.

<details>
<summary>Pistas de conocimiento</summary>

- Busca patrones de diseño que puedan aplicarse.
- Considera el impacto en el rendimiento de las optimizaciones.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué son los endpoints REST y cuál es su propósito en este sistema?
- **paraQueSirve**: ¿Para qué sirven las validaciones en los endpoints y cómo se implementan?
- **comoSeUsa**: ¿Cómo se usan las pruebas unitarias para verificar el funcionamiento de los endpoints?
- **erroresComunes**: ¿Cuáles son los errores comunes que pueden ocurrir en los endpoints y cómo se manejan?
- **queDecisionesImplica**: ¿Qué decisiones implica la refactorización y optimización del código?

## Criterios de Evaluacion

- Definición de endpoints REST para el catálogo de productos.
- Implementación de validaciones en los endpoints.
- Manejo centralizado de errores en los endpoints.
- Escritura de pruebas unitarias para los endpoints.
- Refactorización y optimización del código implementado.

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Definición de Endpoints | Orquestación de casos de uso mediante puertos | `src/application/services/product-catalog-service.ts:ProductCatalogService` | El contrato documenta GET /products y GET /products/:productId, incluidos parámetros, respuestas y códigos 200, 400, 404, 503 y 500.; Las rutas registradas coinciden con el contrato y delegan en puertos, sin acceder directamente a la fuente de datos.; Un producto inexistente no produce una respuesta exitosa y una falla de la fuente no devuelve datos parciales ni detalles internos. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Definición de Endpoints | Diseño de endpoints Express y delegación HTTP | `src/infrastructure/http/controllers/products-controller.ts:ProductsController` | El contrato documenta GET /products y GET /products/:productId, incluidos parámetros, respuestas y códigos 200, 400, 404, 503 y 500.; Las rutas registradas coinciden con el contrato y delegan en puertos, sin acceder directamente a la fuente de datos.; Un producto inexistente no produce una respuesta exitosa y una falla de la fuente no devuelve datos parciales ni detalles internos. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Definición de Endpoints | Adaptación de una fuente de datos al dominio | `src/infrastructure/persistence/in-memory-product-repository.ts:InMemoryProductRepository` | El contrato documenta GET /products y GET /products/:productId, incluidos parámetros, respuestas y códigos 200, 400, 404, 503 y 500.; Las rutas registradas coinciden con el contrato y delegan en puertos, sin acceder directamente a la fuente de datos.; Un producto inexistente no produce una respuesta exitosa y una falla de la fuente no devuelve datos parciales ni detalles internos. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f2 — Implementación de Validaciones | Validación y normalización de entradas HTTP | `src/application/validation/product-request-validator.ts:ProductRequestValidator` | Toda consulta o identificador inválido recibe una respuesta 400 con errores asociados a campos y no invoca el caso de uso.; Los errores de validación, producto inexistente, indisponibilidad y fallos desconocidos se serializan desde un único middleware con estados 400, 404, 503 y 500 respectivamente.; Una respuesta 500 no contiene stack traces, mensajes internos ni información de la fuente de datos.; Si la respuesta HTTP ya comenzó, el middleware delega el error sin intentar escribir una segunda respuesta. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Implementación de Validaciones | Mapeo centralizado y seguro de errores HTTP | `src/infrastructure/http/middleware/http-error-handler.ts:httpErrorHandler` | Toda consulta o identificador inválido recibe una respuesta 400 con errores asociados a campos y no invoca el caso de uso.; Los errores de validación, producto inexistente, indisponibilidad y fallos desconocidos se serializan desde un único middleware con estados 400, 404, 503 y 500 respectivamente.; Una respuesta 500 no contiene stack traces, mensajes internos ni información de la fuente de datos.; Si la respuesta HTTP ya comenzó, el middleware delega el error sin intentar escribir una segunda respuesta. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f3 — Pruebas Unitarias | Diseño de contratos de respuesta comprobables | `src/application/presenters/product-response-mapper.ts:ProductResponseMapper` | La suite Jest de p1-p6 termina en verde y ejercita respuestas exitosas y los errores ValidationError, PRODUCT_NOT_FOUND, CATALOG_UNAVAILABLE y PRODUCT_MAPPING_ERROR.; Los dobles verifican que una entrada inválida no invoca el caso de uso y que una falla del repositorio no produce una página parcial.; Las pruebas del mapper comprueban el contrato público y la ausencia de los campos internos cost y supplier.; Las pruebas se ejecutan de forma aislada, sin servidor HTTP ni fuente de datos real. | `src/acceptance/f3.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |
| f4 — Refactorización y Optimización | Refactorización de reglas de consulta y paginación determinista | — | Las rutas, códigos de estado y representaciones públicas permanecen iguales después de extraer ProductQueryEngine.; ProductCatalogService delega la consulta en el puerto CatalogQuery y no conserva reglas de filtrado ni paginación.; La paginación es determinista, no repite productos entre páginas consecutivas y conserva los metadatos cuando la página solicitada está fuera de rango.; La ejecución no muta el catálogo de entrada y la suite Jest completa permanece en verde. | — | — |

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

## Verificacion

El proyecto esta listo para trabajar cuando este comando corre sin errores:

```bash
npm install --no-audit --no-fund && npm run build
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*
