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