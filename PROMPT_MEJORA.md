# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `src/application/services/product-catalog-service.ts` — La pieza p1 (Orquestación de casos de uso mediante puertos, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/http/controllers/products-controller.ts` — La pieza p2 (Diseño de endpoints Express y delegación HTTP, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/persistence/in-memory-product-repository.ts` — La pieza p3 (Adaptación de una fuente de datos al dominio, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/application/validation/product-request-validator.ts` — La pieza p4 (Validación y normalización de entradas HTTP, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/http/middleware/http-error-handler.ts` — La pieza p5 (Mapeo centralizado y seguro de errores HTTP, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/application/presenters/product-response-mapper.ts` — La pieza p6 (Diseño de contratos de respuesta comprobables, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/persistence/product-data-source.ts` — absorbida: fuga de la pieza p3

## Lo que le falta a este proyecto

Esto NO lo tenes que adivinar: salio de comparar el proyecto contra la arquitectura declarada del reto y de un analisis estatico del codigo. Completalo TODO.

### Referencias colgando en el codigo que si esta

Cada una rompe la compilacion:

- `src/domain/models/product-view.ts` — `CatalogPage.map`: Se invoca `map` sobre `CatalogPage`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.

## Como saber que terminaste

```bash
npm install --no-audit --no-fund && npm run build
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2

### Brecha de conocimiento
Construir endpoints REST con validacion y manejo de errores

### Misión / candidato
Exponer el catalogo de productos

### Reto
- Tema: Construccion de APIs REST con Express
- Seniority: advanced-l2
- Tipo: practical
- Título: Construcción de Endpoints REST para Catálogo de Productos
- Tiempo estimado: 12 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Definición de Endpoints — objetivo: Definir los endpoints necesarios para exponer el catálogo de productos. — entregable (NO resolver): Contrato HTTP de los endpoints de lectura del catálogo, acompañado del esqueleto ejecutable que registra las rutas y delega en puertos.
- Fase 2: Implementación de Validaciones — objetivo: Implementar validaciones en los endpoints para asegurar la integridad de los datos. — entregable (NO resolver): Código que implementa las validaciones y manejo de errores en los endpoints.
- Fase 3: Pruebas Unitarias — objetivo: Escribir pruebas unitarias para los endpoints implementados. — entregable (NO resolver): Suite Jest de pruebas unitarias para las piezas del catálogo y mapper de representación pública que hace verificable el contrato de respuesta.
- Fase 4: Refactorización y Optimización — objetivo: Refactorizar y optimizar el código implementado. — entregable (NO resolver): Refactor del catálogo con ProductQueryEngine como responsable único del filtrado, orden determinista y paginación, respaldado por pruebas de regresión.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: package.json ===
{
  "name": "reto-express",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "jest"
  },
  "dependencies": {
    "@types/supertest": "7.2.1",
    "express": "4.22.3"
  },
  "devDependencies": {
    "@types/express": "4.17.25",
    "@types/node": "22.20.5",
    "typescript": "5.7.3",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "@types/jest": "29.5.14"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  }
}

// === ARCHIVO: tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.test.ts",
    "src/**/*.spec.ts"
  ]
}

// === ARCHIVO: src/domain/models/product.ts ===
export interface ProductProps {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
  description?: string;
  cost?: number;
  supplier?: string;
}

export type ProductData = ProductProps;

function requiredText(value: string, field: string): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new TypeError(`El campo ${field} debe ser un texto no vacío.`);
  }

  return value.trim();
}

function optionalText(value: string | undefined): string | undefined {
  if (value === undefined) {
    return undefined;
  }

  const normalized = value.trim();
  return normalized.length > 0 ? normalized : undefined;
}

function finiteNonNegative(value: number, field: string): number {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
    throw new RangeError(`El campo ${field} debe ser un número finito no negativo.`);
  }

  return value;
}

function nonNegativeInteger(value: number, field: string): number {
  const normalized = finiteNonNegative(value, field);

  if (!Number.isInteger(normalized)) {
    throw new RangeError(`El campo ${field} debe ser un entero.`);
  }

  return normalized;
}

/**
 * Entidad interna del catálogo. Los campos cost y supplier existen para
 * procesos internos y no forman parte de ninguna representación pública.
 */
export class Product {
  readonly id: string;
  readonly name: string;
  readonly price: number;
  readonly stock: number;
  readonly category: string;
  readonly description?: string;
  readonly cost: number;
  readonly supplier: string;

  constructor(props: ProductProps) {
    if (!props || typeof props !== 'object') {
      throw new TypeError('El producto requiere un objeto de propiedades.');
    }

    this.id = requiredText(props.id, 'id');
    this.name = requiredText(props.name, 'name');
    this.price = finiteNonNegative(props.price, 'price');
    this.stock = nonNegativeInteger(props.stock, 'stock');
    this.category = requiredText(props.category, 'category');
    this.description = optionalText(props.description);
    this.cost =
      props.cost === undefined
        ? 0
        : finiteNonNegative(props.cost, 'cost');
    this.supplier =
      props.supplier === undefined ? '' : props.supplier.trim();
  }

  static create(props: ProductProps): Product {
    return new Product(props);
  }

  get isAvailable(): boolean {
    return this.stock > 0;
  }

  get inventoryValue(): number {
    return this.price * this.stock;
  }

  toPrimitives(): ProductProps {
    return {
      id: this.id,
      name: this.name,
      price: this.price,
      stock: this.stock,
      category: this.category,
      ...(this.description !== undefined
        ? { description: this.description }
        : {}),
      cost: this.cost,
      supplier: this.supplier,
    };
  }
}

// === ARCHIVO: src/domain/models/product-query.ts ===
export type ProductSortField = 'name' | 'price' | 'stock';
export type ProductSortOrder = 'asc' | 'desc';
export type SortDirection = ProductSortOrder;

export interface ProductQueryCriteria {
  page?: number;
  pageSize?: number;
  category?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: ProductSortField;
  sortOrder?: ProductSortOrder;
}

export type ProductQueryInput = ProductQueryCriteria;

const SORT_FIELDS: readonly ProductSortField[] = ['name', 'price', 'stock'];
const SORT_ORDERS: readonly ProductSortOrder[] = ['asc', 'desc'];

function normalizeOptionalText(value: string | undefined): string | undefined {
  if (value === undefined) {
    return undefined;
  }

  const normalized = value.trim();
  return normalized.length > 0 ? normalized : undefined;
}

function positiveInteger(value: number, field: string): number {
  if (!Number.isInteger(value) || value < 1) {
    throw new RangeError(`${field} debe ser un entero mayor o igual que 1.`);
  }

  return value;
}

function nonNegativePrice(value: number, field: string): number {
  if (!Number.isFinite(value) || value < 0) {
    throw new RangeError(`${field} debe ser un número finito no negativo.`);
  }

  return value;
}

/**
 * Criterio de consulta inmutable para el catálogo. Los valores de paginación
 * y orden ya llegan normalizados para que el motor no tenga que reinterpretarlos.
 */
export class ProductQuery {
  readonly page: number;
  readonly pageSize: number;
  readonly category?: string;
  readonly search?: string;
  readonly minPrice?: number;
  readonly maxPrice?: number;
  readonly sortBy: ProductSortField;
  readonly sortOrder: ProductSortOrder;

  constructor(criteria: ProductQueryCriteria = {}) {
    const source = criteria ?? {};
    const page = source.page ?? 1;
    const pageSize = source.pageSize ?? 20;
    const sortBy = source.sortBy ?? 'name';
    const sortOrder = source.sortOrder ?? 'asc';

    this.page = positiveInteger(page, 'page');
    this.pageSize = positiveInteger(pageSize, 'pageSize');

    if (this.pageSize > 100) {
      throw new RangeError('pageSize no puede ser mayor que 100.');
    }

    if (!SORT_FIELDS.includes(sortBy)) {
      throw new RangeError('sortBy debe ser name, price o stock.');
    }

    if (!SORT_ORDERS.includes(sortOrder)) {
      throw new RangeError('sortOrder debe ser asc o desc.');
    }

    if (source.minPrice !== undefined) {
      nonNegativePrice(source.minPrice, 'minPrice');
    }

    if (source.maxPrice !== undefined) {
      nonNegativePrice(source.maxPrice, 'maxPrice');
    }

    if (
      source.minPrice !== undefined &&
      source.maxPrice !== undefined &&
      source.minPrice > source.maxPrice
    ) {
      throw new RangeError('minPrice no puede ser mayor que maxPrice.');
    }

    this.category = normalizeOptionalText(source.category);
    this.search = normalizeOptionalText(source.search);
    this.minPrice = source.minPrice;
    this.maxPrice = source.maxPrice;
    this.sortBy = sortBy;
    this.sortOrder = sortOrder;
  }

  static from(criteria: ProductQueryCriteria = {}): ProductQuery {
    return new ProductQuery(criteria);
  }

  get offset(): number {
    return (this.page - 1) * this.pageSize;
  }

  get limit(): number {
    return this.pageSize;
  }

  get hasFilters(): boolean {
    return (
      this.category !== undefined ||
      this.search !== undefined ||
      this.minPrice !== undefined ||
      this.maxPrice !== undefined
    );
  }

  toPrimitives(): ProductQueryCriteria {
    return {
      page: this.page,
      pageSize: this.pageSize,
      ...(this.category !== undefined ? { category: this.category } : {}),
      ...(this.search !== undefined ? { search: this.search } : {}),
      ...(this.minPrice !== undefined ? { minPrice: this.minPrice } : {}),
      ...(this.maxPrice !== undefined ? { maxPrice: this.maxPrice } : {}),
      sortBy: this.sortBy,
      sortOrder: this.sortOrder,
    };
  }
}

// === ARCHIVO: src/domain/models/catalog-page.ts ===
import { Product } from './product';

export interface CatalogPageProps {
  products?: readonly Product[];
  items?: readonly Product[];
  page: number;
  pageSize: number;
  total: number;
  totalPages?: number;
}

function positiveInteger(value: number, field: string): number {
  if (!Number.isInteger(value) || value < 1) {
    throw new RangeError(`${field} debe ser un entero mayor o igual que 1.`);
  }

  return value;
}

function nonNegativeInteger(value: number, field: string): number {
  if (!Number.isInteger(value) || value < 0) {
    throw new RangeError(`${field} debe ser un entero no negativo.`);
  }

  return value;
}

/**
 * Resultado paginado del dominio. La cantidad total de páginas se deriva de
 * total y pageSize para evitar metadatos contradictorios en páginas vacías.
 */
export class CatalogPage {
  readonly products: readonly Product[];
  readonly page: number;
  readonly pageSize: number;
  readonly total: number;
  readonly totalPages: number;

  constructor(props: CatalogPageProps);
  constructor(
    products: readonly Product[],
    page: number,
    pageSize: number,
    total: number,
    totalPages?: number,
  );
  constructor(
    propsOrProducts: CatalogPageProps | readonly Product[],
    page?: number,
    pageSize?: number,
    total?: number,
    _totalPages?: number,
  ) {
    let sourceProducts: readonly Product[];
    let resolvedPage: number;
    let resolvedPageSize: number;
    let resolvedTotal: number;

    if (Array.isArray(propsOrProducts)) {
      sourceProducts = propsOrProducts;
      resolvedPage = page as number;
      resolvedPageSize = pageSize as number;
      resolvedTotal = total as number;
    } else {
      const props = propsOrProducts as CatalogPageProps;
      sourceProducts = props.products ?? props.items ?? [];
      resolvedPage = props.page;
      resolvedPageSize = props.pageSize;
      resolvedTotal = props.total;
    }

    this.page = positiveInteger(resolvedPage, 'page');
    this.pageSize = positiveInteger(resolvedPageSize, 'pageSize');
    this.total = nonNegativeInteger(resolvedTotal, 'total');
    this.products = Object.freeze([...sourceProducts]);
    this.totalPages =
      this.total === 0 ? 0 : Math.ceil(this.total / this.pageSize);
  }

  get items(): readonly Product[] {
    return this.products;
  }

  get isEmpty(): boolean {
    return this.products.length === 0;
  }

  get hasProducts(): boolean {
    return this.products.length > 0;
  }

  map<T>(mapper: (product: Product, index: number) => T): T[] {
    return this.products.map((product, index) => mapper(product, index));
  }

  toPrimitives(): Required<Omit<CatalogPageProps, 'items'>> {
    return {
      products: [...this.products],
      page: this.page,
      pageSize: this.pageSize,
      total: this.total,
      totalPages: this.totalPages,
    };
  }
}

// === ARCHIVO: src/domain/models/product-view.ts ===
import { CatalogPage } from './catalog-page';
import { Product } from './product';
import type { FieldError } from '../errors/application-error';

export type { FieldError };

export interface ProductSummaryResponse {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
}

export interface ProductDetailResponse extends ProductSummaryResponse {
  description?: string;
}

export interface ProductCollectionResponse {
  items: ProductSummaryResponse[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface ErrorBody {
  code: string;
  message: string;
  fields?: FieldError[];
}

export interface ErrorResponse {
  error: ErrorBody;
}

export interface HealthResponse {
  status: string;
}

export type ProductSummary = ProductSummaryResponse;
export type ProductDetail = ProductDetailResponse;
export type ProductCollection = ProductCollectionResponse;

export const PRODUCT_SUMMARY_FIELDS = [
  'id',
  'name',
  'price',
  'stock',
  'category',
] as const satisfies readonly (keyof ProductSummaryResponse)[];

export const PRODUCT_DETAIL_FIELDS = [
  ...PRODUCT_SUMMARY_FIELDS,
  'description',
] as const satisfies readonly (keyof ProductDetailResponse)[];

/**
 * Las proyecciones copian únicamente campos autorizados. Nunca se propaga el
 * objeto Product completo para evitar exponer cost, supplier u otros datos internos.
 */
export function toProductSummary(product: Product): ProductSummaryResponse {
  return {
    id: product.id,
    name: product.name,
    price: product.price,
    stock: product.stock,
    category: product.category,
  };
}

export function toProductDetail(product: Product): ProductDetailResponse {
  const detail: ProductDetailResponse = toProductSummary(product);

  if (product.description !== undefined) {
    detail.description = product.description;
  }

  return detail;
}

export function toProductCollection(
  page: CatalogPage,
): ProductCollectionResponse;
export function toProductCollection(
  products: readonly Product[],
  page: number,
  pageSize: number,
  total: number,
  totalPages?: number,
): ProductCollectionResponse;
export function toProductCollection(
  source: CatalogPage | readonly Product[],
  page?: number,
  pageSize?: number,
  total?: number,
  totalPages?: number,
): ProductCollectionResponse {
  if (Array.isArray(source)) {
    if (
      page === undefined ||
      pageSize === undefined ||
      total === undefined
    ) {
      throw new TypeError(
        'La colección requiere productos y metadatos de paginación.',
      );
    }

    return {
      items: source.map((product) => toProductSummary(product)),
      page,
      pageSize,
      total,
      totalPages:
        totalPages ?? (total === 0 ? 0 : Math.ceil(total / pageSize)),
    };
  }

  const catalogPage = source as CatalogPage;

  return {
    items: catalogPage.products.map((product) => toProductSummary(product)),
    page: catalogPage.page,
    pageSize: catalogPage.pageSize,
    total: catalogPage.total,
    totalPages: catalogPage.totalPages,
  };
}

export const mapProductToSummary = toProductSummary;
export const mapProductToDetail = toProductDetail;
export const mapCatalogPageToCollection = toProductCollection;

// === ARCHIVO: src/domain/errors/application-error.ts ===
export interface FieldError {
  field: string;
  message: string;
}

export interface ApplicationErrorOptions {
  cause?: unknown;
  details?: unknown;
  statusCode?: number;
  expose?: boolean;
}

export interface PublicErrorBody {
  code: string;
  message: string;
  fields?: FieldError[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isApplicationErrorOptions(
  value: unknown,
): value is ApplicationErrorOptions {
  if (!isRecord(value)) {
    return false;
  }

  return (
    'cause' in value ||
    'details' in value ||
    'statusCode' in value ||
    'expose' in value
  );
}

function isFieldError(value: unknown): value is FieldError {
  return (
    isRecord(value) &&
    typeof value.field === 'string' &&
    typeof value.message === 'string'
  );
}

function normalizeFields(value: unknown): FieldError[] {
  const candidates = Array.isArray(value)
    ? value
    : isRecord(value) && Array.isArray(value.fields)
      ? value.fields
      : [];

  return candidates
    .filter(isFieldError)
    .map((fieldError) => ({
      field: fieldError.field.trim(),
      message: fieldError.message.trim(),
    }))
    .filter(
      (fieldError) =>
        fieldError.field.length > 0 && fieldError.message.length > 0,
    );
}

/**
 * Error base con un mensaje seguro para consumidores. La causa original queda
 * disponible para diagnóstico, pero jamás se incluye en la serialización pública.
 */
export class ApplicationError extends Error {
  readonly code: string;
  readonly details?: unknown;
  readonly statusCode?: number;
  readonly httpStatus?: number;
  readonly expose: boolean;
  readonly originalCause?: unknown;

  constructor(
    code: string,
    message: string,
    options?: ApplicationErrorOptions,
  );
  constructor(
    code: string,
    message: string,
    details?: unknown,
    cause?: unknown,
  );
  constructor(
    code: string,
    message: string,
    optionsOrDetails?: unknown,
    possibleCause?: unknown,
  ) {
    const normalizedCode =
      typeof code === 'string' && code.trim().length > 0
        ? code.trim().toUpperCase()
        : 'APPLICATION_ERROR';
    const safeMessage =
      typeof message === 'string' && message.trim().length > 0
        ? message.trim()
        : 'No fue posible completar la operación solicitada.';

    let details: unknown;
    let cause = possibleCause;
    let statusCode: number | undefined;
    let expose = true;

    if (isApplicationErrorOptions(optionsOrDetails)) {
      details = optionsOrDetails.details;
      cause = optionsOrDetails.cause ?? possibleCause;
      statusCode = optionsOrDetails.statusCode;
      expose = optionsOrDetails.expose ?? true;
    } else if (typeof optionsOrDetails === 'number') {
      statusCode = optionsOrDetails;
    } else {
      details = optionsOrDetails;
    }

    super(
      safeMessage,
      cause !== undefined ? { cause } : undefined,
    );

    this.name = new.target.name;
    this.code = normalizedCode;
    this.details = details;
    this.statusCode = statusCode ?? 500;
    this.httpStatus = this.statusCode;
    this.expose = expose;
    this.originalCause = cause;

    Object.setPrototypeOf(this, new.target.prototype);

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, new.target);
    }
  }

  getPublicFields(): FieldError[] {
    return normalizeFields(this.details);
  }

  toPublicError(): PublicErrorBody {
    const fields = this.getPublicFields();

    return {
      code: this.code,
      message: this.expose
        ? this.message
        : 'No fue posible completar la operación solicitada.',
      ...(fields.length > 0 ? { fields } : {}),
    };
  }

  toJSON(): { error: PublicErrorBody } {
    return { error: this.toPublicError() };
  }
}

// === ARCHIVO: src/domain/errors/validation-error.ts ===
import {
  ApplicationError,
  FieldError,
} from './application-error';

export const VALIDATION_ERROR_CODE = 'VALIDATION_ERROR';
export const DEFAULT_VALIDATION_MESSAGE =
  'La solicitud contiene uno o más parámetros inválidos.';

export type ValidationFieldError = FieldError;

function normalizeFieldErrors(
  errors: readonly FieldError[] | undefined,
): FieldError[] {
  if (!Array.isArray(errors)) {
    return [];
  }

  return errors.reduce<FieldError[]>((accumulated, current) => {
    if (
      !current ||
      typeof current.field !== 'string' ||
      typeof current.message !== 'string'
    ) {
      return accumulated;
    }

    const field = current.field.trim();
    const message = current.message.trim();

    if (field.length > 0 && message.length > 0) {
      accumulated.push({ field, message });
    }

    return accumulated;
  }, []);
}

/**
 * Error de entrada que conserva todos los problemas encontrados durante una
 * misma validación para que el cliente pueda corregirlos en una sola iteración.
 */
export class ValidationError extends ApplicationError {
  readonly fields: FieldError[];

  constructor();
  constructor(
    fieldErrors: readonly FieldError[],
    message?: string,
  );
  constructor(
    message: string,
    fieldErrors?: readonly FieldError[],
  );
  constructor(
    first?: string | readonly FieldError[],
    second?: string | readonly FieldError[],
  ) {
    const rawFields =
      typeof first === 'string'
        ? Array.isArray(second)
          ? second
          : []
        : Array.isArray(first)
          ? first
          : [];
    const message =
      typeof first === 'string'
        ? first
        : typeof second === 'string'
          ? second
          : DEFAULT_VALIDATION_MESSAGE;
    const fields = normalizeFieldErrors(rawFields);

    super(VALIDATION_ERROR_CODE, message, {
      statusCode: 400,
      details: fields,
      expose: true,
    });

    this.fields = fields;
  }

  get errorCount(): number {
    return this.fields.length;
  }

  get hasErrors(): boolean {
    return this.fields.length > 0;
  }

  addField(field: string, message: string): this;
  addField(fieldError: FieldError): this;
  addField(
    fieldOrError: string | FieldError,
    message?: string,
  ): this {
    const candidate: FieldError =
      typeof fieldOrError === 'string'
        ? { field: fieldOrError, message: message ?? '' }
        : fieldOrError;
    const normalized = normalizeFieldErrors([candidate]);

    if (normalized.length > 0) {
      this.fields.push(normalized[0]);
    }

    return this;
  }

  getFieldErrors(): FieldError[] {
    return this.fields.map((fieldError) => ({ ...fieldError }));
  }
}

// === ARCHIVO: src/application/services/product-catalog-service.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ApplicationError } from '../../domain/errors/application-error';
import type { CatalogPage } from '../../domain/models/catalog-page';
import type { Product } from '../../domain/models/product';
import type { ProductQuery } from '../../domain/models/product-query';
import type { CatalogQuery } from '../../domain/ports/catalog-query';
import type { ProductCatalog } from '../../domain/ports/product-catalog';
import type { ProductRepository } from '../../domain/ports/product-repository';

const CATALOG_QUERY_METHODS = [
  'execute',
  'query',
  'run',
  'apply',
  'search',
  'paginate',
  'filter',
  'list',
] as const;

type CatalogQueryInvoker = (
  products: readonly Product[],
  query: ProductQuery,
) => CatalogPage | Promise<CatalogPage>;

export class ProductCatalogService implements ProductCatalog {
  constructor(
    private readonly productRepository: ProductRepository,
    private readonly catalogQuery: CatalogQuery,
  ) {}

  async listProducts(query: ProductQuery): Promise<CatalogPage> {
    throw new Error('TODO(reto): listProducts');
  }

  async getProductById(id: string): Promise<Product> {
    throw new Error('TODO(reto): getProductById');
  }

  private resolveCatalogQuery(): CatalogQueryInvoker | null {
    throw new Error('TODO(reto): resolveCatalogQuery');
  }
}

// === ARCHIVO: src/infrastructure/http/controllers/products-controller.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { NextFunction, Request, Response, Router } from 'express';
import type { CatalogPage } from '../../../domain/models/catalog-page';
import type { Product } from '../../../domain/models/product';
import { ProductQuery } from '../../../domain/models/product-query';
import type {
  ProductCollectionResponse,
  ProductDetailResponse,
} from '../../../domain/models/product-view';
import type { ProductCatalog } from '../../../domain/ports/product-catalog';
import type { ProductPresenter } from '../../../domain/ports/product-presenter';
import type { RequestValidator } from '../../../domain/ports/request-validator';

const LIST_VALIDATION_METHODS = [
  'validateListQuery',
  'validateQuery',
  'validateListRequest',
  'validateProductsQuery',
  'validateCollectionQuery',
  'validate',
  'parseListQuery',
  'normalizeListQuery',
] as const;

const PRODUCT_ID_VALIDATION_METHODS = [
  'validateProductId',
  'validateId',
  'validateProductParam',
  'validateProductIdParam',
  'validateParams',
  'parseProductId',
  'normalizeProductId',
  'validate',
] as const;

const COLLECTION_PRESENTER_METHODS = [
  'toCollectionResponse',
  'presentCollection',
  'mapCollection',
  'toCollection',
  'collectionToResponse',
  'mapPage',
  'toResponse',
  'present',
  'map',
] as const;

const DETAIL_PRESENTER_METHODS = [
  'toDetailResponse',
  'presentDetail',
  'mapDetail',
  'toProductDetail',
  'presentProduct',
  'mapProduct',
  'toDetail',
  'toResponse',
  'present',
  'map',
] as const;

type ValidatorInvoker = (input: unknown) => unknown;
type PresenterInvoker = (value: unknown) => unknown;

export class ProductsController {
  constructor(
    private readonly catalog: ProductCatalog,
    private readonly requestValidator: RequestValidator,
    private readonly presenter: ProductPresenter,
  ) {}

  registerRoutes(router: Router): void {
    router.get('/products', (req, res, next) => {
      throw new Error('TODO(reto): get');
    });
    router.get('/products/:productId', (req, res, next) => {
      throw new Error('TODO(reto): get');
    });
  }

  async list(req: Request, res: Response, next: NextFunction): Promise<void> {
    throw new Error('TODO(reto): list');
  }

  async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    throw new Error('TODO(reto): getById');
  }

  private async validateListQuery(input: unknown): Promise<ProductQuery> {
    throw new Error('TODO(reto): validateListQuery');
  }

  private async validateProductId(input: unknown): Promise<string> {
    throw new Error('TODO(reto): validateProductId');
  }

  private resolveValidator(methodNames: readonly string[]): ValidatorInvoker | null {
    throw new Error('TODO(reto): resolveValidator');
  }

  private async presentCollection(page: CatalogPage): Promise<ProductCollectionResponse> {
    throw new Error('TODO(reto): presentCollection');
  }

  private async presentDetail(product: Product): Promise<ProductDetailResponse> {
    throw new Error('TODO(reto): presentDetail');
  }

  private resolvePresenter(methodNames: readonly string[]): PresenterInvoker | null {
    throw new Error('TODO(reto): resolvePresenter');
  }
}

// === ARCHIVO: src/infrastructure/persistence/in-memory-product-repository.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ApplicationError } from '../../domain/errors/application-error';
import { Product } from '../../domain/models/product';
import type { ProductProps } from '../../domain/models/product';
import type { ProductRepository } from '../../domain/ports/product-repository';
import type { ProductDataSource } from './product-data-source';
import type { ProductRecord } from './product-record';

const CATALOG_UNAVAILABLE_CODE = 'CATALOG_UNAVAILABLE';

const COLLECTION_READ_METHODS = [
  'list',
  'findAll',
  'getAll',
  'readAll',
  'readProducts',
  'fetchProducts',
  'fetchAll',
  'getProducts',
  'loadProducts',
  'loadAll',
] as const;

const ITEM_READ_METHODS = [
  'findById',
  'getById',
  'readById',
  'readProductById',
  'fetchById',
  'fetchProductById',
  'getProductById',
  'findRecordById',
] as const;

type SourceReader = (...args: unknown[]) => unknown;

export class InMemoryProductRepository implements ProductRepository {
  constructor(private readonly dataSource: ProductDataSource) {}

  async list(): Promise<Product[]> {
    throw new Error('TODO(reto): list');
  }

  async findById(id: string): Promise<Product | null> {
    throw new Error('TODO(reto): findById');
  }

  private async readAllRecords(): Promise<ProductRecord[]> {
    throw new Error('TODO(reto): readAllRecords');
  }

  private async readRecordById(id: string): Promise<ProductRecord | null> {
    throw new Error('TODO(reto): readRecordById');
  }

  private resolveReader(methodNames: readonly string[]): SourceReader | null {
    throw new Error('TODO(reto): resolveReader');
  }

  private toProduct(record: ProductRecord): Product {
    const source = record as unknown as Record<string, unknown>;
    const props: ProductProps = {
      id: readRequiredString(source, ['id', 'productId']),
      name: readRequiredString(source, ['name', 'productName']),
      price: readRequiredNumber(source, ['price', 'unitPrice']),
      stock: readRequiredNumber(source, ['stock', 'quantity', 'availableStock']),
      category: readRequiredString(source, ['category', 'categoryName']),
      description: readOptionalString(source, ['description']),
      cost: readOptionalNumber(source, ['cost']),
      supplier: readOptionalString(source, ['supplier']),
    };

    return Product.create(props);
  }

  private toCatalogUnavailable(error: unknown): ApplicationError {
    throw new Error('TODO(reto): toCatalogUnavailable');
  }
}

function readRequiredString(source: Record<string, unknown>, keys: readonly string[]): string {
  for (const key of keys) {
    const value = source[key];

    if (typeof value === 'string' && value.trim().length > 0) {
      return value;
    }
  }

  throw new Error('El registro de producto no contiene el campo obligatorio ' + keys[0] + '.');
}

function readRequiredNumber(source: Record<string, unknown>, keys: readonly string[]): number {
  for (const key of keys) {
    const value = source[key];

    if (typeof value === 'number' && Number.isFinite(value)) {
      return value;
    }
  }

  throw new Error('El registro de producto no contiene el campo numérico ' + keys[0] + '.');
}

function readOptionalString(
  source: Record<string, unknown>,
  keys: readonly string[],
): string | undefined {
  for (const key of keys) {
    if (!(key in source)) {
      continue;
    }

    const value = source[key];

    if (value === undefined || value === null) {
      return undefined;
    }

    if (typeof value !== 'string') {
      throw new Error('El campo ' + key + ' del registro no es texto.');
    }

    return value;
  }

  return undefined;
}

function readOptionalNumber(
  source: Record<string, unknown>,
  keys: readonly string[],
): number | undefined {
  for (const key of keys) {
    if (!(key in source)) {
      continue;
    }

    const value = source[key];

    if (value === undefined || value === null) {
      return undefined;
    }

    if (typeof value !== 'number' || !Number.isFinite(value)) {
      throw new Error('El campo ' + key + ' del registro no es numérico.');
    }

    return value;
  }

  return undefined;
}

// === ARCHIVO: src/application/validation/product-request-validator.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { FieldError } from '../../domain/errors/application-error';
import { ValidationError } from '../../domain/errors/validation-error';
import {
  ProductQuery,
  ProductQueryCriteria,
  ProductSortField,
  ProductSortOrder,
} from '../../domain/models/product-query';
import { RequestValidator } from '../../domain/ports/request-validator';

const DEFAULT_PAGE = 1;
const DEFAULT_PAGE_SIZE = 20;
const MAX_PAGE_SIZE = 100;
const MAX_PRODUCT_ID_LENGTH = 64;

const SORT_FIELDS: readonly ProductSortField[] = ['name', 'price', 'stock'];
const SORT_ORDERS: readonly ProductSortOrder[] = ['asc', 'desc'];

interface NumericRule {
  integer: boolean;
  min: number;
  max?: number;
}

// Validador de aplicación: normaliza entradas sin conocer Request, Response ni Express.
export class ProductRequestValidator implements RequestValidator {
  validateListQuery(raw: Record<string, unknown>): ProductQuery {
    throw new Error('TODO(reto): validateListQuery');
  }

  validateProductId(raw: unknown): string {
    throw new Error('TODO(reto): validateProductId');
  }

  private parseNumber(
    value: unknown,
    field: string,
    errors: FieldError[],
    rule: NumericRule,
  ): number | undefined {
    throw new Error('TODO(reto): parseNumber');
  }

  private parseOptionalText(
    value: unknown,
    field: string,
    errors: FieldError[],
  ): string | undefined {
    throw new Error('TODO(reto): parseOptionalText');
  }

  private parseSortField(
    value: unknown,
    errors: FieldError[],
  ): ProductSortField | undefined {
    throw new Error('TODO(reto): parseSortField');
  }

  private parseSortOrder(
    value: unknown,
    errors: FieldError[],
  ): ProductSortOrder | undefined {
    throw new Error('TODO(reto): parseSortOrder');
  }

  private numericMessage(field: string, rule: NumericRule): string {
    throw new Error('TODO(reto): numericMessage');
  }

  private productIdError(message: string): ValidationError {
    throw new Error('TODO(reto): productIdError');
  }

  private createValidationError(errors: FieldError[], message: string): ValidationError {
    throw new Error('TODO(reto): createValidationError');
  }

  private isRecord(value: unknown): value is Record<string, unknown> {
    throw new Error('TODO(reto): isRecord');
  }
}

export default ProductRequestValidator;

// === ARCHIVO: src/infrastructure/http/middleware/http-error-handler.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { NextFunction, Request, Response } from 'express';
import {
  ApplicationError,
  FieldError,
} from '../../../domain/errors/application-error';
import { ValidationError } from '../../../domain/errors/validation-error';

const STATUS_BY_CODE: Readonly<Record<string, number>> = {
  VALIDATION_ERROR: 400,
  INVALID_QUERY: 400,
  INVALID_PRODUCT_ID: 400,
  PRODUCT_NOT_FOUND: 404,
  CATALOG_UNAVAILABLE: 503,
};

const PUBLIC_ERROR_CODES = new Set([
  'VALIDATION_ERROR',
  'INVALID_QUERY',
  'INVALID_PRODUCT_ID',
  'PRODUCT_NOT_FOUND',
  'CATALOG_UNAVAILABLE',
]);

interface PublicErrorPayload {
  code: string;
  message: string;
  fields?: FieldError[];
}

interface ErrorState {
  status: number;
  body: PublicErrorPayload;
}

// Único punto de traducción de errores a HTTP; nunca serializa cause, details ni stack.
export function httpErrorHandler(
  error: unknown,
  _req: Request,
  res: Response,
  next: NextFunction,
): void {
  throw new Error('TODO(reto): httpErrorHandler');
}

function fromApplicationError(error: ApplicationError): ErrorState {
  const code = normalizeCode(error.code);
  const status = resolveStatus(error, code);
  const publicMessage = isPublicMessage(error, status, code);
  const body: PublicErrorPayload = {
    code: publicCode(code, status),
    message: publicMessage
      ? safeMessage(error.message, status)
      : genericMessage(status),
  };

  if (status < 500) {
    const fields = readPublicFields(error);
    if (fields.length > 0) {
      body.fields = fields;
    }
  }

  return { status, body };
}

function internalErrorState(): ErrorState {
  return {
    status: 500,
    body: {
      code: 'INTERNAL_ERROR',
      message: 'Error interno del servidor.',
    },
  };
}

function normalizeCode(code: unknown): string {
  return typeof code === 'string' && code.trim().length > 0
    ? code.trim()
    : 'INTERNAL_ERROR';
}

function resolveStatus(error: ApplicationError, code: string): number {
  const statusFromCode = STATUS_BY_CODE[code];

  if (statusFromCode !== undefined) {
    return statusFromCode;
  }

  for (const candidate of [error.statusCode, error.httpStatus]) {
    if (
      typeof candidate === 'number' &&
      Number.isInteger(candidate) &&
      candidate >= 400 &&
      candidate <= 599
    ) {
      return candidate;
    }
  }

  return 500;
}

function isPublicMessage(
  error: ApplicationError,
  status: number,
  code: string,
): boolean {
  if (PUBLIC_ERROR_CODES.has(code)) {
    return true;
  }

  if (status >= 400 && status < 500) {
    return error.expose === true;
  }

  return false;
}

function publicCode(code: string, status: number): string {
  if (status >= 500 && !PUBLIC_ERROR_CODES.has(code)) {
    return status === 503 ? 'SERVICE_UNAVAILABLE' : 'INTERNAL_ERROR';
  }

  return code;
}

function safeMessage(message: string, status: number): string {
  return typeof message === 'string' && message.trim().length > 0
    ? message
    : genericMessage(status);
}

function genericMessage(status: number): string {
  if (status === 400) {
    return 'La solicitud no es válida.';
  }
  if (status === 404) {
    return 'Recurso no encontrado.';
  }
  if (status === 503) {
    return 'Servicio no disponible.';
  }
  return 'Error interno del servidor.';
}

function readPublicFields(error: ApplicationError): FieldError[] {
  if (error instanceof ValidationError) {
    return sanitizeFields(error.fields);
  }

  try {
    return sanitizeFields(error.getPublicFields());
  } catch {
    return [];
  }
}

function sanitizeFields(value: unknown): FieldError[] {
  if (!Array.isArray(value)) {
    return [];
  }

  const fields: FieldError[] = [];

  for (const entry of value) {
    if (typeof entry !== 'object' || entry === null) {
      continue;
    }

    const candidate = entry as Record<string, unknown>;

    if (
      typeof candidate.field === 'string' &&
      typeof candidate.message === 'string'
    ) {
      fields.push({
        field: candidate.field,
        message: candidate.message,
      });
    }
  }

  return fields;
}

export default httpErrorHandler;

// === ARCHIVO: src/application/presenters/product-response-mapper.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ProductMappingError } from '../../domain/errors/product-mapping-error';
import { CatalogPage } from '../../domain/models/catalog-page';
import { Product } from '../../domain/models/product';
import {
  ProductCollection,
  ProductDetail,
  ProductSummary,
} from '../../domain/models/product-view';
import { ProductPresenter } from '../../domain/ports/product-presenter';

// Construye contratos públicos con lista blanca: cost y supplier nunca se copian.
export class ProductResponseMapper implements ProductPresenter {
  toCollection(products: readonly Product[]): ProductSummary[] {
    throw new Error('TODO(reto): toCollection');
  }

  toSummary(product: Product): ProductSummary {
    throw new Error('TODO(reto): toSummary');
  }

  toDetail(product: Product): ProductDetail {
    throw new Error('TODO(reto): toDetail');
  }

  presentCollection(page: CatalogPage | readonly Product[]): ProductCollection {
    throw new Error('TODO(reto): presentCollection');
  }

  presentSummary(product: Product): ProductSummary {
    throw new Error('TODO(reto): presentSummary');
  }

  presentDetail(product: Product): ProductDetail {
    throw new Error('TODO(reto): presentDetail');
  }

  private mapSummary(product: Product, index?: number): ProductSummary {
    throw new Error('TODO(reto): mapSummary');
  }

  private readRequiredText(
    value: unknown,
    field: string,
    context: string,
  ): string {
    throw new Error('TODO(reto): readRequiredText');
  }

  private readPrice(value: unknown, context: string): number {
    throw new Error('TODO(reto): readPrice');
  }

  private readStock(value: unknown, context: string): number {
    throw new Error('TODO(reto): readStock');
  }

  private isRecord(value: unknown): value is Record<string, unknown> {
    throw new Error('TODO(reto): isRecord');
  }
}

export default ProductResponseMapper;

// === ARCHIVO: src/acceptance/f1.test.ts ===
import type { NextFunction, Request, Response, Router } from 'express';
import { ProductCatalogService } from '../application/services/product-catalog-service';
import { ApplicationError } from '../domain/errors/application-error';
import { ValidationError } from '../domain/errors/validation-error';
import { CatalogPage } from '../domain/models/catalog-page';
import { Product } from '../domain/models/product';
import type { ProductProps } from '../domain/models/product';
import { ProductQuery } from '../domain/models/product-query';
import type { ProductCollectionResponse } from '../domain/models/product-view';
import type { CatalogQuery } from '../domain/ports/catalog-query';
import type { ProductCatalog } from '../domain/ports/product-catalog';
import type { ProductPresenter } from '../domain/ports/product-presenter';
import type { ProductRepository } from '../domain/ports/product-repository';
import type { RequestValidator } from '../domain/ports/request-validator';
import { ProductsController } from '../infrastructure/http/controllers/products-controller';
import { InMemoryProductRepository } from '../infrastructure/persistence/in-memory-product-repository';
import type { ProductDataSource } from '../infrastructure/persistence/product-data-source';
import type { ProductRecord } from '../infrastructure/persistence/product-record';

function buildProduct(id: string, overrides: Partial<ProductProps> = {}): Product {
  return Product.create({
    id,
    name: 'Producto ' + id,
    price: 100,
    stock: 5,
    category: 'general',
    ...overrides,
  });
}

async function captureError(action: () => Promise<unknown>): Promise<unknown> {
  try {
    await action();
  } catch (error) {
    return error;
  }

  throw new Error('Se esperaba que la operación rechazara.');
}

function buildController(
  catalog: ProductCatalog,
  validator: RequestValidator,
  presenter: ProductPresenter,
): ProductsController {
  return new ProductsController(catalog, validator, presenter);
}

function buildResponse(): { status: jest.Mock; json: jest.Mock } {
  const response = { status: jest.fn(), json: jest.fn() };
  response.status.mockReturnValue(response);
  return response;
}

describe('ProductCatalogService', () => {
  it('Lista mediante los puertos del catálogo', async () => {
    const products = [buildProduct('p-1'), buildProduct('p-2')];
    const query = ProductQuery.from({ page: 1, pageSize: 10 });
    const page = new CatalogPage({ products, page: 1, pageSize: 10, total: 2 });
    const repository = {
      list: jest.fn().mockResolvedValue(products),
      findById: jest.fn(),
    };
    const catalogQuery = { execute: jest.fn().mockReturnValue(page) };
    const service = new ProductCatalogService(
      repository as unknown as ProductRepository,
      catalogQuery as unknown as CatalogQuery,
    );

    const result = await service.listProducts(query);

    expect(result).toBe(page);
    expect(repository.list).toHaveBeenCalledTimes(1);
    expect(catalogQuery.execute).toHaveBeenCalledTimes(1);
    expect(catalogQuery.execute).toHaveBeenCalledWith(products, query);
  });

  it('Recupera un producto existente', async () => {
    const product = buildProduct('p-1');
    const repository = {
      list: jest.fn(),
      findById: jest.fn().mockResolvedValue(product),
    };
    const catalogQuery = { execute: jest.fn() };
    const service = new ProductCatalogService(
      repository as unknown as ProductRepository,
      catalogQuery as unknown as CatalogQuery,
    );

    const result = await service.getProductById('p-1');

    expect(result).toBe(product);
    expect(repository.findById).toHaveBeenCalledWith('p-1');
    expect(catalogQuery.execute).not.toHaveBeenCalled();
  });

  it('Informa producto inexistente', async () => {
    const repository = {
      list: jest.fn(),
      findById: jest.fn().mockResolvedValue(null),
    };
    const catalogQuery = { execute: jest.fn() };
    const service = new ProductCatalogService(
      repository as unknown as ProductRepository,
      catalogQuery as unknown as CatalogQuery,
    );

    const error = await captureError(() => service.getProductById('missing'));

    expect(error).toBeInstanceOf(ApplicationError);
    expect((error as ApplicationError).code).toBe('PRODUCT_NOT_FOUND');
    expect(catalogQuery.execute).not.toHaveBeenCalled();
  });

  it('No oculta la indisponibilidad del repositorio', async () => {
    const failure = new ApplicationError('CATALOG_UNAVAILABLE', 'Fuente de catálogo caída.', {
      cause: new Error('conexión rechazada'),
    });
    const repository = {
      list: jest.fn().mockRejectedValue(failure),
      findById: jest.fn(),
    };
    const catalogQuery = { execute: jest.fn() };
    const service = new ProductCatalogService(
      repository as unknown as ProductRepository,
      catalogQuery as unknown as CatalogQuery,
    );

    const error = await captureError(() =>
      service.listProducts(ProductQuery.from({ page: 1, pageSize: 20 })),
    );

    expect(error).toBe(failure);
    expect(catalogQuery.execute).not.toHaveBeenCalled();
  });
});

describe('ProductsController', () => {
  it('Registra solo las rutas de lectura', () => {
    const controller = buildController(
      { listProducts: jest.fn(), getProductById: jest.fn() } as unknown as ProductCatalog,
      { validateListQuery: jest.fn(), validateProductId: jest.fn() } as unknown as RequestValidator,
      { toCollectionResponse: jest.fn(), toDetailResponse: jest.fn() } as unknown as ProductPresenter,
    );
    const router = {
      get: jest.fn(),
      post: jest.fn(),
      put: jest.fn(),
      patch: jest.fn(),
      delete: jest.fn(),
    };

    controller.registerRoutes(router as unknown as Router);

    expect(router.get).toHaveBeenCalledTimes(2);
    expect(router.get.mock.calls[0][0]).toBe('/products');
    expect(router.get.mock.calls[1][0]).toBe('/products/:productId');
    expect(typeof router.get.mock.calls[0][1]).toBe('function');
    expect(typeof router.get.mock.calls[1][1]).toBe('function');
    expect(router.post).not.toHaveBeenCalled();
    expect(router.put).not.toHaveBeenCalled();
    expect(router.patch).not.toHaveBeenCalled();
    expect(router.delete).not.toHaveBeenCalled();
  });

  it('Responde el catálogo con estado 200', async () => {
    const query = ProductQuery.from({ page: 2, pageSize: 10 });
    const page = new CatalogPage({
      products: [buildProduct('p-1')],
      page: 2,
      pageSize: 10,
      total: 1,
    });
    const body: ProductCollectionResponse = {
      items: [{ id: 'p-1', name: 'Producto p-1', price: 100, stock: 5, category: 'general' }],
      page: 2,
      pageSize: 10,
      total: 1,
      totalPages: 1,
    };
    const catalog = {
      listProducts: jest.fn().mockResolvedValue(page),
      getProductById: jest.fn(),
    };
    const validator = {
      validateListQuery: jest.fn().mockReturnValue(query),
      validateProductId: jest.fn(),
    };
    const presenter = {
      toCollectionResponse: jest.fn().mockReturnValue(body),
      toDetailResponse: jest.fn(),
    };
    const controller = buildController(
      catalog as unknown as ProductCatalog,
      validator as unknown as RequestValidator,
      presenter as unknown as ProductPresenter,
    );
    const req = { query: { page: '2', pageSize: '10' } } as unknown as Request;
    const res = buildResponse();
    const next = jest.fn();

    await controller.list(req, res as unknown as Response, next as unknown as NextFunction);

    expect(validator.validateListQuery).toHaveBeenCalledWith(req.query);
    expect(validator.validateListQuery.mock.invocationCallOrder[0]).toBeLessThan(
      catalog.listProducts.mock.invocationCallOrder[0],
    );
    expect(catalog.listProducts).toHaveBeenCalledWith(query);
    expect(presenter.toCollectionResponse).toHaveBeenCalledWith(page);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(body);
    expect(next).not.toHaveBeenCalled();
  });

  it('La entrada inválida no ejecuta el caso de uso', async () => {
    const failure = new ValidationError([
      { field: 'page', message: 'page debe ser un entero positivo' },
    ]);
    const catalog = { listProducts: jest.fn(), getProductById: jest.fn() };
    const validator = {
      validateListQuery: jest.fn().mockImplementation(() => {
        throw failure;
      }),
      validateProductId: jest.fn().mockImplementation(() => {
        throw failure;
      }),
    };
    const presenter = {
      toCollectionResponse: jest.fn(),
      toDetailResponse: jest.fn(),
    };
    const controller = buildController(
      catalog as unknown as ProductCatalog,
      validator as unknown as RequestValidator,
      presenter as unknown as ProductPresenter,
    );
    const listResponse = buildResponse();
    const listNext = jest.fn();

    await controller.list(
      { query: { page: '-1' } } as unknown as Request,
      listResponse as unknown as Response,
      listNext as unknown as NextFunction,
    );

    expect(listNext).toHaveBeenCalledTimes(1);
    expect(listNext).toHaveBeenCalledWith(failure);
    expect(catalog.listProducts).not.toHaveBeenCalled();
    expect(presenter.toCollectionResponse).not.toHaveBeenCalled();
    expect(listResponse.status).not.toHaveBeenCalled();
    expect(listResponse.json).not.toHaveBeenCalled();

    const detailResponse = buildResponse();
    const detailNext = jest.fn();

    await controller.getById(
      { params: { productId: '' } } as unknown as Request,
      detailResponse as unknown as Response,
      detailNext as unknown as NextFunction,
    );

    expect(detailNext).toHaveBeenCalledTimes(1);
    expect(detailNext).toHaveBeenCalledWith(failure);
    expect(catalog.getProductById).not.toHaveBeenCalled();
    expect(presenter.toDetailResponse).not.toHaveBeenCalled();
    expect(detailResponse.status).not.toHaveBeenCalled();
  });
});

describe('InMemoryProductRepository', () => {
  const records = [
    {
      id: 'p-1',
      name: 'Teclado',
      price: 120,
      stock: 4,
      category: 'perifericos',
      description: 'Teclado mecánico',
      cost: 70,
      supplier: 'Acme',
    },
    {
      id: 'p-2',
      name: 'Mouse',
      price: 60,
      stock: 10,
      category: 'perifericos',
      description: 'Mouse inalámbrico',
      cost: 30,
      supplier: 'Acme',
    },
  ];

  it('Adapta los registros de la fuente', async () => {
    const dataSource = {
      findAll: jest.fn().mockResolvedValue(records),
      findById: jest.fn(),
    };
    const repository = new InMemoryProductRepository(
      dataSource as unknown as ProductDataSource,
    );

    const result = await repository.list();

    expect(dataSource.findAll).toHaveBeenCalledTimes(1);
    expect(result).toHaveLength(2);
    expect(result[0]).toBeInstanceOf(Product);
    expect(result[0]).not.toBe(records[0]);
    expect(result[0].toPrimitives()).toMatchObject({
      id: 'p-1',
      name: 'Teclado',
      price: 120,
      stock: 4,
      category: 'perifericos',
    });
    expect(result[1].toPrimitives()).toMatchObject({ id: 'p-2', name: 'Mouse' });
  });

  it('Devuelve null si el producto no existe', async () => {
    const dataSource = {
      findAll: jest.fn(),
      findById: jest.fn().mockResolvedValue(null),
    };
    const repository = new InMemoryProductRepository(
      dataSource as unknown as ProductDataSource,
    );

    const result = await repository.findById('missing');

    expect(result).toBeNull();
    expect(dataSource.findById).toHaveBeenCalledWith('missing');
  });

  it('Traduce fallas de la fuente', async () => {
    const lowLevelError = new Error('connect ECONNREFUSED password=secret');
    const dataSource = {
      findAll: jest.fn().mockRejectedValue(lowLevelError),
      findById: jest.fn().mockRejectedValue(lowLevelError),
    };
    const repository = new InMemoryProductRepository(
      dataSource as unknown as ProductDataSource,
    );

    const listError = await captureError(() => repository.list());

    expect(listError).toBeInstanceOf(ApplicationError);
    expect((listError as ApplicationError).code).toBe('CATALOG_UNAVAILABLE');
    const listCause =
      (listError as ApplicationError).originalCause ??
      (listError as { cause?: unknown }).cause;
    expect(listCause).toBe(lowLevelError);
    expect((listError as ApplicationError).message).not.toContain('secret');

    const findError = await captureError(() => repository.findById('p-1'));

    expect(findError).toBeInstanceOf(ApplicationError);
    expect((findError as ApplicationError).code).toBe('CATALOG_UNAVAILABLE');
    const findCause =
      (findError as ApplicationError).originalCause ??
      (findError as { cause?: unknown }).cause;
    expect(findCause).toBe(lowLevelError);
  });
});

// === ARCHIVO: src/acceptance/f2.test.ts ===
import type { NextFunction, Request, Response } from 'express';
import { ProductRequestValidator } from '../application/validation/product-request-validator';
import { httpErrorHandler } from '../infrastructure/http/middleware/http-error-handler';
import { ApplicationError } from '../domain/errors/application-error';
import type { FieldError } from '../domain/errors/application-error';
import { ValidationError } from '../domain/errors/validation-error';
import type { ErrorResponse } from '../domain/models/product-view';

function capture(action: () => unknown): unknown {
  try {
    action();
  } catch (error) {
    return error;
  }

  throw new Error('Se esperaba que la operación lanzara un error.');
}

function asValidationError(error: unknown): ValidationError {
  expect(error).toBeInstanceOf(ValidationError);
  return error as ValidationError;
}

function createResponse(headersSent = false): {
  response: Response;
  status: jest.Mock;
  json: jest.Mock;
} {
  const response = {
    headersSent,
    status: jest.fn(),
    json: jest.fn(),
  };

  response.status.mockReturnValue(response);
  response.json.mockReturnValue(response);

  return {
    response: response as unknown as Response,
    status: response.status,
    json: response.json,
  };
}

describe('ProductRequestValidator', () => {
  const validator = new ProductRequestValidator();

  it('Aplica valores por defecto a la consulta vacía', () => {
    const query = validator.validateListQuery({});

    expect(query.page).toBe(1);
    expect(query.pageSize).toBe(20);
  });

  it('Normaliza una consulta válida', () => {
    const query = validator.validateListQuery({
      page: '2',
      pageSize: '10',
      category: '  Periféricos  ',
      search: '  teclado  ',
      minPrice: '15.5',
      maxPrice: '99.9',
      sortBy: 'price',
      sortOrder: 'desc',
    });

    expect(query.page).toBe(2);
    expect(query.pageSize).toBe(10);
    expect(query.category).toBe('Periféricos');
    expect(query.search).toBe('teclado');
    expect(query.minPrice).toBe(15.5);
    expect(query.maxPrice).toBe(99.9);
    expect(query.sortBy).toBe('price');
    expect(query.sortOrder).toBe('desc');
  });

  it('Rechaza paginación inválida', () => {
    const error = asValidationError(
      capture(() =>
        validator.validateListQuery({ page: '0', pageSize: '101' }),
      ),
    );

    expect(error.code).toBe('VALIDATION_ERROR');
    expect(error.fields).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ field: 'page' }),
        expect.objectContaining({ field: 'pageSize' }),
      ]),
    );
  });

  it('Rechaza un rango de precios invertido', () => {
    const error = asValidationError(
      capture(() =>
        validator.validateListQuery({ minPrice: '50', maxPrice: '10' }),
      ),
    );

    expect(error.fields).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ field: 'maxPrice' }),
      ]),
    );
  });

  it('Rechaza identificadores vacíos', () => {
    for (const value of ['   ', 'a'.repeat(65)]) {
      const error = asValidationError(
        capture(() => validator.validateProductId(value)),
      );

      expect(error.fields).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ field: 'productId' }),
        ]),
      );
    }

    expect(validator.validateProductId('  prod-123  ')).toBe('prod-123');
  });
});

describe('httpErrorHandler', () => {
  const request = {} as Request;

  it('Serializa errores de validación como 400', () => {
    const fields: FieldError[] = [
      { field: 'page', message: 'La página debe ser mayor o igual que 1.' },
    ];
    const error = new ValidationError(
      fields,
      'La solicitud contiene parámetros inválidos.',
    );
    const { response, status, json } = createResponse();
    const next = jest.fn() as unknown as NextFunction;

    httpErrorHandler(error, request, response, next);

    expect(status).toHaveBeenCalledWith(400);
    expect(next).not.toHaveBeenCalled();

    const body = json.mock.calls[0][0] as ErrorResponse;
    expect(body.error.code).toBe('VALIDATION_ERROR');
    expect(body.error.message).toBe(error.message);
    expect(body.error.fields).toEqual(fields);
    expect(body.error).not.toHaveProperty('stack');
  });

  it('Serializa producto inexistente como 404', () => {
    const error = new ApplicationError(
      'PRODUCT_NOT_FOUND',
      'Producto no encontrado.',
    );
    const { response, status, json } = createResponse();
    const next = jest.fn() as unknown as NextFunction;

    httpErrorHandler(error, request, response, next);

    expect(status).toHaveBeenCalledWith(404);
    const body = json.mock.calls[0][0] as ErrorResponse;
    expect(body.error.code).toBe('PRODUCT_NOT_FOUND');
    expect(JSON.stringify(body)).not.toContain('stack');
  });

  it('Serializa indisponibilidad como 503', () => {
    const secret = 'postgres://usuario:clave@servidor/catalogo';
    const error = new ApplicationError(
      'CATALOG_UNAVAILABLE',
      'El catálogo no está disponible.',
      { cause: new Error(secret) },
    );
    const { response, status, json } = createResponse();
    const next = jest.fn() as unknown as NextFunction;

    httpErrorHandler(error, request, response, next);

    expect(status).toHaveBeenCalledWith(503);
    const body = json.mock.calls[0][0] as ErrorResponse;
    const serialized = JSON.stringify(body);

    expect(body.error.code).toBe('CATALOG_UNAVAILABLE');
    expect(serialized).not.toContain(secret);
    expect(serialized).not.toContain('cause');
    expect(serialized).not.toContain('stack');
  });

  it('Oculta errores desconocidos detrás de 500', () => {
    const secret = 'cadena de conexión sensible';
    const error = new Error(secret);
    const { response, status, json } = createResponse();
    const next = jest.fn() as unknown as NextFunction;

    httpErrorHandler(error, request, response, next);

    expect(status).toHaveBeenCalledWith(500);
    const body = json.mock.calls[0][0] as ErrorResponse;
    const serialized = JSON.stringify(body);

    expect(body.error.code).toBe('INTERNAL_ERROR');
    expect(body.error.message).toBe('Error interno del servidor.');
    expect(serialized).not.toContain(secret);
    expect(serialized).not.toContain('stack');
  });

  it('Delega cuando la respuesta ya comenzó', () => {
    const error = new Error('La respuesta se interrumpió.');
    const { response, status, json } = createResponse(true);
    const next = jest.fn() as unknown as NextFunction;

    httpErrorHandler(error, request, response, next);

    expect(next).toHaveBeenCalledWith(error);
    expect(status).not.toHaveBeenCalled();
    expect(json).not.toHaveBeenCalled();
  });
});

// === ARCHIVO: src/acceptance/f3.test.ts ===
import { Product, ProductProps } from '../domain/models/product';
import { ProductDetail, ProductSummary } from '../domain/models/product-view';
import { ProductMappingError } from '../domain/errors/product-mapping-error';
import { ProductResponseMapper } from '../application/presenters/product-response-mapper';

const VALID_PRODUCT_PROPS: ProductProps = {
  id: 'prod-001',
  name: 'Monitor 24 pulgadas',
  price: 899000,
  stock: 12,
  category: 'monitores',
  description: 'Monitor LED con panel IPS y resolución Full HD.',
  cost: 610000,
  supplier: 'Distribuidora Interna S.A.',
};

const PUBLIC_SUMMARY_FIELDS = ['category', 'id', 'name', 'price', 'stock'];

function createValidProduct(overrides: Partial<ProductProps> = {}): Product {
  return Product.create({ ...VALID_PRODUCT_PROPS, ...overrides });
}

function captureMappingError(action: () => unknown): ProductMappingError {
  try {
    action();
  } catch (error) {
    expect(error).toBeInstanceOf(ProductMappingError);
    return error as ProductMappingError;
  }
  throw new Error('Se esperaba que el mapper lanzara ProductMappingError.');
}

function safeStringify(value: unknown): string {
  try {
    return JSON.stringify(value) ?? '';
  } catch {
    return '';
  }
}

function errorFingerprint(error: ProductMappingError): string {
  const details = (error as unknown as { details?: unknown }).details;
  return `${error.message} ${safeStringify(error)} ${safeStringify(details)}`;
}

describe('Fase 3 · ProductResponseMapper', () => {
  it('La colección pública omite campos internos', () => {
    const mapper = new ProductResponseMapper();
    const storedProduct = createValidProduct();
    const plainProductWithInternals = {
      ...createValidProduct({ id: 'prod-002', name: 'Teclado mecánico' }).toPrimitives(),
      internalNote: 'Dato que jamás debe salir de la API',
      auditTrail: ['creado', 'revisado'],
    } as unknown as Product;

    const collection: ProductSummary[] = mapper.toCollection([
      storedProduct,
      plainProductWithInternals,
    ]);

    expect(collection).toHaveLength(2);
    for (const summary of collection) {
      expect(Object.keys(summary).sort()).toEqual(PUBLIC_SUMMARY_FIELDS);
      expect(summary).not.toHaveProperty('cost');
      expect(summary).not.toHaveProperty('supplier');
      expect(summary).not.toHaveProperty('internalNote');
      expect(summary).not.toHaveProperty('auditTrail');
    }

    const singleSummary = mapper.toSummary(storedProduct);
    expect(Object.keys(singleSummary).sort()).toEqual(PUBLIC_SUMMARY_FIELDS);
    expect(safeStringify(singleSummary)).not.toContain('Distribuidora Interna');
    expect(safeStringify(singleSummary)).not.toContain('610000');
  });

  it('El detalle conserva los datos públicos', () => {
    const mapper = new ProductResponseMapper();
    const product = createValidProduct();

    const detail: ProductDetail = mapper.toDetail(product);

    expect(detail).toEqual({
      id: 'prod-001',
      name: 'Monitor 24 pulgadas',
      price: 899000,
      stock: 12,
      category: 'monitores',
      description: 'Monitor LED con panel IPS y resolución Full HD.',
    });
    expect(detail).not.toHaveProperty('cost');
    expect(detail).not.toHaveProperty('supplier');
  });

  it('Un producto nulo produce error de mapeo', () => {
    const mapper = new ProductResponseMapper();

    for (const invalidInput of [null, undefined]) {
      const error = captureMappingError(() =>
        mapper.toDetail(invalidInput as unknown as Product),
      );
      expect(error.code).toBe('PRODUCT_MAPPING_ERROR');
    }
  });

  it('Un elemento inválido invalida la colección', () => {
    const mapper = new ProductResponseMapper();
    const validProduct = createValidProduct();
    const productWithoutIdentifier = {
      id: undefined,
      name: 'Producto sin identificador',
      price: 120000,
      stock: 3,
      category: 'varios',
      cost: 50000,
      supplier: 'Proveedor oculto',
    } as unknown as Product;

    const error = captureMappingError(() =>
      mapper.toCollection([validProduct, productWithoutIdentifier]),
    );

    expect(error.code).toBe('PRODUCT_MAPPING_ERROR');
    expect(errorFingerprint(error)).toMatch(/(?:^|\D)1(?:\D|$)/);
  });
});

// === ARCHIVO: src/domain/errors/invalid-query-error.ts ===
import { ApplicationError, ApplicationErrorOptions } from './application-error';

/**
 * Código estable para consultas que violan las invariantes internas del dominio.
 */
export const INVALID_QUERY_CODE = 'INVALID_QUERY';

export const DEFAULT_INVALID_QUERY_MESSAGE =
  'La consulta del catálogo viola una invariante del dominio.';

/**
 * Opciones específicas de una consulta inválida. Las violaciones describen,
 * en lenguaje del dominio, qué regla de filtrado, orden o paginación se rompió.
 */
export interface InvalidQueryErrorOptions extends ApplicationErrorOptions {
  violations?: readonly string[];
}

interface NormalizedInvalidQueryArguments {
  violations: string[];
  details?: unknown;
  cause?: unknown;
  statusCode?: number;
  expose?: boolean;
}

/**
 * Error de aplicación para consultas que llegan al dominio en un estado que
 * no debería ser posible: páginas fuera de rango interno, precios invertidos,
 * criterios de orden desconocidos o combinaciones de filtros contradictorias.
 *
 * No reemplaza a la validación de entrada HTTP: esa capa produce errores por
 * campo. Este error protege las invariantes que solo el dominio puede garantizar
 * y mantiene un código estable para que el adaptador HTTP lo traduzca a 400.
 */
export class InvalidQueryError extends ApplicationError {
  readonly violations: readonly string[];

  constructor();
  constructor(message: string, options?: InvalidQueryErrorOptions);
  constructor(message: string, violations?: readonly string[], cause?: unknown);
  constructor(
    message: string = DEFAULT_INVALID_QUERY_MESSAGE,
    optionsOrViolations?: unknown,
    possibleCause?: unknown,
  ) {
    const normalized = normalizeInvalidQueryArguments(optionsOrViolations, possibleCause);

    super(INVALID_QUERY_CODE, message, {
      cause: normalized.cause,
      details: normalized.details,
      statusCode: normalized.statusCode ?? 400,
      expose: normalized.expose ?? true,
    });

    Object.setPrototypeOf(this, new.target.prototype);
    this.name = 'InvalidQueryError';
    this.violations = normalized.violations;
  }

  /**
   * Construye el error para una página que no cumple la invariante interna.
   */
  static forPage(page: unknown): InvalidQueryError {
    const received = formatValue(page);
    return new InvalidQueryError(`La página ${received} no es válida para la consulta del catálogo.`, [
      `page debe ser un entero mayor o igual que 1; se recibió ${received}.`,
    ]);
  }

  /**
   * Construye el error para un tamaño de página fuera del rango permitido.
   */
  static forPageSize(pageSize: unknown, maximum = 100): InvalidQueryError {
    const received = formatValue(pageSize);
    return new InvalidQueryError(`El tamaño de página ${received} no es válido.`, [
      `pageSize debe ser un entero entre 1 y ${maximum}; se recibió ${received}.`,
    ]);
  }

  /**
   * Construye el error para un rango de precios contradictorio.
   */
  static forPriceRange(minPrice: number, maxPrice: number): InvalidQueryError {
    return new InvalidQueryError('El rango de precios de la consulta es inconsistente.', [
      `minPrice (${minPrice}) no puede ser mayor que maxPrice (${maxPrice}).`,
    ]);
  }

  /**
   * Construye el error para un campo de ordenamiento no soportado por el dominio.
   */
  static forSortField(
    sortBy: unknown,
    allowedFields: readonly string[] = ['name', 'price', 'stock'],
  ): InvalidQueryError {
    const received = formatValue(sortBy);
    return new InvalidQueryError(`El criterio de orden ${received} no está soportado.`, [
      `sortBy debe ser uno de ${allowedFields.join(', ')}; se recibió ${received}.`,
    ]);
  }

  /**
   * Construye el error para una dirección de orden desconocida.
   */
  static forSortOrder(sortOrder: unknown): InvalidQueryError {
    const received = formatValue(sortOrder);
    return new InvalidQueryError(`La dirección de orden ${received} no está soportada.`, [
      `sortOrder debe ser "asc" o "desc"; se recibió ${received}.`,
    ]);
  }

  /**
   * Construye el error para un filtro que rompe una regla del dominio.
   */
  static forFilter(filter: string, reason: string): InvalidQueryError {
    const normalizedFilter = filter.trim().length > 0 ? filter.trim() : 'filter';
    const normalizedReason = reason.trim().length > 0 ? reason.trim() : 'valor no permitido';
    return new InvalidQueryError(`El filtro ${normalizedFilter} no puede aplicarse.`, [
      `${normalizedFilter}: ${normalizedReason}.`,
    ]);
  }

  /**
   * Devuelve la primera violación, útil para registros y diagnósticos.
   */
  get primaryViolation(): string | undefined {
    return this.violations[0];
  }

  hasViolations(): boolean {
    return this.violations.length > 0;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isInvalidQueryOptions(value: unknown): value is InvalidQueryErrorOptions {
  if (!isRecord(value) || Array.isArray(value)) {
    return false;
  }

  return (
    'cause' in value ||
    'details' in value ||
    'statusCode' in value ||
    'expose' in value ||
    'violations' in value
  );
}

function sanitizeViolations(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return [];
  }

  const violations: string[] = [];
  for (const entry of value) {
    if (typeof entry !== 'string') {
      continue;
    }

    const normalized = entry.trim();
    if (normalized.length > 0) {
      violations.push(normalized);
    }
  }

  return violations;
}

function normalizeInvalidQueryArguments(
  optionsOrViolations: unknown,
  possibleCause: unknown,
): NormalizedInvalidQueryArguments {
  if (Array.isArray(optionsOrViolations)) {
    const violations = sanitizeViolations(optionsOrViolations);
    return {
      violations,
      details: violations.length > 0 ? { violations } : undefined,
      cause: possibleCause,
    };
  }

  if (isInvalidQueryOptions(optionsOrViolations)) {
    const violations = sanitizeViolations(optionsOrViolations.violations);
    return {
      violations,
      details:
        optionsOrViolations.details ?? (violations.length > 0 ? { violations } : undefined),
      cause: optionsOrViolations.cause,
      statusCode: optionsOrViolations.statusCode,
      expose: optionsOrViolations.expose,
    };
  }

  return {
    violations: [],
    details: optionsOrViolations,
    cause: possibleCause,
  };
}

function formatValue(value: unknown): string {
  if (typeof value === 'string') {
    return `"${value}"`;
  }

  if (value === undefined) {
    return 'undefined';
  }

  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}

// === ARCHIVO: src/domain/errors/product-mapping-error.ts ===
import { ApplicationError, ApplicationErrorOptions } from './application-error';

/**
 * Código estable para fallos internos al construir el contrato público.
 */
export const PRODUCT_MAPPING_ERROR_CODE = 'PRODUCT_MAPPING_ERROR';

export const DEFAULT_PRODUCT_MAPPING_MESSAGE =
  'No fue posible construir la representación pública del producto.';

/**
 * Contexto opcional que permite diagnosticar el mapeo sin exponer datos
 * internos del producto en la respuesta HTTP.
 */
export interface ProductMappingErrorOptions extends ApplicationErrorOptions {
  context?: string;
  productIndex?: number;
  productId?: string;
}

interface NormalizedProductMappingArguments {
  context?: string;
  productIndex?: number;
  productId?: string;
  details?: unknown;
  cause?: unknown;
  statusCode?: number;
  expose?: boolean;
}

/**
 * Error interno que señala productos nulos o estructuralmente inválidos durante
 * la construcción del contrato público.
 *
 * Es deliberadamente no exponible: un producto corrupto no debe filtrar su
 * estructura, su causa ni su posición al cliente. El adaptador HTTP lo traduce
 * a una respuesta 500 genérica mientras los detalles quedan para observabilidad.
 */
export class ProductMappingError extends ApplicationError {
  readonly context?: string;
  readonly productIndex?: number;
  readonly productId?: string;

  constructor();
  constructor(message: string, options?: ProductMappingErrorOptions);
  constructor(message: string, details?: unknown, cause?: unknown);
  constructor(
    message: string = DEFAULT_PRODUCT_MAPPING_MESSAGE,
    optionsOrDetails?: unknown,
    possibleCause?: unknown,
  ) {
    const normalized = normalizeProductMappingArguments(optionsOrDetails, possibleCause);

    super(PRODUCT_MAPPING_ERROR_CODE, message, {
      cause: normalized.cause,
      details: buildDetails(normalized),
      statusCode: normalized.statusCode ?? 500,
      expose: normalized.expose ?? false,
    });

    Object.setPrototypeOf(this, new.target.prototype);
    this.name = 'ProductMappingError';
    this.context = normalized.context;
    this.productIndex = normalized.productIndex;
    this.productId = normalized.productId;
  }

  /**
   * Producto nulo o ausente donde el contrato exige una instancia del dominio.
   */
  static forNullProduct(context = 'la colección', productIndex?: number): ProductMappingError {
    return new ProductMappingError(`Se recibió un producto nulo en ${context}.`, {
      context,
      productIndex,
      details: { reason: 'PRODUCT_NULL' },
    });
  }

  /**
   * Producto presente pero con una forma que no satisface el contrato público.
   */
  static forInvalidProduct(
    context = 'la colección',
    details?: unknown,
    cause?: unknown,
  ): ProductMappingError {
    return new ProductMappingError(`El producto recibido en ${context} es inválido.`, {
      context,
      details: details ?? { reason: 'PRODUCT_INVALID' },
      cause,
    });
  }

  /**
   * Campo obligatorio ausente, vacío o con un tipo incompatible.
   */
  static forInvalidField(
    field: string,
    expected: string,
    context = 'el producto',
    details?: unknown,
  ): ProductMappingError {
    const normalizedField = field.trim().length > 0 ? field.trim() : 'campo';
    const normalizedExpected = expected.trim().length > 0 ? expected.trim() : 'un valor válido';

    return new ProductMappingError(
      `El campo ${normalizedField} de ${context} no cumple el contrato público.`,
      {
        context,
        details: details ?? {
          reason: 'FIELD_INVALID',
          field: normalizedField,
          expected: normalizedExpected,
        },
      },
    );
  }

  /**
   * Indica si el error conserva información de ubicación para diagnóstico.
   */
  get hasLocation(): boolean {
    return this.context !== undefined || this.productIndex !== undefined || this.productId !== undefined;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isProductMappingOptions(value: unknown): value is ProductMappingErrorOptions {
  if (!isRecord(value) || Array.isArray(value)) {
    return false;
  }

  return (
    'cause' in value ||
    'details' in value ||
    'statusCode' in value ||
    'expose' in value ||
    'context' in value ||
    'productIndex' in value ||
    'productId' in value
  );
}

function normalizeProductMappingArguments(
  optionsOrDetails: unknown,
  possibleCause: unknown,
): NormalizedProductMappingArguments {
  if (isProductMappingOptions(optionsOrDetails)) {
    return {
      context: optionsOrDetails.context,
      productIndex: optionsOrDetails.productIndex,
      productId: optionsOrDetails.productId,
      details: optionsOrDetails.details,
      cause: optionsOrDetails.cause,
      statusCode: optionsOrDetails.statusCode,
      expose: optionsOrDetails.expose,
    };
  }

  return {
    details: optionsOrDetails,
    cause: possibleCause,
  };
}

function buildDetails(normalized: NormalizedProductMappingArguments): unknown {
  const location: Record<string, unknown> = {};

  if (normalized.context !== undefined) {
    location.context = normalized.context;
  }
  if (normalized.productIndex !== undefined) {
    location.productIndex = normalized.productIndex;
  }
  if (normalized.productId !== undefined) {
    location.productId = normalized.productId;
  }

  if (normalized.details === undefined) {
    return Object.keys(location).length > 0 ? location : undefined;
  }

  if (isRecord(normalized.details) && !Array.isArray(normalized.details)) {
    return { ...normalized.details, ...location };
  }

  return Object.keys(location).length > 0
    ? { reason: normalized.details, ...location }
    : normalized.details;
}

// === ARCHIVO: src/domain/ports/product-repository.ts ===
import { Product } from '../models/product';

/**
 * Puerto de salida para recuperar productos sin conocer la fuente de datos.
 *
 * El dominio solo exige dos capacidades: obtener el universo de productos que
 * alimenta las consultas del catálogo y recuperar una instancia por su
 * identificador. Los adaptadores deciden si esa información proviene de memoria,
 * de una base de datos o de un servicio remoto, y traducen sus fallos a errores
 * de aplicación antes de cruzar esta frontera.
 */
export interface ProductRepository {
  /**
   * Recupera todos los productos disponibles para consulta.
   *
   * El orden devuelto no forma parte del contrato: el caso de uso aplica el
   * orden, el filtrado y la paginación sobre esta colección. La implementación
   * debe devolver instancias del dominio, nunca registros de infraestructura.
   */
  list(): Promise<Product[]>;

  /**
   * Busca un producto por su identificador público.
   *
   * Devuelve null cuando el producto no existe, para que la capa de aplicación
   * decida si esa ausencia se convierte en un error de negocio. Los fallos de
   * infraestructura no deben devolverse como null: deben traducirse a un error
   * de aplicación que conserve la causa original.
   */
  findById(id: string): Promise<Product | null>;
}

/**
 * Alias semántico para composición y pruebas que prefieren nombrar el puerto
 * por su rol dentro de la arquitectura hexagonal.
 */
export type ProductRepositoryPort = ProductRepository;

/**
 * Verificación estructural útil en pruebas y adaptadores: confirma que un
 * colaborador satisface el contrato antes de entregarlo al caso de uso.
 */
export function isProductRepository(value: unknown): value is ProductRepository {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  return typeof candidate.list === 'function' && typeof candidate.findById === 'function';
}

// === ARCHIVO: src/domain/ports/catalog-query.ts ===
import { CatalogPage } from '../models/catalog-page';
import { Product } from '../models/product';
import { ProductQuery } from '../models/product-query';

/**
 * Puerto de salida que ejecuta una consulta sobre una colección de productos
 * y devuelve una página del dominio.
 *
 * La operación se declara como capacidad para que el adaptador de aplicación
 * pueda componer el motor como objeto. El servicio de aplicación resuelve la
 * operación disponible y mantiene el dominio libre de detalles del motor.
 */
export interface CatalogQuery {
  execute?(
    products: readonly Product[],
    query: ProductQuery,
  ): CatalogPage | Promise<CatalogPage>;
  query?(
    products: readonly Product[],
    query: ProductQuery,
  ): CatalogPage | Promise<CatalogPage>;
}

// === ARCHIVO: src/domain/ports/product-catalog.ts ===
import { CatalogPage } from '../models/catalog-page';
import { Product } from '../models/product';
import { ProductQuery } from '../models/product-query';

/**
 * Puerto de entrada con los casos de uso de lectura del catálogo.
 *
 * Los adaptadores HTTP dependen de este contrato y nunca de la implementación
 * concreta. Las consultas devuelven objetos del dominio; la presentación y el
 * estado HTTP se resuelven fuera de la capa de aplicación.
 */
export interface ProductCatalog {
  listProducts(query: ProductQuery): Promise<CatalogPage>;
  getProductById(productId: string): Promise<Product>;
}

// === ARCHIVO: src/domain/ports/request-validator.ts ===
import { ProductQuery } from '../models/product-query';

/**
 * Puerto de validación para transformar entradas HTTP desconocidas en
 * consultas tipadas o identificadores válidos.
 *
 * Las implementaciones normalizan los valores, acumulan errores por campo y
 * lanzan un error de validación antes de que el caso de uso sea invocado.
 */
export interface RequestValidator {
  validateListQuery(raw: Record<string, unknown>): ProductQuery;
  validateProductId(raw: unknown): string;
}

// === ARCHIVO: src/domain/ports/product-presenter.ts ===
import type { CatalogPage } from '../models/catalog-page';
import type { Product } from '../models/product';
import type {
  ProductCollection,
  ProductDetail,
  ProductSummary,
} from '../models/product-view';

/**
 * Puerto de presentación del catálogo.
 *
 * Define la frontera entre la aplicación y cualquier adaptador que necesite
 * serializar productos. La aplicación entrega objetos del dominio y recibe
 * contratos públicos ya proyectados, sin conocer Express ni detalles de
 * transporte. Las implementaciones concretas viven en la capa de aplicación
 * o infraestructura y son las responsables de aplicar la lista blanca de
 * campos: cost, supplier y cualquier otro dato interno nunca forman parte
 * de estas respuestas.
 */
export interface ProductPresenter {
  /**
   * Construye la representación pública de una colección paginada.
   * Acepta tanto una página del dominio como una colección simple para
   * mantener el contrato tolerante a pruebas y adaptadores.
   */
  presentCollection(page: CatalogPage | readonly Product[]): ProductCollection;

  /**
   * Construye el detalle público de un producto individual.
   */
  presentDetail(product: Product): ProductDetail;

  /**
   * Proyecta una colección de productos a resúmenes públicos.
   */
  toCollection(products: readonly Product[]): ProductSummary[];

  /**
   * Proyecta un producto a su resumen público.
   */
  toSummary(product: Product): ProductSummary;

  /**
   * Proyecta un producto a su detalle público.
   */
  toDetail(product: Product): ProductDetail;
}

/**
 * Alias semántico para la composición: el puerto se inyecta como
 * dependencia y los adaptadores lo implementan sin exponer su mecánica.
 */
export type ProductPresenterPort = ProductPresenter;

// === ARCHIVO: src/application/services/product-query-engine.ts ===
import type { CatalogQuery } from '../../domain/ports/catalog-query';
import { InvalidQueryError } from '../../domain/errors/invalid-query-error';
import { CatalogPage } from '../../domain/models/catalog-page';
import type { Product } from '../../domain/models/product';
import {
  ProductQuery,
  type ProductQueryCriteria,
  type ProductSortField,
  type ProductSortOrder,
} from '../../domain/models/product-query';

type QueryInput = ProductQuery | ProductQueryCriteria;
type QueryArguments = readonly Product[] | QueryInput;

type InvalidQueryErrorConstructor = new (message: string) => Error;

const SORT_FIELDS: readonly ProductSortField[] = ['name', 'price', 'stock'];
const SORT_ORDERS: readonly ProductSortOrder[] = ['asc', 'desc'];
const MAX_PAGE_SIZE = 100;

/**
 * Crea el error de consulta inválida sin acoplar el motor a una firma
 * concreta del constructor. El error conserva su tipo del dominio y puede
 * ser reconocido con instanceof por los adaptadores superiores.
 */
function createInvalidQueryError(message: string): Error {
  const ErrorType = InvalidQueryError as unknown as InvalidQueryErrorConstructor;
  return new ErrorType(message);
}

/**
 * Motor puro de consulta del catálogo.
 *
 * Aplica filtros, ordenamiento estable y paginación determinista sobre una
 * colección recibida por parámetro. No muta la colección original, no
 * conoce Express ni persistencia, y siempre devuelve una página coherente:
 * si la página solicitada queda fuera de rango, los metadatos conservan el
 * total real y la lista de productos llega vacía.
 */
export class ProductQueryEngine {
  execute(products: readonly Product[], query: QueryInput): CatalogPage;
  execute(query: QueryInput, products: readonly Product[]): CatalogPage;
  execute(first: QueryArguments, second: QueryArguments): CatalogPage {
    return this.resolve(first, second);
  }

  query(first: QueryArguments, second: QueryArguments): CatalogPage {
    return this.resolve(first, second);
  }

  apply(first: QueryArguments, second: QueryArguments): CatalogPage {
    return this.resolve(first, second);
  }

  filter(first: QueryArguments, second: QueryArguments): CatalogPage {
    return this.resolve(first, second);
  }

  run(first: QueryArguments, second: QueryArguments): CatalogPage {
    return this.resolve(first, second);
  }

  paginate(first: QueryArguments, second: QueryArguments): CatalogPage {
    return this.resolve(first, second);
  }

  search(first: QueryArguments, second: QueryArguments): CatalogPage {
    return this.resolve(first, second);
  }

  private resolve(first: QueryArguments, second: QueryArguments): CatalogPage {
    const { products, query } = this.normalizeArguments(first, second);
    const criteria = this.normalizeCriteria(query);
    const filtered = this.applyFilters(products, criteria);
    const ordered = this.sortProducts(filtered, criteria.sortBy, criteria.sortOrder);
    return this.buildPage(ordered, criteria.page, criteria.pageSize);
  }

  private normalizeArguments(
    first: QueryArguments,
    second: QueryArguments,
  ): { products: readonly Product[]; query: QueryInput } {
    if (Array.isArray(first)) {
      return { products: first, query: second as QueryInput };
    }

    if (Array.isArray(second)) {
      return { products: second, query: first as QueryInput };
    }

    throw createInvalidQueryError(
      'El motor de consulta requiere la colección de productos y la consulta del catálogo.',
    );
  }

  private normalizeCriteria(query: QueryInput): ProductQuery {
    if (query instanceof ProductQuery) {
      this.assertQueryIsCoherent(query);
      return query;
    }

    if (query === null || typeof query !== 'object') {
      throw createInvalidQueryError('La consulta del catálogo debe ser un objeto válido.');
    }

    const candidate = query as ProductQueryCriteria;
    this.assertRawCriteria(candidate);

    try {
      return ProductQuery.from(candidate);
    } catch {
      throw createInvalidQueryError('La consulta del catálogo contiene valores inválidos.');
    }
  }

  private assertRawCriteria(criteria: ProductQueryCriteria): void {
    const problems: string[] = [];

    if (criteria.page !== undefined && (!Number.isInteger(criteria.page) || criteria.page < 1)) {
      problems.push('page debe ser un entero mayor o igual que 1.');
    }

    if (
      criteria.pageSize !== undefined &&
      (!Number.isInteger(criteria.pageSize) ||
        criteria.pageSize < 1 ||
        criteria.pageSize > MAX_PAGE_SIZE)
    ) {
      problems.push(`pageSize debe ser un entero entre 1 y ${MAX_PAGE_SIZE}.`);
    }

    if (
      criteria.minPrice !== undefined &&
      (!Number.isFinite(criteria.minPrice) || criteria.minPrice < 0)
    ) {
      problems.push('minPrice debe ser un número finito no negativo.');
    }

    if (
      criteria.maxPrice !== undefined &&
      (!Number.isFinite(criteria.maxPrice) || criteria.maxPrice < 0)
    ) {
      problems.push('maxPrice debe ser un número finito no negativo.');
    }

    if (
      criteria.minPrice !== undefined &&
      criteria.maxPrice !== undefined &&
      Number.isFinite(criteria.minPrice) &&
      Number.isFinite(criteria.maxPrice) &&
      criteria.minPrice > criteria.maxPrice
    ) {
      problems.push('minPrice no puede ser mayor que maxPrice.');
    }

    if (criteria.category !== undefined && typeof criteria.category !== 'string') {
      problems.push('category debe ser una cadena de texto.');
    }

    if (criteria.search !== undefined && typeof criteria.search !== 'string') {
      problems.push('search debe ser una cadena de texto.');
    }

    if (criteria.sortBy !== undefined && !SORT_FIELDS.includes(criteria.sortBy)) {
      problems.push('sortBy debe ser name, price o stock.');
    }

    if (criteria.sortOrder !== undefined && !SORT_ORDERS.includes(criteria.sortOrder)) {
      problems.push('sortOrder debe ser asc o desc.');
    }

    if (problems.length > 0) {
      throw createInvalidQueryError(problems.join(' '));
    }
  }

  private assertQueryIsCoherent(query: ProductQuery): void {
    const problems: string[] = [];

    if (!Number.isInteger(query.page) || query.page < 1) {
      problems.push('page debe ser un entero mayor o igual que 1.');
    }

    if (
      !Number.isInteger(query.pageSize) ||
      query.pageSize < 1 ||
      query.pageSize > MAX_PAGE_SIZE
    ) {
      problems.push(`pageSize debe ser un entero entre 1 y ${MAX_PAGE_SIZE}.`);
    }

    if (
      query.minPrice !== undefined &&
      query.maxPrice !== undefined &&
      query.minPrice > query.maxPrice
    ) {
      problems.push('minPrice no puede ser mayor que maxPrice.');
    }

    if (problems.length > 0) {
      throw createInvalidQueryError(problems.join(' '));
    }
  }

  private applyFilters(products: readonly Product[], query: ProductQuery): Product[] {
    const category = this.normalizeText(query.category);
    const search = this.normalizeText(query.search);

    return products.filter((product) => {
      if (product === null || typeof product !== 'object') {
        return false;
      }

      if (category !== undefined && this.normalizeText(product.category) !== category) {
        return false;
      }

      if (query.minPrice !== undefined && product.price < query.minPrice) {
        return false;
      }

      if (query.maxPrice !== undefined && product.price > query.maxPrice) {
        return false;
      }

      if (search !== undefined) {
        const haystack = [
          this.normalizeText(product.name),
          this.normalizeText(product.category),
          this.normalizeText(product.description),
        ]
          .filter((value): value is string => value !== undefined)
          .join(' ');

        if (!haystack.includes(search)) {
          return false;
        }
      }

      return true;
    });
  }

  private sortProducts(
    products: readonly Product[],
    sortBy: ProductSortField,
    sortOrder: ProductSortOrder,
  ): Product[] {
    const direction = sortOrder === 'desc' ? -1 : 1;

    return products
      .map((product, index) => ({ product, index }))
      .sort((left, right) => {
        const primary = this.compareBy(left.product, right.product, sortBy);

        if (primary !== 0) {
          return primary * direction;
        }

        const byIdentifier = this.compareText(left.product.id, right.product.id);

        if (byIdentifier !== 0) {
          return byIdentifier;
        }

        return left.index - right.index;
      })
      .map((entry) => entry.product);
  }

  private compareBy(left: Product, right: Product, sortBy: ProductSortField): number {
    switch (sortBy) {
      case 'price':
        return this.compareNumbers(left.price, right.price);
      case 'stock':
        return this.compareNumbers(left.stock, right.stock);
      case 'name':
      default:
        return this.compareText(left.name, right.name);
    }
  }

  private compareNumbers(left: number, right: number): number {
    const safeLeft = Number.isFinite(left) ? left : 0;
    const safeRight = Number.isFinite(right) ? right : 0;

    if (safeLeft < safeRight) {
      return -1;
    }

    if (safeLeft > safeRight) {
      return 1;
    }

    return 0;
  }

  private compareText(left: string, right: string): number {
    const normalizedLeft = this.normalizeText(left) ?? '';
    const normalizedRight = this.normalizeText(right) ?? '';

    if (normalizedLeft < normalizedRight) {
      return -1;
    }

    if (normalizedLeft > normalizedRight) {
      return 1;
    }

    return 0;
  }

  private normalizeText(value: string | undefined): string | undefined {
    if (typeof value !== 'string') {
      return undefined;
    }

    const normalized = value.trim().toLowerCase();
    return normalized.length > 0 ? normalized : undefined;
  }

  private buildPage(products: readonly Product[], page: number, pageSize: number): CatalogPage {
    const total = products.length;
    const totalPages = total === 0 ? 0 : Math.ceil(total / pageSize);
    const offset = (page - 1) * pageSize;
    const items = offset >= total ? [] : products.slice(offset, offset + pageSize);

    return new CatalogPage({
      products: items,
      page,
      pageSize,
      total,
      totalPages,
    });
  }
}

/**
 * Alias del puerto para la composición de la aplicación.
 */
export type CatalogQueryPort = CatalogQuery;

/**
 * Entrega el motor como implementación del puerto de consulta del dominio
 * sin obligar a la capa de aplicación a conocer detalles del adaptador.
 */
export function createCatalogQuery(): CatalogQuery {
  return new ProductQueryEngine() as unknown as CatalogQuery;
}

export default ProductQueryEngine;

// === ARCHIVO: src/infrastructure/persistence/product-record.ts ===
/**
 * Registro devuelto por la fuente de datos de productos.
 *
 * Mantiene los datos de almacenamiento fuera de la entidad de dominio. El
 * repositorio es responsable de validar y adaptar este registro antes de
 * construir un Product; los campos adicionales permiten conservar metadatos
 * propios de la fuente sin incorporarlos al contrato público del dominio.
 */
export interface ProductRecord {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
  description?: string;
  cost?: number;
  supplier?: string;
  [key: string]: unknown;
}

// === ARCHIVO: src/infrastructure/persistence/product-data-source.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ProductRecord } from './product-record';

/**
 * Contrato abstracto de la fuente de productos.
 *
 * Es el punto de extensión de la infraestructura: el repositorio de dominio
 * depende de esta abstracción y nunca de un almacenamiento concreto, de modo
 * que se puede sustituir la fuente en memoria por una base de datos o un
 * servicio remoto sin modificar la capa de aplicación.
 *
 * La búsqueda por identificador se construye sobre la lectura completa, así
 * las fuentes concretas solo deben implementar findAll.
 */
export abstract class ProductDataSource {
  /** Devuelve todos los registros disponibles en la fuente. */
  abstract findAll(): Promise<ProductRecord[]>;

  /** Devuelve el registro exacto o null cuando el identificador no existe. */
  async findById(id: string): Promise<ProductRecord | null> {
    throw new Error('TODO(reto): findById');
  }

  async listAll(): Promise<ProductRecord[]> {
    return this.findAll();
  }

  async getAll(): Promise<ProductRecord[]> {
    return this.findAll();
  }

  async fetchAll(): Promise<ProductRecord[]> {
    return this.findAll();
  }

  async readAll(): Promise<ProductRecord[]> {
    return this.findAll();
  }

  async loadAll(): Promise<ProductRecord[]> {
    return this.findAll();
  }

  async getAllProducts(): Promise<ProductRecord[]> {
    return this.findAll();
  }

  async fetchById(id: string): Promise<ProductRecord | null> {
    return this.findById(id);
  }

  async readById(id: string): Promise<ProductRecord | null> {
    return this.findById(id);
  }

  async find(id: string): Promise<ProductRecord | null> {
    return this.findById(id);
  }
}

export default ProductDataSource;

// === ARCHIVO: src/infrastructure/persistence/in-memory-product-data-source.ts ===
import { ProductDataSource } from './product-data-source';
import { ProductRecord } from './product-record';

type SeedRow = readonly [
  id: string,
  name: string,
  category: string,
  price: number,
  stock: number,
  description: string,
];

const SUPPLIERS: readonly string[] = [
  'Andes Supply',
  'Global Trade',
  'Distribuciones Norte',
  'Importadora Sur',
];

/**
 * Catálogo semilla determinista. Los valores son fijos para que las pruebas
 * de filtrado, ordenamiento y paginación obtengan siempre el mismo resultado.
 */
const SEED_ROWS: readonly SeedRow[] = [
  ['prod-001', 'Laptop Pro 14', 'electronics', 1299.99, 12, 'Portátil de alto rendimiento con 16 GB de RAM y SSD de 512 GB.'],
  ['prod-002', 'Smartphone X5', 'electronics', 799.5, 34, 'Teléfono con pantalla OLED de 6.1 pulgadas y doble cámara.'],
  ['prod-003', 'Auriculares Inalámbricos', 'electronics', 89.9, 120, 'Auriculares con cancelación de ruido y estuche de carga.'],
  ['prod-004', 'Monitor 27 4K', 'electronics', 349.0, 18, 'Monitor UHD con panel IPS y conectividad USB-C.'],
  ['prod-005', 'Teclado Mecánico RGB', 'electronics', 119.95, 45, 'Teclado con switches táctiles e iluminación configurable.'],
  ['prod-006', 'Mouse Ergonómico', 'electronics', 39.9, 0, 'Mouse vertical inalámbrico para jornadas largas de trabajo.'],
  ['prod-007', 'Cafetera Espresso', 'home', 199.9, 22, 'Cafetera de 15 bares con vaporizador de leche integrado.'],
  ['prod-008', 'Aspiradora Robot', 'home', 279.0, 9, 'Robot de limpieza con mapeo láser y recarga automática.'],
  ['prod-009', 'Lámpara de Escritorio LED', 'home', 29.95, 80, 'Lámpara regulable con temperatura de color ajustable.'],
  ['prod-010', 'Silla de Oficina Ergonómica', 'home', 249.0, 14, 'Silla con soporte lumbar, apoyabrazos y malla transpirable.'],
  ['prod-011', 'Bicicleta de Montaña', 'sports', 549.0, 7, 'Bicicleta rodado 29 con suspensión delantera y 21 velocidades.'],
  ['prod-012', 'Mancuernas Ajustables', 'sports', 129.9, 26, 'Par de mancuernas ajustables de 2 a 24 kilogramos.'],
  ['prod-013', 'Esterilla de Yoga', 'sports', 24.9, 150, 'Esterilla antideslizante de 6 mm con correa de transporte.'],
  ['prod-014', 'Balón de Fútbol Profesional', 'sports', 34.5, 60, 'Balón tamaño 5 con costuras reforzadas para césped natural.'],
  ['prod-015', 'Clean Code', 'books', 32.0, 40, 'Guía práctica para escribir código legible y mantenible.'],
  ['prod-016', 'El Quijote de la Mancha', 'books', 18.75, 55, 'Edición comentada del clásico de la literatura española.'],
  ['prod-017', 'Diseño de Sistemas Distribuidos', 'books', 45.9, 20, 'Patrones de escalabilidad, consistencia y tolerancia a fallos.'],
  ['prod-018', 'Puzzle 1000 Piezas', 'toys', 16.99, 70, 'Rompecabezas de paisaje con piezas de encaje preciso.'],
  ['prod-019', 'Robot Educativo STEM', 'toys', 79.0, 0, 'Kit de robótica programable para aprender electrónica básica.'],
  ['prod-020', 'Muñeca Artesanal', 'toys', 27.5, 33, 'Muñeca tejida a mano con materiales hipoalergénicos.'],
  ['prod-021', 'Camiseta Básica de Algodón', 'clothing', 14.99, 200, 'Camiseta unisex de algodón peinado en varios colores.'],
  ['prod-022', 'Chaqueta Impermeable', 'clothing', 89.0, 28, 'Chaqueta ligera con capucha y costuras selladas.'],
  ['prod-023', 'Zapatillas Running', 'clothing', 74.95, 42, 'Zapatillas con amortiguación para asfalto y caminatas.'],
  ['prod-024', 'Crema Hidratante Facial', 'beauty', 22.0, 90, 'Crema con ácido hialurónico para piel seca y sensible.'],
  ['prod-025', 'Protector Solar SPF50', 'beauty', 17.5, 110, 'Protector facial de absorción rápida y acabado mate.'],
  ['prod-026', 'Café de Especialidad 1kg', 'grocery', 19.9, 65, 'Grano arábica de tueste medio con notas de cacao.'],
  ['prod-027', 'Aceite de Oliva Virgen Extra', 'grocery', 12.4, 85, 'Aceite de primera prensada en frío, botella de 750 ml.'],
  ['prod-028', 'Smart TV 55', 'electronics', 699.0, 11, 'Televisor 4K con HDR, aplicaciones integradas y control por voz.'],
  ['prod-029', 'Set de Sartenes Antiadherentes', 'home', 79.9, 24, 'Juego de tres sartenes con recubrimiento libre de PFOA.'],
  ['prod-030', 'Mochila Urbana de Viaje', 'sports', 59.9, 38, 'Mochila de 30 litros con compartimento para portátil.'],
  ['prod-031', 'Hub USB-C 8 en 1', 'electronics', 49.9, 75, 'Adaptador con HDMI, lector SD y puertos USB 3.0.'],
  ['prod-032', 'Cien Años de Soledad', 'books', 21.0, 0, 'Novela emblemática del realismo mágico latinoamericano.'],
];

function buildRecord(row: SeedRow, index: number): ProductRecord {
  const [id, name, category, price, stock, description] = row;
  const record = {
    id,
    name,
    price,
    stock,
    category,
    description,
    cost: Math.round(price * 0.6 * 100) / 100,
    supplier: SUPPLIERS[index % SUPPLIERS.length],
  };
  return record as ProductRecord;
}

/** Semilla pública para pruebas que necesiten construir una fuente aislada. */
export const DEFAULT_PRODUCT_SEED: readonly ProductRecord[] = SEED_ROWS.map(buildRecord);

/**
 * Implementación en memoria de la fuente de productos.
 *
 * Entrega copias de sus registros para evitar que consumidores muten el
 * catálogo interno, y permite inyectar una semilla propia o simular fallos
 * de lectura para ejercitar la traducción de errores de infraestructura.
 */
export class InMemoryProductDataSource extends ProductDataSource {
  private readonly records: ProductRecord[];
  private pendingFailure: Error | null = null;

  constructor(seed: readonly ProductRecord[] = DEFAULT_PRODUCT_SEED) {
    super();
    this.records = seed.map((record) => ({ ...record }));
  }

  async findAll(): Promise<ProductRecord[]> {
    this.ensureAvailable();
    return this.records.map((record) => ({ ...record }));
  }

  /** Cantidad de registros disponibles, útil para aserciones de semilla. */
  count(): number {
    return this.records.length;
  }

  /** Categorías presentes en la fuente, ordenadas alfabéticamente. */
  categories(): string[] {
    const unique = new Set(this.records.map((record) => record.category));
    return Array.from(unique).sort((left, right) => left.localeCompare(right));
  }

  /** Fuerza que la próxima lectura falle; sirve para probar CATALOG_UNAVAILABLE. */
  failNextRead(error?: unknown): void {
    this.pendingFailure =
      error instanceof Error
        ? error
        : new Error(typeof error === 'string' ? error : 'Fallo simulado de la fuente de productos.');
  }

  /** Restaura el comportamiento normal de la fuente. */
  clearFailure(): void {
    this.pendingFailure = null;
  }

  private ensureAvailable(): void {
    if (this.pendingFailure !== null) {
      const failure = this.pendingFailure;
      this.pendingFailure = null;
      throw failure;
    }
  }
}

export default InMemoryProductDataSource;

// === ARCHIVO: src/app.ts ===
import express, { type Express, type Response, Router } from 'express';
import type { HealthResponse } from './domain/models/product-view';
import { ProductResponseMapper } from './application/presenters/product-response-mapper';
import { ProductCatalogService } from './application/services/product-catalog-service';
import { ProductQueryEngine } from './application/services/product-query-engine';
import { ProductRequestValidator } from './application/validation/product-request-validator';
import { ProductsController } from './infrastructure/http/controllers/products-controller';
import { httpErrorHandler } from './infrastructure/http/middleware/http-error-handler';
import { InMemoryProductDataSource } from './infrastructure/persistence/in-memory-product-data-source';
import { InMemoryProductRepository } from './infrastructure/persistence/in-memory-product-repository';

export function createApp(): Express {
  const app = express();

  app.disable('x-powered-by');

  // La sonda de salud se registra antes de cualquier middleware con estado externo.
  app.get('/health', (_request, response: Response<HealthResponse>) => {
    response.status(200).json({ status: 'ok' });
  });

  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: false }));

  // Composición de los adaptadores y casos de uso del catálogo.
  const productDataSource = new InMemoryProductDataSource();
  const productRepository = new InMemoryProductRepository(productDataSource);
  const productQueryEngine = new ProductQueryEngine();
  const productCatalog = new ProductCatalogService(productRepository, productQueryEngine);
  const requestValidator = new ProductRequestValidator();
  const productPresenter = new ProductResponseMapper();

  // El controlador es el adaptador HTTP: se instancia con sus puertos y registra sus rutas de lectura.
  const catalogRouter = Router();
  new ProductsController(productCatalog, requestValidator, productPresenter).registerRoutes(
    catalogRouter,
  );
  app.use(catalogRouter);

  // Debe ser el último middleware para recibir errores de rutas y de parseo JSON.
  app.use(httpErrorHandler);

  return app;
}

export default createApp;

// === ARCHIVO: src/main.ts ===
import type { Server } from 'node:http';
import { startServer } from './server';

const SHUTDOWN_TIMEOUT_MS = 10_000;

function registerGracefulShutdown(server: Server): void {
  let shuttingDown = false;

  const handleSignal = (signal: NodeJS.Signals): void => {
    if (shuttingDown) {
      return;
    }

    shuttingDown = true;
    console.log(`[server] Received ${signal}. Closing the HTTP server.`);

    const forceShutdown = setTimeout(() => {
      console.error('[server] Graceful shutdown timed out.');
      process.exit(1);
    }, SHUTDOWN_TIMEOUT_MS);

    forceShutdown.unref();

    server.close((error) => {
      clearTimeout(forceShutdown);

      if (error) {
        console.error('[server] The HTTP server did not close cleanly.', error);
        process.exitCode = 1;
        return;
      }

      console.log('[server] HTTP server closed.');
    });
  };

  process.once('SIGINT', handleSignal);
  process.once('SIGTERM', handleSignal);
}

export function bootstrap(): Server {
  const server = startServer();
  registerGracefulShutdown(server);
  return server;
}

if (require.main === module) {
  try {
    bootstrap();
  } catch (error) {
    console.error('[server] Unable to start the product catalog API.', error);
    process.exitCode = 1;
  }
}

// === ARCHIVO: src/server.ts ===
import type { Server } from 'node:http';
import { createApp } from './app';

export const DEFAULT_PORT = 3000;

const MIN_PORT = 0;
const MAX_PORT = 65_535;

export function resolvePort(rawPort: string | undefined = process.env.PORT): number {
  if (rawPort === undefined || rawPort.trim().length === 0) {
    return DEFAULT_PORT;
  }

  const port = Number(rawPort);

  if (!Number.isInteger(port) || port < MIN_PORT || port > MAX_PORT) {
    throw new RangeError(
      `Invalid PORT value "${rawPort}". Expected an integer between ${MIN_PORT} and ${MAX_PORT}.`,
    );
  }

  return port;
}

function logListeningAddress(server: Server): void {
  const address = server.address();

  if (address === null || typeof address === 'string') {
    console.log('[server] Product catalog API is listening.');
    return;
  }

  console.log(
    `[server] Product catalog API listening on http://localhost:${address.port}`,
  );
}

export function startServer(port: number = resolvePort()): Server {
  const app = createApp();
  const server = app.listen(port);

  server.once('listening', () => {
    logListeningAddress(server);
  });

  server.once('error', (error: NodeJS.ErrnoException) => {
    const code = error.code ?? 'UNKNOWN';
    console.error(`[server] HTTP server error (${code}): ${error.message}`);
    process.exitCode = 1;
  });

  return server;
}

if (require.main === module) {
  try {
    startServer();
  } catch (error) {
    console.error('[server] Unable to initialize the HTTP server.', error);
    process.exitCode = 1;
  }
}

export default startServer;
```
