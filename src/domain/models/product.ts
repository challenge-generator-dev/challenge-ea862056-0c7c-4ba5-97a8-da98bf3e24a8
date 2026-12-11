export interface ProductProps {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
  description?: string;
  cost?: number;
  supplier?: string;
}

export type ProductData = ProductProps;

function requiredText(value: string, field: string): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new TypeError(`El campo ${field} debe ser un texto no vacío.`);
  }

  return value.trim();
}

function optionalText(value: string | undefined): string | undefined {
  if (value === undefined) {
    return undefined;
  }

  const normalized = value.trim();
  return normalized.length > 0 ? normalized : undefined;
}

function finiteNonNegative(value: number, field: string): number {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
    throw new RangeError(`El campo ${field} debe ser un número finito no negativo.`);
  }

  return value;
}

function nonNegativeInteger(value: number, field: string): number {
  const normalized = finiteNonNegative(value, field);

  if (!Number.isInteger(normalized)) {
    throw new RangeError(`El campo ${field} debe ser un entero.`);
  }

  return normalized;
}

/**
 * Entidad interna del catálogo. Los campos cost y supplier existen para
 * procesos internos y no forman parte de ninguna representación pública.
 */
export class Product {
  readonly id: string;
  readonly name: string;
  readonly price: number;
  readonly stock: number;
  readonly category: string;
  readonly description?: string;
  readonly cost: number;
  readonly supplier: string;

  constructor(props: ProductProps) {
    if (!props || typeof props !== 'object') {
      throw new TypeError('El producto requiere un objeto de propiedades.');
    }

    this.id = requiredText(props.id, 'id');
    this.name = requiredText(props.name, 'name');
    this.price = finiteNonNegative(props.price, 'price');
    this.stock = nonNegativeInteger(props.stock, 'stock');
    this.category = requiredText(props.category, 'category');
    this.description = optionalText(props.description);
    this.cost =
      props.cost === undefined
        ? 0
        : finiteNonNegative(props.cost, 'cost');
    this.supplier =
      props.supplier === undefined ? '' : props.supplier.trim();
  }

  static create(props: ProductProps): Product {
    return new Product(props);
  }

  get isAvailable(): boolean {
    return this.stock > 0;
  }

  get inventoryValue(): number {
    return this.price * this.stock;
  }

  toPrimitives(): ProductProps {
    return {
      id: this.id,
      name: this.name,
      price: this.price,
      stock: this.stock,
      category: this.category,
      ...(this.description !== undefined
        ? { description: this.description }
        : {}),
      cost: this.cost,
      supplier: this.supplier,
    };
  }
}