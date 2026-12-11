# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Construcción de Endpoints REST para Catálogo de Productos**.

| | |
|---|---|
| Tema | Construccion de APIs REST con Express |
| Nivel | advanced-l2 |
| Chapter | Backend |
| Especialidad | Node |
| Stack | TypeScript 5.7 / Express 4 |
| Patron arquitectonico | arquitectura hexagonal ligera por capas, con puertos de dominio, casos de uso en aplicación y adaptadores HTTP y de persistencia en infraestructura |
| Tiempo estimado | 12 horas |

## Receta del stack

Esqueleto obligatorio:

- `package.json y tsconfig.json en la raiz`
- `src/main.ts como bootstrap`
- `src/domain con entidades y puertos`
- `src/application con casos de uso`
- `src/infrastructure con repositorios y controller`
- `Express como framework (vinculante: no mezcles otro framework del mismo ecosistema)`

Trampas conocidas:

- No inventes versiones de npm. Usa rango con caret (`^5.7.2`) sobre una version que exista, o deja que el paquete la resuelva. Una version inexistente (ej. `@types/react-router-dom@6.19.0`) hace fallar `npm install` con ETARGET y el proyecto no instala.
- Los paquetes `@types/*` solo hacen falta para librerias que no traen sus propios tipos. React Router, NestJS y Prisma ya los traen: agregar `@types/` de esos rompe o sobra.
- El `tsconfig.json` es obligatorio: sin el, `tsc` no sabe que compilar.

Dependencias:

- @types/supertest 7.2.1
- express 4.22.3
- @types/express 4.17.25
- @types/node 22.20.5
- typescript 5.7.3
- jest 29.7.0
- ts-jest 29.2.5
- @types/jest 29.5.14

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Corre `npm install --no-audit --no-fund && npm run build` y mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `npm install --no-audit --no-fund && npm run build` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 1 — Definición de Endpoints**: Contrato HTTP de los endpoints de lectura del catálogo, acompañado del esqueleto ejecutable que registra las rutas y delega en puertos.
- **Fase 2 — Implementación de Validaciones**: Código que implementa las validaciones y manejo de errores en los endpoints.
- **Fase 3 — Pruebas Unitarias**: Suite Jest de pruebas unitarias para las piezas del catálogo y mapper de representación pública que hace verificable el contrato de respuesta.
- **Fase 4 — Refactorización y Optimización**: Refactor del catálogo con ProductQueryEngine como responsable único del filtrado, orden determinista y paginación, respaldado por pruebas de regresión.

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `src/application/services/product-catalog-service.ts` — La pieza p1 (Orquestación de casos de uso mediante puertos, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/http/controllers/products-controller.ts` — La pieza p2 (Diseño de endpoints Express y delegación HTTP, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/persistence/in-memory-product-repository.ts` — La pieza p3 (Adaptación de una fuente de datos al dominio, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/application/validation/product-request-validator.ts` — La pieza p4 (Validación y normalización de entradas HTTP, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/http/middleware/http-error-handler.ts` — La pieza p5 (Mapeo centralizado y seguro de errores HTTP, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/application/presenters/product-response-mapper.ts` — La pieza p6 (Diseño de contratos de respuesta comprobables, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/persistence/product-data-source.ts` — absorbida: fuga de la pieza p3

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

## Pruebas de aceptacion y ubicacion de la logica

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

La logica de cada pieza va en su archivo; no la muevas a otro.

## Lo que falta y tenes que completar

### 1. Referencias colgando (1)

Salieron de un analisis estatico del codigo que SI esta en el repo. Cada una rompe la compilacion:

- [ ] `src/domain/models/product-view.ts` — `CatalogPage.map`
      Se invoca `map` sobre `CatalogPage`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.

### Presentes (31)

- `package.json`
- `tsconfig.json`
- `src/domain/models/product.ts`
- `src/domain/models/product-query.ts`
- `src/domain/models/catalog-page.ts`
- `src/domain/models/product-view.ts`
- `src/domain/errors/application-error.ts`
- `src/domain/errors/validation-error.ts`
- `src/application/services/product-catalog-service.ts`
- `src/infrastructure/http/controllers/products-controller.ts`
- `src/infrastructure/persistence/in-memory-product-repository.ts`
- `src/application/validation/product-request-validator.ts`
- `src/infrastructure/http/middleware/http-error-handler.ts`
- `src/application/presenters/product-response-mapper.ts`
- `src/acceptance/f1.test.ts`
- `src/acceptance/f2.test.ts`
- `src/acceptance/f3.test.ts`
- `src/domain/errors/invalid-query-error.ts`
- `src/domain/errors/product-mapping-error.ts`
- `src/domain/ports/product-repository.ts`
- `src/domain/ports/catalog-query.ts`
- `src/domain/ports/product-catalog.ts`
- `src/domain/ports/request-validator.ts`
- `src/domain/ports/product-presenter.ts`
- `src/application/services/product-query-engine.ts`
- `src/infrastructure/persistence/product-record.ts`
- `src/infrastructure/persistence/product-data-source.ts`
- `src/infrastructure/persistence/in-memory-product-data-source.ts`
- `src/app.ts`
- `src/main.ts`
- `src/server.ts`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `src` (presente)
- `src/__tests__` (ausente)
- `src/application/presenters` (presente)
- `src/application/services` (presente)
- `src/application/validation` (presente)
- `src/domain/errors` (presente)
- `src/domain/models` (presente)
- `src/domain/ports` (presente)
- `src/infrastructure/http/controllers` (presente)
- `src/infrastructure/http/middleware` (presente)
- `src/infrastructure/persistence` (presente)

## Verificacion

```bash
npm install --no-audit --no-fund && npm run build
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- El patron es **arquitectura hexagonal ligera por capas, con puertos de dominio, casos de uso en aplicación y adaptadores HTTP y de persistencia en infraestructura**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2
- Brecha que el reto ataca: Construir endpoints REST con validacion y manejo de errores
- Mision: Exponer el catalogo de productos

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*
