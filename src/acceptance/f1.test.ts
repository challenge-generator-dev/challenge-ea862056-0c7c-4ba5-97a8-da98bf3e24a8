import type { NextFunction, Request, Response, Router } from 'express';
import { ProductCatalogService } from '../application/services/product-catalog-service';
import { ApplicationError } from '../domain/errors/application-error';
import { ValidationError } from '../domain/errors/validation-error';
import { CatalogPage } from '../domain/models/catalog-page';
import { Product } from '../domain/models/product';
import type { ProductProps } from '../domain/models/product';
import { ProductQuery } from '../domain/models/product-query';
import type { ProductCollectionResponse } from '../domain/models/product-view';
import type { CatalogQuery } from '../domain/ports/catalog-query';
import type { ProductCatalog } from '../domain/ports/product-catalog';
import type { ProductPresenter } from '../domain/ports/product-presenter';
import type { ProductRepository } from '../domain/ports/product-repository';
import type { RequestValidator } from '../domain/ports/request-validator';
import { ProductsController } from '../infrastructure/http/controllers/products-controller';
import { InMemoryProductRepository } from '../infrastructure/persistence/in-memory-product-repository';
import type { ProductDataSource } from '../infrastructure/persistence/product-data-source';
import type { ProductRecord } from '../infrastructure/persistence/product-record';

function buildProduct(id: string, overrides: Partial<ProductProps> = {}): Product {
  return Product.create({
    id,
    name: 'Producto ' + id,
    price: 100,
    stock: 5,
    category: 'general',
    ...overrides,
  });
}

async function captureError(action: () => Promise<unknown>): Promise<unknown> {
  try {
    await action();
  } catch (error) {
    return error;
  }

  throw new Error('Se esperaba que la operación rechazara.');
}

function buildController(
  catalog: ProductCatalog,
  validator: RequestValidator,
  presenter: ProductPresenter,
): ProductsController {
  return new ProductsController(catalog, validator, presenter);
}

function buildResponse(): { status: jest.Mock; json: jest.Mock } {
  const response = { status: jest.fn(), json: jest.fn() };
  response.status.mockReturnValue(response);
  return response;
}

describe('ProductCatalogService', () => {
  it('Lista mediante los puertos del catálogo', async () => {
    const products = [buildProduct('p-1'), buildProduct('p-2')];
    const query = ProductQuery.from({ page: 1, pageSize: 10 });
    const page = new CatalogPage({ products, page: 1, pageSize: 10, total: 2 });
    const repository = {
      list: jest.fn().mockResolvedValue(products),
      findById: jest.fn(),
    };
    const catalogQuery = { execute: jest.fn().mockReturnValue(page) };
    const service = new ProductCatalogService(
      repository as unknown as ProductRepository,
      catalogQuery as unknown as CatalogQuery,
    );

    const result = await service.listProducts(query);

    expect(result).toBe(page);
    expect(repository.list).toHaveBeenCalledTimes(1);
    expect(catalogQuery.execute).toHaveBeenCalledTimes(1);
    expect(catalogQuery.execute).toHaveBeenCalledWith(products, query);
  });

  it('Recupera un producto existente', async () => {
    const product = buildProduct('p-1');
    const repository = {
      list: jest.fn(),
      findById: jest.fn().mockResolvedValue(product),
    };
    const catalogQuery = { execute: jest.fn() };
    const service = new ProductCatalogService(
      repository as unknown as ProductRepository,
      catalogQuery as unknown as CatalogQuery,
    );

    const result = await service.getProductById('p-1');

    expect(result).toBe(product);
    expect(repository.findById).toHaveBeenCalledWith('p-1');
    expect(catalogQuery.execute).not.toHaveBeenCalled();
  });

  it('Informa producto inexistente', async () => {
    const repository = {
      list: jest.fn(),
      findById: jest.fn().mockResolvedValue(null),
    };
    const catalogQuery = { execute: jest.fn() };
    const service = new ProductCatalogService(
      repository as unknown as ProductRepository,
      catalogQuery as unknown as CatalogQuery,
    );

    const error = await captureError(() => service.getProductById('missing'));

    expect(error).toBeInstanceOf(ApplicationError);
    expect((error as ApplicationError).code).toBe('PRODUCT_NOT_FOUND');
    expect(catalogQuery.execute).not.toHaveBeenCalled();
  });

  it('No oculta la indisponibilidad del repositorio', async () => {
    const failure = new ApplicationError('CATALOG_UNAVAILABLE', 'Fuente de catálogo caída.', {
      cause: new Error('conexión rechazada'),
    });
    const repository = {
      list: jest.fn().mockRejectedValue(failure),
      findById: jest.fn(),
    };
    const catalogQuery = { execute: jest.fn() };
    const service = new ProductCatalogService(
      repository as unknown as ProductRepository,
      catalogQuery as unknown as CatalogQuery,
    );

    const error = await captureError(() =>
      service.listProducts(ProductQuery.from({ page: 1, pageSize: 20 })),
    );

    expect(error).toBe(failure);
    expect(catalogQuery.execute).not.toHaveBeenCalled();
  });
});

