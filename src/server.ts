import type { Server } from 'node:http';
import { createApp } from './app';

export const DEFAULT_PORT = 3000;

const MIN_PORT = 0;
const MAX_PORT = 65_535;

export function resolvePort(rawPort: string | undefined = process.env.PORT): number {
  if (rawPort === undefined || rawPort.trim().length === 0) {
    return DEFAULT_PORT;
  }

  const port = Number(rawPort);

  if (!Number.isInteger(port) || port < MIN_PORT || port > MAX_PORT) {
    throw new RangeError(
      `Invalid PORT value "${rawPort}". Expected an integer between ${MIN_PORT} and ${MAX_PORT}.`,
    );
  }

  return port;
}

function logListeningAddress(server: Server): void {
  const address = server.address();

  if (address === null || typeof address === 'string') {
    console.log('[server] Product catalog API is listening.');
    return;
  }

  console.log(
    `[server] Product catalog API listening on http://localhost:${address.port}`,
  );
}

export function startServer(port: number = resolvePort()): Server {
  const app = createApp();
  const server = app.listen(port);

  server.once('listening', () => {
    logListeningAddress(server);
  });

  server.once('error', (error: NodeJS.ErrnoException) => {
    const code = error.code ?? 'UNKNOWN';
    console.error(`[server] HTTP server error (${code}): ${error.message}`);
    process.exitCode = 1;
  });

  return server;
}

if (require.main === module) {
  try {
    startServer();
  } catch (error) {
    console.error('[server] Unable to initialize the HTTP server.', error);
    process.exitCode = 1;
  }
}

export default startServer;