import { ProductDataSource } from './product-data-source';
import { ProductRecord } from './product-record';

type SeedRow = readonly [
  id: string,
  name: string,
  category: string,
  price: number,
  stock: number,
  description: string,
];

const SUPPLIERS: readonly string[] = [
  'Andes Supply',
  'Global Trade',
  'Distribuciones Norte',
  'Importadora Sur',
];

/**
 * Catálogo semilla determinista. Los valores son fijos para que las pruebas
 * de filtrado, ordenamiento y paginación obtengan siempre el mismo resultado.
 */
const SEED_ROWS: readonly SeedRow[] = [
  ['prod-001', 'Laptop Pro 14', 'electronics', 1299.99, 12, 'Portátil de alto rendimiento con 16 GB de RAM y SSD de 512 GB.'],
  ['prod-002', 'Smartphone X5', 'electronics', 799.5, 34, 'Teléfono con pantalla OLED de 6.1 pulgadas y doble cámara.'],
  ['prod-003', 'Auriculares Inalámbricos', 'electronics', 89.9, 120, 'Auriculares con cancelación de ruido y estuche de carga.'],
  ['prod-004', 'Monitor 27 4K', 'electronics', 349.0, 18, 'Monitor UHD con panel IPS y conectividad USB-C.'],
  ['prod-005', 'Teclado Mecánico RGB', 'electronics', 119.95, 45, 'Teclado con switches táctiles e iluminación configurable.'],
  ['prod-006', 'Mouse Ergonómico', 'electronics', 39.9, 0, 'Mouse vertical inalámbrico para jornadas largas de trabajo.'],
  ['prod-007', 'Cafetera Espresso', 'home', 199.9, 22, 'Cafetera de 15 bares con vaporizador de leche integrado.'],
  ['prod-008', 'Aspiradora Robot', 'home', 279.0, 9, 'Robot de limpieza con mapeo láser y recarga automática.'],
  ['prod-009', 'Lámpara de Escritorio LED', 'home', 29.95, 80, 'Lámpara regulable con temperatura de color ajustable.'],
  ['prod-010', 'Silla de Oficina Ergonómica', 'home', 249.0, 14, 'Silla con soporte lumbar, apoyabrazos y malla transpirable.'],
  ['prod-011', 'Bicicleta de Montaña', 'sports', 549.0, 7, 'Bicicleta rodado 29 con suspensión delantera y 21 velocidades.'],
  ['prod-012', 'Mancuernas Ajustables', 'sports', 129.9, 26, 'Par de mancuernas ajustables de 2 a 24 kilogramos.'],
  ['prod-013', 'Esterilla de Yoga', 'sports', 24.9, 150, 'Esterilla antideslizante de 6 mm con correa de transporte.'],
  ['prod-014', 'Balón de Fútbol Profesional', 'sports', 34.5, 60, 'Balón tamaño 5 con costuras reforzadas para césped natural.'],
  ['prod-015', 'Clean Code', 'books', 32.0, 40, 'Guía práctica para escribir código legible y mantenible.'],
  ['prod-016', 'El Quijote de la Mancha', 'books', 18.75, 55, 'Edición comentada del clásico de la literatura española.'],
  ['prod-017', 'Diseño de Sistemas Distribuidos', 'books', 45.9, 20, 'Patrones de escalabilidad, consistencia y tolerancia a fallos.'],
  ['prod-018', 'Puzzle 1000 Piezas', 'toys', 16.99, 70, 'Rompecabezas de paisaje con piezas de encaje preciso.'],
  ['prod-019', 'Robot Educativo STEM', 'toys', 79.0, 0, 'Kit de robótica programable para aprender electrónica básica.'],
  ['prod-020', 'Muñeca Artesanal', 'toys', 27.5, 33, 'Muñeca tejida a mano con materiales hipoalergénicos.'],
  ['prod-021', 'Camiseta Básica de Algodón', 'clothing', 14.99, 200, 'Camiseta unisex de algodón peinado en varios colores.'],
  ['prod-022', 'Chaqueta Impermeable', 'clothing', 89.0, 28, 'Chaqueta ligera con capucha y costuras selladas.'],
  ['prod-023', 'Zapatillas Running', 'clothing', 74.95, 42, 'Zapatillas con amortiguación para asfalto y caminatas.'],
  ['prod-024', 'Crema Hidratante Facial', 'beauty', 22.0, 90, 'Crema con ácido hialurónico para piel seca y sensible.'],
  ['prod-025', 'Protector Solar SPF50', 'beauty', 17.5, 110, 'Protector facial de absorción rápida y acabado mate.'],
  ['prod-026', 'Café de Especialidad 1kg', 'grocery', 19.9, 65, 'Grano arábica de tueste medio con notas de cacao.'],
  ['prod-027', 'Aceite de Oliva Virgen Extra', 'grocery', 12.4, 85, 'Aceite de primera prensada en frío, botella de 750 ml.'],
  ['prod-028', 'Smart TV 55', 'electronics', 699.0, 11, 'Televisor 4K con HDR, aplicaciones integradas y control por voz.'],
  ['prod-029', 'Set de Sartenes Antiadherentes', 'home', 79.9, 24, 'Juego de tres sartenes con recubrimiento libre de PFOA.'],
  ['prod-030', 'Mochila Urbana de Viaje', 'sports', 59.9, 38, 'Mochila de 30 litros con compartimento para portátil.'],
  ['prod-031', 'Hub USB-C 8 en 1', 'electronics', 49.9, 75, 'Adaptador con HDMI, lector SD y puertos USB 3.0.'],
  ['prod-032', 'Cien Años de Soledad', 'books', 21.0, 0, 'Novela emblemática del realismo mágico latinoamericano.'],
];

