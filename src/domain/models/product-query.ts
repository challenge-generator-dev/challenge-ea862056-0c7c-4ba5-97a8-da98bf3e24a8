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