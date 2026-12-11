import { ApplicationError, ApplicationErrorOptions } from './application-error';

/**
 * Código estable para consultas que violan las invariantes internas del dominio.
 */
export const INVALID_QUERY_CODE = 'INVALID_QUERY';

export const DEFAULT_INVALID_QUERY_MESSAGE =
  'La consulta del catálogo viola una invariante del dominio.';

/**
 * Opciones específicas de una consulta inválida. Las violaciones describen,
 * en lenguaje del dominio, qué regla de filtrado, orden o paginación se rompió.
 */
export interface InvalidQueryErrorOptions extends ApplicationErrorOptions {
  violations?: readonly string[];
}

interface NormalizedInvalidQueryArguments {
  violations: string[];
  details?: unknown;
  cause?: unknown;
  statusCode?: number;
  expose?: boolean;
}

/**
 * Error de aplicación para consultas que llegan al dominio en un estado que
 * no debería ser posible: páginas fuera de rango interno, precios invertidos,
 * criterios de orden desconocidos o combinaciones de filtros contradictorias.
 *
 * No reemplaza a la validación de entrada HTTP: esa capa produce errores por
 * campo. Este error protege las invariantes que solo el dominio puede garantizar
 * y mantiene un código estable para que el adaptador HTTP lo traduzca a 400.
 */
export class InvalidQueryError extends ApplicationError {
  readonly violations: readonly string[];

  constructor();
  constructor(message: string, options?: InvalidQueryErrorOptions);
  constructor(message: string, violations?: readonly string[], cause?: unknown);
  constructor(
    message: string = DEFAULT_INVALID_QUERY_MESSAGE,
    optionsOrViolations?: unknown,
    possibleCause?: unknown,
  ) {
    const normalized = normalizeInvalidQueryArguments(optionsOrViolations, possibleCause);

    super(INVALID_QUERY_CODE, message, {
      cause: normalized.cause,
      details: normalized.details,
      statusCode: normalized.statusCode ?? 400,
      expose: normalized.expose ?? true,
    });

    Object.setPrototypeOf(this, new.target.prototype);
    this.name = 'InvalidQueryError';
    this.violations = normalized.violations;
  }

  /**
   * Construye el error para una página que no cumple la invariante interna.
   */
  static forPage(page: unknown): InvalidQueryError {
    const received = formatValue(page);
    return new InvalidQueryError(`La página ${received} no es válida para la consulta del catálogo.`, [
      `page debe ser un entero mayor o igual que 1; se recibió ${received}.`,
    ]);
  }

  /**
   * Construye el error para un tamaño de página fuera del rango permitido.
   */
  static forPageSize(pageSize: unknown, maximum = 100): InvalidQueryError {
    const received = formatValue(pageSize);
    return new InvalidQueryError(`El tamaño de página ${received} no es válido.`, [
      `pageSize debe ser un entero entre 1 y ${maximum}; se recibió ${received}.`,
    ]);
  }

  /**
   * Construye el error para un rango de precios contradictorio.
   */
  static forPriceRange(minPrice: number, maxPrice: number): InvalidQueryError {
    return new InvalidQueryError('El rango de precios de la consulta es inconsistente.', [
      `minPrice (${minPrice}) no puede ser mayor que maxPrice (${maxPrice}).`,
    ]);
  }

  /**
   * Construye el error para un campo de ordenamiento no soportado por el dominio.
   */
  static forSortField(
    sortBy: unknown,
    allowedFields: readonly string[] = ['name', 'price', 'stock'],
  ): InvalidQueryError {
    const received = formatValue(sortBy);
    return new InvalidQueryError(`El criterio de orden ${received} no está soportado.`, [
      `sortBy debe ser uno de ${allowedFields.join(', ')}; se recibió ${received}.`,
    ]);
  }

  /**
   * Construye el error para una dirección de orden desconocida.
   */
  static forSortOrder(sortOrder: unknown): InvalidQueryError {
    const received = formatValue(sortOrder);
    return new InvalidQueryError(`La dirección de orden ${received} no está soportada.`, [
      `sortOrder debe ser "asc" o "desc"; se recibió ${received}.`,
    ]);
  }

  /**
   * Construye el error para un filtro que rompe una regla del dominio.
   */
  static forFilter(filter: string, reason: string): InvalidQueryError {
    const normalizedFilter = filter.trim().length > 0 ? filter.trim() : 'filter';
    const normalizedReason = reason.trim().length > 0 ? reason.trim() : 'valor no permitido';
    return new InvalidQueryError(`El filtro ${normalizedFilter} no puede aplicarse.`, [
      `${normalizedFilter}: ${normalizedReason}.`,
    ]);
  }

  /**
   * Devuelve la primera violación, útil para registros y diagnósticos.
   */
  get primaryViolation(): string | undefined {
    return this.violations[0];
  }

  hasViolations(): boolean {
    return this.violations.length > 0;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isInvalidQueryOptions(value: unknown): value is InvalidQueryErrorOptions {
  if (!isRecord(value) || Array.isArray(value)) {
    return false;
  }

  return (
    'cause' in value ||
    'details' in value ||
    'statusCode' in value ||
    'expose' in value ||
    'violations' in value
  );
}

function sanitizeViolations(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return [];
  }

  const violations: string[] = [];
  for (const entry of value) {
    if (typeof entry !== 'string') {
      continue;
    }

    const normalized = entry.trim();
    if (normalized.length > 0) {
      violations.push(normalized);
    }
  }

  return violations;
}

function normalizeInvalidQueryArguments(
  optionsOrViolations: unknown,
  possibleCause: unknown,
): NormalizedInvalidQueryArguments {
  if (Array.isArray(optionsOrViolations)) {
    const violations = sanitizeViolations(optionsOrViolations);
    return {
      violations,
      details: violations.length > 0 ? { violations } : undefined,
      cause: possibleCause,
    };
  }

  if (isInvalidQueryOptions(optionsOrViolations)) {
    const violations = sanitizeViolations(optionsOrViolations.violations);
    return {
      violations,
      details:
        optionsOrViolations.details ?? (violations.length > 0 ? { violations } : undefined),
      cause: optionsOrViolations.cause,
      statusCode: optionsOrViolations.statusCode,
      expose: optionsOrViolations.expose,
    };
  }

  return {
    violations: [],
    details: optionsOrViolations,
    cause: possibleCause,
  };
}

function formatValue(value: unknown): string {
  if (typeof value === 'string') {
    return `"${value}"`;
  }

  if (value === undefined) {
    return 'undefined';
  }

  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}