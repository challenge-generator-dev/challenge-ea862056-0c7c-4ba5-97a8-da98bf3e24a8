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