describe('ProductsController', () => {
  it('Registra solo las rutas de lectura', () => {
    const controller = buildController(
      { listProducts: jest.fn(), getProductById: jest.fn() } as unknown as ProductCatalog,
      { validateListQuery: jest.fn(), validateProductId: jest.fn() } as unknown as RequestValidator,
      { toCollectionResponse: jest.fn(), toDetailResponse: jest.fn() } as unknown as ProductPresenter,
    );
    const router = {
      get: jest.fn(),
      post: jest.fn(),
      put: jest.fn(),
      patch: jest.fn(),
      delete: jest.fn(),
    };

    controller.registerRoutes(router as unknown as Router);

    expect(router.get).toHaveBeenCalledTimes(2);
    expect(router.get.mock.calls[0][0]).toBe('/products');
    expect(router.get.mock.calls[1][0]).toBe('/products/:productId');
    expect(typeof router.get.mock.calls[0][1]).toBe('function');
    expect(typeof router.get.mock.calls[1][1]).toBe('function');
    expect(router.post).not.toHaveBeenCalled();
    expect(router.put).not.toHaveBeenCalled();
    expect(router.patch).not.toHaveBeenCalled();
    expect(router.delete).not.toHaveBeenCalled();
  });

  it('Responde el catálogo con estado 200', async () => {
    const query = ProductQuery.from({ page: 2, pageSize: 10 });
    const page = new CatalogPage({
      products: [buildProduct('p-1')],
      page: 2,
      pageSize: 10,
      total: 1,
    });
    const body: ProductCollectionResponse = {
      items: [{ id: 'p-1', name: 'Producto p-1', price: 100, stock: 5, category: 'general' }],
      page: 2,
      pageSize: 10,
      total: 1,
      totalPages: 1,
    };
    const catalog = {
      listProducts: jest.fn().mockResolvedValue(page),
      getProductById: jest.fn(),
    };
    const validator = {
      validateListQuery: jest.fn().mockReturnValue(query),
      validateProductId: jest.fn(),
    };
    const presenter = {
      toCollectionResponse: jest.fn().mockReturnValue(body),
      toDetailResponse: jest.fn(),
    };
    const controller = buildController(
      catalog as unknown as ProductCatalog,
      validator as unknown as RequestValidator,
      presenter as unknown as ProductPresenter,
    );
    const req = { query: { page: '2', pageSize: '10' } } as unknown as Request;
    const res = buildResponse();
    const next = jest.fn();

    await controller.list(req, res as unknown as Response, next as unknown as NextFunction);

    expect(validator.validateListQuery).toHaveBeenCalledWith(req.query);
    expect(validator.validateListQuery.mock.invocationCallOrder[0]).toBeLessThan(
      catalog.listProducts.mock.invocationCallOrder[0],
    );
    expect(catalog.listProducts).toHaveBeenCalledWith(query);
    expect(presenter.toCollectionResponse).toHaveBeenCalledWith(page);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(body);
    expect(next).not.toHaveBeenCalled();
  });

  it('La entrada inválida no ejecuta el caso de uso', async () => {
    const failure = new ValidationError([
      { field: 'page', message: 'page debe ser un entero positivo' },
    ]);
    const catalog = { listProducts: jest.fn(), getProductById: jest.fn() };
    const validator = {
      validateListQuery: jest.fn().mockImplementation(() => {
        throw failure;
      }),
      validateProductId: jest.fn().mockImplementation(() => {
        throw failure;
      }),
    };
    const presenter = {
      toCollectionResponse: jest.fn(),
      toDetailResponse: jest.fn(),
    };
    const controller = buildController(
      catalog as unknown as ProductCatalog,
      validator as unknown as RequestValidator,
      presenter as unknown as ProductPresenter,
    );
    const listResponse = buildResponse();
    const listNext = jest.fn();

    await controller.list(
      { query: { page: '-1' } } as unknown as Request,
      listResponse as unknown as Response,
      listNext as unknown as NextFunction,
    );

    expect(listNext).toHaveBeenCalledTimes(1);
    expect(listNext).toHaveBeenCalledWith(failure);
    expect(catalog.listProducts).not.toHaveBeenCalled();
    expect(presenter.toCollectionResponse).not.toHaveBeenCalled();
    expect(listResponse.status).not.toHaveBeenCalled();
    expect(listResponse.json).not.toHaveBeenCalled();

    const detailResponse = buildResponse();
    const detailNext = jest.fn();

    await controller.getById(
      { params: { productId: '' } } as unknown as Request,
      detailResponse as unknown as Response,
      detailNext as unknown as NextFunction,
    );

    expect(detailNext).toHaveBeenCalledTimes(1);
    expect(detailNext).toHaveBeenCalledWith(failure);
    expect(catalog.getProductById).not.toHaveBeenCalled();
    expect(presenter.toDetailResponse).not.toHaveBeenCalled();
    expect(detailResponse.status).not.toHaveBeenCalled();
  });
});

