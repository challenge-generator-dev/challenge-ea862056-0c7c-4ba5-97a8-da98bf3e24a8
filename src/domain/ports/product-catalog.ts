import { CatalogPage } from '../models/catalog-page';
import { Product } from '../models/product';
import { ProductQuery } from '../models/product-query';

/**
 * Puerto de entrada con los casos de uso de lectura del catálogo.
 *
 * Los adaptadores HTTP dependen de este contrato y nunca de la implementación
 * concreta. Las consultas devuelven objetos del dominio; la presentación y el
 * estado HTTP se resuelven fuera de la capa de aplicación.
 */
export interface ProductCatalog {
  listProducts(query: ProductQuery): Promise<CatalogPage>;
  getProductById(productId: string): Promise<Product>;
}