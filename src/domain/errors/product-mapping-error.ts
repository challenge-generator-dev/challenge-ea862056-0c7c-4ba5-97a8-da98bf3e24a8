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