import { app } from './app.js';
import { env } from './config/env.js';
import { prisma } from './config/database.js';

const start = async () => {
  try {
    const address = await app.listen({ port: env.PORT, host: '0.0.0.0' });
    app.log.info(`Server listening at ${address}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

const shutdown = async (signal: string) => {
  app.log.info(`Received ${signal}. Starting graceful shutdown...`);

  // Set a fallback timeout to force exit if cleanup takes too long
  const forceShutdownTimeout = setTimeout(() => {
    app.log.error('Graceful shutdown timed out. Forcing exit.');
    process.exit(1);
  }, 10000);

  try {
    // 1. Stop receiving new requests and close active HTTP connections
    await app.close();
    app.log.info('Fastify server closed.');

    // 2. Disconnect from database
    await prisma.$disconnect();
    app.log.info('Prisma database client disconnected.');

    clearTimeout(forceShutdownTimeout);
    app.log.info('Graceful shutdown completed successfully.');
    process.exit(0);
  } catch (err) {
    app.log.error(err as Error, 'Error occurred during graceful shutdown');
    clearTimeout(forceShutdownTimeout);
    process.exit(1);
  }
};

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

start();
