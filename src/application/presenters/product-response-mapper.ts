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