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