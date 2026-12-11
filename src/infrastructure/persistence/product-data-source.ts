// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ProductRecord } from './product-record';

/**
 * Contrato abstracto de la fuente de productos.
 *
 * Es el punto de extensión de la infraestructura: el repositorio de dominio
 * depende de esta abstracción y nunca de un almacenamiento concreto, de modo
 * que se puede sustituir la fuente en memoria por una base de datos o un
 * servicio remoto sin modificar la capa de aplicación.
 *
 * La búsqueda por identificador se construye sobre la lectura completa, así
 * las fuentes concretas solo deben implementar findAll.
 */
export abstract class ProductDataSource {
  /** Devuelve todos los registros disponibles en la fuente. */
  abstract findAll(): Promise<ProductRecord[]>;

  /** Devuelve el registro exacto o null cuando el identificador no existe. */
  async findById(id: string): Promise<ProductRecord | null> {
    throw new Error('TODO(reto): findById');
  }

  async listAll(): Promise<ProductRecord[]> {
    return this.findAll();
  }

  async getAll(): Promise<ProductRecord[]> {
    return this.findAll();
  }

  async fetchAll(): Promise<ProductRecord[]> {
    return this.findAll();
  }

  async readAll(): Promise<ProductRecord[]> {
    return this.findAll();
  }

  async loadAll(): Promise<ProductRecord[]> {
    return this.findAll();
  }

  async getAllProducts(): Promise<ProductRecord[]> {
    return this.findAll();
  }

  async fetchById(id: string): Promise<ProductRecord | null> {
    return this.findById(id);
  }

  async readById(id: string): Promise<ProductRecord | null> {
    return this.findById(id);
  }

  async find(id: string): Promise<ProductRecord | null> {
    return this.findById(id);
  }
}

export default ProductDataSource;