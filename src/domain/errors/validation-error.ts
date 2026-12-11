import {
  ApplicationError,
  FieldError,
} from './application-error';

export const VALIDATION_ERROR_CODE = 'VALIDATION_ERROR';
export const DEFAULT_VALIDATION_MESSAGE =
  'La solicitud contiene uno o más parámetros inválidos.';

export type ValidationFieldError = FieldError;

function normalizeFieldErrors(
  errors: readonly FieldError[] | undefined,
): FieldError[] {
  if (!Array.isArray(errors)) {
    return [];
  }

  return errors.reduce<FieldError[]>((accumulated, current) => {
    if (
      !current ||
      typeof current.field !== 'string' ||
      typeof current.message !== 'string'
    ) {
      return accumulated;
    }

    const field = current.field.trim();
    const message = current.message.trim();

    if (field.length > 0 && message.length > 0) {
      accumulated.push({ field, message });
    }

    return accumulated;
  }, []);
}

/**
 * Error de entrada que conserva todos los problemas encontrados durante una
 * misma validación para que el cliente pueda corregirlos en una sola iteración.
 */
export class ValidationError extends ApplicationError {
  readonly fields: FieldError[];

  constructor();
  constructor(
    fieldErrors: readonly FieldError[],
    message?: string,
  );
  constructor(
    message: string,
    fieldErrors?: readonly FieldError[],
  );
  constructor(
    first?: string | readonly FieldError[],
    second?: string | readonly FieldError[],
  ) {
    const rawFields =
      typeof first === 'string'
        ? Array.isArray(second)
          ? second
          : []
        : Array.isArray(first)
          ? first
          : [];
    const message =
      typeof first === 'string'
        ? first
        : typeof second === 'string'
          ? second
          : DEFAULT_VALIDATION_MESSAGE;
    const fields = normalizeFieldErrors(rawFields);

    super(VALIDATION_ERROR_CODE, message, {
      statusCode: 400,
      details: fields,
      expose: true,
    });

    this.fields = fields;
  }

  get errorCount(): number {
    return this.fields.length;
  }

  get hasErrors(): boolean {
    return this.fields.length > 0;
  }

  addField(field: string, message: string): this;
  addField(fieldError: FieldError): this;
  addField(
    fieldOrError: string | FieldError,
    message?: string,
  ): this {
    const candidate: FieldError =
      typeof fieldOrError === 'string'
        ? { field: fieldOrError, message: message ?? '' }
        : fieldOrError;
    const normalized = normalizeFieldErrors([candidate]);

    if (normalized.length > 0) {
      this.fields.push(normalized[0]);
    }

    return this;
  }

  getFieldErrors(): FieldError[] {
    return this.fields.map((fieldError) => ({ ...fieldError }));
  }
}