describe('InMemoryProductRepository', () => {
  const records = [
    {
      id: 'p-1',
      name: 'Teclado',
      price: 120,
      stock: 4,
      category: 'perifericos',
      description: 'Teclado mecánico',
      cost: 70,
      supplier: 'Acme',
    },
    {
      id: 'p-2',
      name: 'Mouse',
      price: 60,
      stock: 10,
      category: 'perifericos',
      description: 'Mouse inalámbrico',
      cost: 30,
      supplier: 'Acme',
    },
  ];

  it('Adapta los registros de la fuente', async () => {
    const dataSource = {
      findAll: jest.fn().mockResolvedValue(records),
      findById: jest.fn(),
    };
    const repository = new InMemoryProductRepository(
      dataSource as unknown as ProductDataSource,
    );

    const result = await repository.list();

    expect(dataSource.findAll).toHaveBeenCalledTimes(1);
    expect(result).toHaveLength(2);
    expect(result[0]).toBeInstanceOf(Product);
    expect(result[0]).not.toBe(records[0]);
    expect(result[0].toPrimitives()).toMatchObject({
      id: 'p-1',
      name: 'Teclado',
      price: 120,
      stock: 4,
      category: 'perifericos',
    });
    expect(result[1].toPrimitives()).toMatchObject({ id: 'p-2', name: 'Mouse' });
  });

  it('Devuelve null si el producto no existe', async () => {
    const dataSource = {
      findAll: jest.fn(),
      findById: jest.fn().mockResolvedValue(null),
    };
    const repository = new InMemoryProductRepository(
      dataSource as unknown as ProductDataSource,
    );

    const result = await repository.findById('missing');

    expect(result).toBeNull();
    expect(dataSource.findById).toHaveBeenCalledWith('missing');
  });

  it('Traduce fallas de la fuente', async () => {
    const lowLevelError = new Error('connect ECONNREFUSED password=secret');
    const dataSource = {
      findAll: jest.fn().mockRejectedValue(lowLevelError),
      findById: jest.fn().mockRejectedValue(lowLevelError),
    };
    const repository = new InMemoryProductRepository(
      dataSource as unknown as ProductDataSource,
    );

    const listError = await captureError(() => repository.list());

    expect(listError).toBeInstanceOf(ApplicationError);
    expect((listError as ApplicationError).code).toBe('CATALOG_UNAVAILABLE');
    const listCause =
      (listError as ApplicationError).originalCause ??
      (listError as { cause?: unknown }).cause;
    expect(listCause).toBe(lowLevelError);
    expect((listError as ApplicationError).message).not.toContain('secret');

    const findError = await captureError(() => repository.findById('p-1'));

    expect(findError).toBeInstanceOf(ApplicationError);
    expect((findError as ApplicationError).code).toBe('CATALOG_UNAVAILABLE');
    const findCause =
      (findError as ApplicationError).originalCause ??
      (findError as { cause?: unknown }).cause;
    expect(findCause).toBe(lowLevelError);
  });
});