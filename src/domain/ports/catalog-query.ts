import { CatalogPage } from '../models/catalog-page';
import { Product } from '../models/product';
import { ProductQuery } from '../models/product-query';

/**
 * Puerto de salida que ejecuta una consulta sobre una colección de productos
 * y devuelve una página del dominio.
 *
 * La operación se declara como capacidad para que el adaptador de aplicación
 * pueda componer el motor como objeto. El servicio de aplicación resuelve la
 * operación disponible y mantiene el dominio libre de detalles del motor.
 */
export interface CatalogQuery {
  execute?(
    products: readonly Product[],
    query: ProductQuery,
  ): CatalogPage | Promise<CatalogPage>;
  query?(
    products: readonly Product[],
    query: ProductQuery,
  ): CatalogPage | Promise<CatalogPage>;
}