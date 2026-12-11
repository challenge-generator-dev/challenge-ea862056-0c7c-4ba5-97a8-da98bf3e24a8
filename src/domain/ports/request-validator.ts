import { ProductQuery } from '../models/product-query';

/**
 * Puerto de validación para transformar entradas HTTP desconocidas en
 * consultas tipadas o identificadores válidos.
 *
 * Las implementaciones normalizan los valores, acumulan errores por campo y
 * lanzan un error de validación antes de que el caso de uso sea invocado.
 */
export interface RequestValidator {
  validateListQuery(raw: Record<string, unknown>): ProductQuery;
  validateProductId(raw: unknown): string;
}