// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { NextFunction, Request, Response } from 'express';
import {
  ApplicationError,
  FieldError,
} from '../../../domain/errors/application-error';
import { ValidationError } from '../../../domain/errors/validation-error';

const STATUS_BY_CODE: Readonly<Record<string, number>> = {
  VALIDATION_ERROR: 400,
  INVALID_QUERY: 400,
  INVALID_PRODUCT_ID: 400,
  PRODUCT_NOT_FOUND: 404,
  CATALOG_UNAVAILABLE: 503,
};

const PUBLIC_ERROR_CODES = new Set([
  'VALIDATION_ERROR',
  'INVALID_QUERY',
  'INVALID_PRODUCT_ID',
  'PRODUCT_NOT_FOUND',
  'CATALOG_UNAVAILABLE',
]);

interface PublicErrorPayload {
  code: string;
  message: string;
  fields?: FieldError[];
}

interface ErrorState {
  status: number;
  body: PublicErrorPayload;
}

// Único punto de traducción de errores a HTTP; nunca serializa cause, details ni stack.
export function httpErrorHandler(
  error: unknown,
  _req: Request,
  res: Response,
  next: NextFunction,
): void {
  throw new Error('TODO(reto): httpErrorHandler');
}

function fromApplicationError(error: ApplicationError): ErrorState {
  const code = normalizeCode(error.code);
  const status = resolveStatus(error, code);
  const publicMessage = isPublicMessage(error, status, code);
  const body: PublicErrorPayload = {
    code: publicCode(code, status),
    message: publicMessage
      ? safeMessage(error.message, status)
      : genericMessage(status),
  };

  if (status < 500) {
    const fields = readPublicFields(error);
    if (fields.length > 0) {
      body.fields = fields;
    }
  }

  return { status, body };
}

function internalErrorState(): ErrorState {
  return {
    status: 500,
    body: {
      code: 'INTERNAL_ERROR',
      message: 'Error interno del servidor.',
    },
  };
}

function normalizeCode(code: unknown): string {
  return typeof code === 'string' && code.trim().length > 0
    ? code.trim()
    : 'INTERNAL_ERROR';
}

function resolveStatus(error: ApplicationError, code: string): number {
  const statusFromCode = STATUS_BY_CODE[code];

  if (statusFromCode !== undefined) {
    return statusFromCode;
  }

  for (const candidate of [error.statusCode, error.httpStatus]) {
    if (
      typeof candidate === 'number' &&
      Number.isInteger(candidate) &&
      candidate >= 400 &&
      candidate <= 599
    ) {
      return candidate;
    }
  }

  return 500;
}

function isPublicMessage(
  error: ApplicationError,
  status: number,
  code: string,
): boolean {
  if (PUBLIC_ERROR_CODES.has(code)) {
    return true;
  }

  if (status >= 400 && status < 500) {
    return error.expose === true;
  }

  return false;
}

function publicCode(code: string, status: number): string {
  if (status >= 500 && !PUBLIC_ERROR_CODES.has(code)) {
    return status === 503 ? 'SERVICE_UNAVAILABLE' : 'INTERNAL_ERROR';
  }

  return code;
}

function safeMessage(message: string, status: number): string {
  return typeof message === 'string' && message.trim().length > 0
    ? message
    : genericMessage(status);
}

function genericMessage(status: number): string {
  if (status === 400) {
    return 'La solicitud no es válida.';
  }
  if (status === 404) {
    return 'Recurso no encontrado.';
  }
  if (status === 503) {
    return 'Servicio no disponible.';
  }
  return 'Error interno del servidor.';
}

function readPublicFields(error: ApplicationError): FieldError[] {
  if (error instanceof ValidationError) {
    return sanitizeFields(error.fields);
  }

  try {
    return sanitizeFields(error.getPublicFields());
  } catch {
    return [];
  }
}

function sanitizeFields(value: unknown): FieldError[] {
  if (!Array.isArray(value)) {
    return [];
  }

  const fields: FieldError[] = [];

  for (const entry of value) {
    if (typeof entry !== 'object' || entry === null) {
      continue;
    }

    const candidate = entry as Record<string, unknown>;

    if (
      typeof candidate.field === 'string' &&
      typeof candidate.message === 'string'
    ) {
      fields.push({
        field: candidate.field,
        message: candidate.message,
      });
    }
  }

  return fields;
}

export default httpErrorHandler;