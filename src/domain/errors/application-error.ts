export interface FieldError {
  field: string;
  message: string;
}

export interface ApplicationErrorOptions {
  cause?: unknown;
  details?: unknown;
  statusCode?: number;
  expose?: boolean;
}

export interface PublicErrorBody {
  code: string;
  message: string;
  fields?: FieldError[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isApplicationErrorOptions(
  value: unknown,
): value is ApplicationErrorOptions {
  if (!isRecord(value)) {
    return false;
  }

  return (
    'cause' in value ||
    'details' in value ||
    'statusCode' in value ||
    'expose' in value
  );
}

function isFieldError(value: unknown): value is FieldError {
  return (
    isRecord(value) &&
    typeof value.field === 'string' &&
    typeof value.message === 'string'
  );
}

function normalizeFields(value: unknown): FieldError[] {
  const candidates = Array.isArray(value)
    ? value
    : isRecord(value) && Array.isArray(value.fields)
      ? value.fields
      : [];

  return candidates
    .filter(isFieldError)
    .map((fieldError) => ({
      field: fieldError.field.trim(),
      message: fieldError.message.trim(),
    }))
    .filter(
      (fieldError) =>
        fieldError.field.length > 0 && fieldError.message.length > 0,
    );
}

/**
 * Error base con un mensaje seguro para consumidores. La causa original queda
 * disponible para diagnóstico, pero jamás se incluye en la serialización pública.
 */
export class ApplicationError extends Error {
  readonly code: string;
  readonly details?: unknown;
  readonly statusCode?: number;
  readonly httpStatus?: number;
  readonly expose: boolean;
  readonly originalCause?: unknown;

  constructor(
    code: string,
    message: string,
    options?: ApplicationErrorOptions,
  );
  constructor(
    code: string,
    message: string,
    details?: unknown,
    cause?: unknown,
  );
  constructor(
    code: string,
    message: string,
    optionsOrDetails?: unknown,
    possibleCause?: unknown,
  ) {
    const normalizedCode =
      typeof code === 'string' && code.trim().length > 0
        ? code.trim().toUpperCase()
        : 'APPLICATION_ERROR';
    const safeMessage =
      typeof message === 'string' && message.trim().length > 0
        ? message.trim()
        : 'No fue posible completar la operación solicitada.';

    let details: unknown;
    let cause = possibleCause;
    let statusCode: number | undefined;
    let expose = true;

    if (isApplicationErrorOptions(optionsOrDetails)) {
      details = optionsOrDetails.details;
      cause = optionsOrDetails.cause ?? possibleCause;
      statusCode = optionsOrDetails.statusCode;
      expose = optionsOrDetails.expose ?? true;
    } else if (typeof optionsOrDetails === 'number') {
      statusCode = optionsOrDetails;
    } else {
      details = optionsOrDetails;
    }

    super(
      safeMessage,
      cause !== undefined ? { cause } : undefined,
    );

    this.name = new.target.name;
    this.code = normalizedCode;
    this.details = details;
    this.statusCode = statusCode ?? 500;
    this.httpStatus = this.statusCode;
    this.expose = expose;
    this.originalCause = cause;

    Object.setPrototypeOf(this, new.target.prototype);

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, new.target);
    }
  }

  getPublicFields(): FieldError[] {
    return normalizeFields(this.details);
  }

  toPublicError(): PublicErrorBody {
    const fields = this.getPublicFields();

    return {
      code: this.code,
      message: this.expose
        ? this.message
        : 'No fue posible completar la operación solicitada.',
      ...(fields.length > 0 ? { fields } : {}),
    };
  }

  toJSON(): { error: PublicErrorBody } {
    return { error: this.toPublicError() };
  }
}