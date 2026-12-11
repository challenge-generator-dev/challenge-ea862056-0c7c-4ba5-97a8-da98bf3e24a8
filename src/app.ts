import express, { type Express, type Response, Router } from 'express';
import type { HealthResponse } from './domain/models/product-view';
import { ProductResponseMapper } from './application/presenters/product-response-mapper';
import { ProductCatalogService } from './application/services/product-catalog-service';
import { ProductQueryEngine } from './application/services/product-query-engine';
import { ProductRequestValidator } from './application/validation/product-request-validator';
import { ProductsController } from './infrastructure/http/controllers/products-controller';
import { httpErrorHandler } from './infrastructure/http/middleware/http-error-handler';
import { InMemoryProductDataSource } from './infrastructure/persistence/in-memory-product-data-source';
import { InMemoryProductRepository } from './infrastructure/persistence/in-memory-product-repository';

export function createApp(): Express {
  const app = express();

  app.disable('x-powered-by');

  // La sonda de salud se registra antes de cualquier middleware con estado externo.
  app.get('/health', (_request, response: Response<HealthResponse>) => {
    response.status(200).json({ status: 'ok' });
  });

  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: false }));

  // Composición de los adaptadores y casos de uso del catálogo.
  const productDataSource = new InMemoryProductDataSource();
  const productRepository = new InMemoryProductRepository(productDataSource);
  const productQueryEngine = new ProductQueryEngine();
  const productCatalog = new ProductCatalogService(productRepository, productQueryEngine);
  const requestValidator = new ProductRequestValidator();
  const productPresenter = new ProductResponseMapper();

  // El controlador es el adaptador HTTP: se instancia con sus puertos y registra sus rutas de lectura.
  const catalogRouter = Router();
  new ProductsController(productCatalog, requestValidator, productPresenter).registerRoutes(
    catalogRouter,
  );
  app.use(catalogRouter);

  // Debe ser el último middleware para recibir errores de rutas y de parseo JSON.
  app.use(httpErrorHandler);

  return app;
}

export default createApp;