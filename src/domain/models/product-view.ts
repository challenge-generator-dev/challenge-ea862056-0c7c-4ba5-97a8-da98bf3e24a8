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