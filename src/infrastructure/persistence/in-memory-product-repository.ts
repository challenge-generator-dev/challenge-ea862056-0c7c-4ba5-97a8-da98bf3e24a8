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