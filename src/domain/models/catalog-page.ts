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