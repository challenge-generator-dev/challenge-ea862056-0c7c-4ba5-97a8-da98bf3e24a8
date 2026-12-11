import type { CatalogPage } from '../models/catalog-page';
import type { Product } from '../models/product';
import type {
  ProductCollection,
  ProductDetail,
  ProductSummary,
} from '../models/product-view';

/**
 * Puerto de presentación del catálogo.
 *
 * Define la frontera entre la aplicación y cualquier adaptador que necesite
 * serializar productos. La aplicación entrega objetos del dominio y recibe
 * contratos públicos ya proyectados, sin conocer Express ni detalles de
 * transporte. Las implementaciones concretas viven en la capa de aplicación
 * o infraestructura y son las responsables de aplicar la lista blanca de
 * campos: cost, supplier y cualquier otro dato interno nunca forman parte
 * de estas respuestas.
 */
export interface ProductPresenter {
  /**
   * Construye la representación pública de una colección paginada.
   * Acepta tanto una página del dominio como una colección simple para
   * mantener el contrato tolerante a pruebas y adaptadores.
   */
  presentCollection(page: CatalogPage | readonly Product[]): ProductCollection;

  /**
   * Construye el detalle público de un producto individual.
   */
  presentDetail(product: Product): ProductDetail;

  /**
   * Proyecta una colección de productos a resúmenes públicos.
   */
  toCollection(products: readonly Product[]): ProductSummary[];

  /**
   * Proyecta un producto a su resumen público.
   */
  toSummary(product: Product): ProductSummary;

  /**
   * Proyecta un producto a su detalle público.
   */
  toDetail(product: Product): ProductDetail;
}

/**
 * Alias semántico para la composición: el puerto se inyecta como
 * dependencia y los adaptadores lo implementan sin exponer su mecánica.
 */
export type ProductPresenterPort = ProductPresenter;