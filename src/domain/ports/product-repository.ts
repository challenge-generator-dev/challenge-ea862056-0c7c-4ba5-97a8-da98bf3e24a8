import { Product } from '../models/product';

/**
 * Puerto de salida para recuperar productos sin conocer la fuente de datos.
 *
 * El dominio solo exige dos capacidades: obtener el universo de productos que
 * alimenta las consultas del catálogo y recuperar una instancia por su
 * identificador. Los adaptadores deciden si esa información proviene de memoria,
 * de una base de datos o de un servicio remoto, y traducen sus fallos a errores
 * de aplicación antes de cruzar esta frontera.
 */
export interface ProductRepository {
  /**
   * Recupera todos los productos disponibles para consulta.
   *
   * El orden devuelto no forma parte del contrato: el caso de uso aplica el
   * orden, el filtrado y la paginación sobre esta colección. La implementación
   * debe devolver instancias del dominio, nunca registros de infraestructura.
   */
  list(): Promise<Product[]>;

  /**
   * Busca un producto por su identificador público.
   *
   * Devuelve null cuando el producto no existe, para que la capa de aplicación
   * decida si esa ausencia se convierte en un error de negocio. Los fallos de
   * infraestructura no deben devolverse como null: deben traducirse a un error
   * de aplicación que conserve la causa original.
   */
  findById(id: string): Promise<Product | null>;
}

/**
 * Alias semántico para composición y pruebas que prefieren nombrar el puerto
 * por su rol dentro de la arquitectura hexagonal.
 */
export type ProductRepositoryPort = ProductRepository;

/**
 * Verificación estructural útil en pruebas y adaptadores: confirma que un
 * colaborador satisface el contrato antes de entregarlo al caso de uso.
 */
export function isProductRepository(value: unknown): value is ProductRepository {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  return typeof candidate.list === 'function' && typeof candidate.findById === 'function';
}