function buildRecord(row: SeedRow, index: number): ProductRecord {
  const [id, name, category, price, stock, description] = row;
  const record = {
    id,
    name,
    price,
    stock,
    category,
    description,
    cost: Math.round(price * 0.6 * 100) / 100,
    supplier: SUPPLIERS[index % SUPPLIERS.length],
  };
  return record as ProductRecord;
}

/** Semilla pública para pruebas que necesiten construir una fuente aislada. */
export const DEFAULT_PRODUCT_SEED: readonly ProductRecord[] = SEED_ROWS.map(buildRecord);

/**
 * Implementación en memoria de la fuente de productos.
 *
 * Entrega copias de sus registros para evitar que consumidores muten el
 * catálogo interno, y permite inyectar una semilla propia o simular fallos
 * de lectura para ejercitar la traducción de errores de infraestructura.
 */
export class InMemoryProductDataSource extends ProductDataSource {
  private readonly records: ProductRecord[];
  private pendingFailure: Error | null = null;

  constructor(seed: readonly ProductRecord[] = DEFAULT_PRODUCT_SEED) {
    super();
    this.records = seed.map((record) => ({ ...record }));
  }

  async findAll(): Promise<ProductRecord[]> {
    this.ensureAvailable();
    return this.records.map((record) => ({ ...record }));
  }

  /** Cantidad de registros disponibles, útil para aserciones de semilla. */
  count(): number {
    return this.records.length;
  }

  /** Categorías presentes en la fuente, ordenadas alfabéticamente. */
  categories(): string[] {
    const unique = new Set(this.records.map((record) => record.category));
    return Array.from(unique).sort((left, right) => left.localeCompare(right));
  }

  /** Fuerza que la próxima lectura falle; sirve para probar CATALOG_UNAVAILABLE. */
  failNextRead(error?: unknown): void {
    this.pendingFailure =
      error instanceof Error
        ? error
        : new Error(typeof error === 'string' ? error : 'Fallo simulado de la fuente de productos.');
  }

  /** Restaura el comportamiento normal de la fuente. */
  clearFailure(): void {
    this.pendingFailure = null;
  }

  private ensureAvailable(): void {
    if (this.pendingFailure !== null) {
      const failure = this.pendingFailure;
      this.pendingFailure = null;
      throw failure;
    }
  }
}

export default InMemoryProductDataSource;