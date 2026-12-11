/**
 * Registro devuelto por la fuente de datos de productos.
 *
 * Mantiene los datos de almacenamiento fuera de la entidad de dominio. El
 * repositorio es responsable de validar y adaptar este registro antes de
 * construir un Product; los campos adicionales permiten conservar metadatos
 * propios de la fuente sin incorporarlos al contrato público del dominio.
 */
export interface ProductRecord {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
  description?: string;
  cost?: number;
  supplier?: string;
  [key: string]: unknown;
}