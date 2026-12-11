import { Product, ProductProps } from '../domain/models/product';
import { ProductDetail, ProductSummary } from '../domain/models/product-view';
import { ProductMappingError } from '../domain/errors/product-mapping-error';
import { ProductResponseMapper } from '../application/presenters/product-response-mapper';

const VALID_PRODUCT_PROPS: ProductProps = {
  id: 'prod-001',
  name: 'Monitor 24 pulgadas',
  price: 899000,
  stock: 12,
  category: 'monitores',
  description: 'Monitor LED con panel IPS y resolución Full HD.',
  cost: 610000,
  supplier: 'Distribuidora Interna S.A.',
};

const PUBLIC_SUMMARY_FIELDS = ['category', 'id', 'name', 'price', 'stock'];

function createValidProduct(overrides: Partial<ProductProps> = {}): Product {
  return Product.create({ ...VALID_PRODUCT_PROPS, ...overrides });
}

function captureMappingError(action: () => unknown): ProductMappingError {
  try {
    action();
  } catch (error) {
    expect(error).toBeInstanceOf(ProductMappingError);
    return error as ProductMappingError;
  }
  throw new Error('Se esperaba que el mapper lanzara ProductMappingError.');
}

function safeStringify(value: unknown): string {
  try {
    return JSON.stringify(value) ?? '';
  } catch {
    return '';
  }
}

function errorFingerprint(error: ProductMappingError): string {
  const details = (error as unknown as { details?: unknown }).details;
  return `${error.message} ${safeStringify(error)} ${safeStringify(details)}`;
}

describe('Fase 3 · ProductResponseMapper', () => {
  it('La colección pública omite campos internos', () => {
    const mapper = new ProductResponseMapper();
    const storedProduct = createValidProduct();
    const plainProductWithInternals = {
      ...createValidProduct({ id: 'prod-002', name: 'Teclado mecánico' }).toPrimitives(),
      internalNote: 'Dato que jamás debe salir de la API',
      auditTrail: ['creado', 'revisado'],
    } as unknown as Product;

    const collection: ProductSummary[] = mapper.toCollection([
      storedProduct,
      plainProductWithInternals,
    ]);

    expect(collection).toHaveLength(2);
    for (const summary of collection) {
      expect(Object.keys(summary).sort()).toEqual(PUBLIC_SUMMARY_FIELDS);
      expect(summary).not.toHaveProperty('cost');
      expect(summary).not.toHaveProperty('supplier');
      expect(summary).not.toHaveProperty('internalNote');
      expect(summary).not.toHaveProperty('auditTrail');
    }

    const singleSummary = mapper.toSummary(storedProduct);
    expect(Object.keys(singleSummary).sort()).toEqual(PUBLIC_SUMMARY_FIELDS);
    expect(safeStringify(singleSummary)).not.toContain('Distribuidora Interna');
    expect(safeStringify(singleSummary)).not.toContain('610000');
  });

  it('El detalle conserva los datos públicos', () => {
    const mapper = new ProductResponseMapper();
    const product = createValidProduct();

    const detail: ProductDetail = mapper.toDetail(product);

    expect(detail).toEqual({
      id: 'prod-001',
      name: 'Monitor 24 pulgadas',
      price: 899000,
      stock: 12,
      category: 'monitores',
      description: 'Monitor LED con panel IPS y resolución Full HD.',
    });
    expect(detail).not.toHaveProperty('cost');
    expect(detail).not.toHaveProperty('supplier');
  });

  it('Un producto nulo produce error de mapeo', () => {
    const mapper = new ProductResponseMapper();

    for (const invalidInput of [null, undefined]) {
      const error = captureMappingError(() =>
        mapper.toDetail(invalidInput as unknown as Product),
      );
      expect(error.code).toBe('PRODUCT_MAPPING_ERROR');
    }
  });

  it('Un elemento inválido invalida la colección', () => {
    const mapper = new ProductResponseMapper();
    const validProduct = createValidProduct();
    const productWithoutIdentifier = {
      id: undefined,
      name: 'Producto sin identificador',
      price: 120000,
      stock: 3,
      category: 'varios',
      cost: 50000,
      supplier: 'Proveedor oculto',
    } as unknown as Product;

    const error = captureMappingError(() =>
      mapper.toCollection([validProduct, productWithoutIdentifier]),
    );

    expect(error.code).toBe('PRODUCT_MAPPING_ERROR');
    expect(errorFingerprint(error)).toMatch(/(?:^|\D)1(?:\D|$)/);
  });
});