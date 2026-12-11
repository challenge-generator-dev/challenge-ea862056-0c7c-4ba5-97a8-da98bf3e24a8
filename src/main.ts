import type { Server } from 'node:http';
import { startServer } from './server';

const SHUTDOWN_TIMEOUT_MS = 10_000;

function registerGracefulShutdown(server: Server): void {
  let shuttingDown = false;

  const handleSignal = (signal: NodeJS.Signals): void => {
    if (shuttingDown) {
      return;
    }

    shuttingDown = true;
    console.log(`[server] Received ${signal}. Closing the HTTP server.`);

    const forceShutdown = setTimeout(() => {
      console.error('[server] Graceful shutdown timed out.');
      process.exit(1);
    }, SHUTDOWN_TIMEOUT_MS);

    forceShutdown.unref();

    server.close((error) => {
      clearTimeout(forceShutdown);

      if (error) {
        console.error('[server] The HTTP server did not close cleanly.', error);
        process.exitCode = 1;
        return;
      }

      console.log('[server] HTTP server closed.');
    });
  };

  process.once('SIGINT', handleSignal);
  process.once('SIGTERM', handleSignal);
}

export function bootstrap(): Server {
  const server = startServer();
  registerGracefulShutdown(server);
  return server;
}

if (require.main === module) {
  try {
    bootstrap();
  } catch (error) {
    console.error('[server] Unable to start the product catalog API.', error);
    process.exitCode = 1;
  }
}