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