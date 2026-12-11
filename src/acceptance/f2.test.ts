import type { NextFunction, Request, Response } from 'express';
import { ProductRequestValidator } from '../application/validation/product-request-validator';
import { httpErrorHandler } from '../infrastructure/http/middleware/http-error-handler';
import { ApplicationError } from '../domain/errors/application-error';
import type { FieldError } from '../domain/errors/application-error';
import { ValidationError } from '../domain/errors/validation-error';
import type { ErrorResponse } from '../domain/models/product-view';

function capture(action: () => unknown): unknown {
  try {
    action();
  } catch (error) {
    return error;
  }

  throw new Error('Se esperaba que la operación lanzara un error.');
}

function asValidationError(error: unknown): ValidationError {
  expect(error).toBeInstanceOf(ValidationError);
  return error as ValidationError;
}

function createResponse(headersSent = false): {
  response: Response;
  status: jest.Mock;
  json: jest.Mock;
} {
  const response = {
    headersSent,
    status: jest.fn(),
    json: jest.fn(),
  };

  response.status.mockReturnValue(response);
  response.json.mockReturnValue(response);

  return {
    response: response as unknown as Response,
    status: response.status,
    json: response.json,
  };
}

describe('ProductRequestValidator', () => {
  const validator = new ProductRequestValidator();

  it('Aplica valores por defecto a la consulta vacía', () => {
    const query = validator.validateListQuery({});

    expect(query.page).toBe(1);
    expect(query.pageSize).toBe(20);
  });

  it('Normaliza una consulta válida', () => {
    const query = validator.validateListQuery({
      page: '2',
      pageSize: '10',
      category: '  Periféricos  ',
      search: '  teclado  ',
      minPrice: '15.5',
      maxPrice: '99.9',
      sortBy: 'price',
      sortOrder: 'desc',
    });

    expect(query.page).toBe(2);
    expect(query.pageSize).toBe(10);
    expect(query.category).toBe('Periféricos');
    expect(query.search).toBe('teclado');
    expect(query.minPrice).toBe(15.5);
    expect(query.maxPrice).toBe(99.9);
    expect(query.sortBy).toBe('price');
    expect(query.sortOrder).toBe('desc');
  });

  it('Rechaza paginación inválida', () => {
    const error = asValidationError(
      capture(() =>
        validator.validateListQuery({ page: '0', pageSize: '101' }),
      ),
    );

    expect(error.code).toBe('VALIDATION_ERROR');
    expect(error.fields).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ field: 'page' }),
        expect.objectContaining({ field: 'pageSize' }),
      ]),
    );
  });

  it('Rechaza un rango de precios invertido', () => {
    const error = asValidationError(
      capture(() =>
        validator.validateListQuery({ minPrice: '50', maxPrice: '10' }),
      ),
    );

    expect(error.fields).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ field: 'maxPrice' }),
      ]),
    );
  });

  it('Rechaza identificadores vacíos', () => {
    for (const value of ['   ', 'a'.repeat(65)]) {
      const error = asValidationError(
        capture(() => validator.validateProductId(value)),
      );

      expect(error.fields).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ field: 'productId' }),
        ]),
      );
    }

    expect(validator.validateProductId('  prod-123  ')).toBe('prod-123');
  });
});

describe('httpErrorHandler', () => {
  const request = {} as Request;

  it('Serializa errores de validación como 400', () => {
    const fields: FieldError[] = [
      { field: 'page', message: 'La página debe ser mayor o igual que 1.' },
    ];
    const error = new ValidationError(
      fields,
      'La solicitud contiene parámetros inválidos.',
    );
    const { response, status, json } = createResponse();
    const next = jest.fn() as unknown as NextFunction;

    httpErrorHandler(error, request, response, next);

    expect(status).toHaveBeenCalledWith(400);
    expect(next).not.toHaveBeenCalled();

    const body = json.mock.calls[0][0] as ErrorResponse;
    expect(body.error.code).toBe('VALIDATION_ERROR');
    expect(body.error.message).toBe(error.message);
    expect(body.error.fields).toEqual(fields);
    expect(body.error).not.toHaveProperty('stack');
  });

  it('Serializa producto inexistente como 404', () => {
    const error = new ApplicationError(
      'PRODUCT_NOT_FOUND',
      'Producto no encontrado.',
    );
    const { response, status, json } = createResponse();
    const next = jest.fn() as unknown as NextFunction;

    httpErrorHandler(error, request, response, next);

    expect(status).toHaveBeenCalledWith(404);
    const body = json.mock.calls[0][0] as ErrorResponse;
    expect(body.error.code).toBe('PRODUCT_NOT_FOUND');
    expect(JSON.stringify(body)).not.toContain('stack');
  });

  it('Serializa indisponibilidad como 503', () => {
    const secret = 'postgres://usuario:clave@servidor/catalogo';
    const error = new ApplicationError(
      'CATALOG_UNAVAILABLE',
      'El catálogo no está disponible.',
      { cause: new Error(secret) },
    );
    const { response, status, json } = createResponse();
    const next = jest.fn() as unknown as NextFunction;

    httpErrorHandler(error, request, response, next);

    expect(status).toHaveBeenCalledWith(503);
    const body = json.mock.calls[0][0] as ErrorResponse;
    const serialized = JSON.stringify(body);

    expect(body.error.code).toBe('CATALOG_UNAVAILABLE');
    expect(serialized).not.toContain(secret);
    expect(serialized).not.toContain('cause');
    expect(serialized).not.toContain('stack');
  });

  it('Oculta errores desconocidos detrás de 500', () => {
    const secret = 'cadena de conexión sensible';
    const error = new Error(secret);
    const { response, status, json } = createResponse();
    const next = jest.fn() as unknown as NextFunction;

    httpErrorHandler(error, request, response, next);

    expect(status).toHaveBeenCalledWith(500);
    const body = json.mock.calls[0][0] as ErrorResponse;
    const serialized = JSON.stringify(body);

    expect(body.error.code).toBe('INTERNAL_ERROR');
    expect(body.error.message).toBe('Error interno del servidor.');
    expect(serialized).not.toContain(secret);
    expect(serialized).not.toContain('stack');
  });

  it('Delega cuando la respuesta ya comenzó', () => {
    const error = new Error('La respuesta se interrumpió.');
    const { response, status, json } = createResponse(true);
    const next = jest.fn() as unknown as NextFunction;

    httpErrorHandler(error, request, response, next);

    expect(next).toHaveBeenCalledWith(error);
    expect(status).not.toHaveBeenCalled();
    expect(json).not.toHaveBeenCalled();
  });
});