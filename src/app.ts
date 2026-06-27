import fastify, { FastifyError } from 'fastify';
import { env } from './config/env.js';

const app = fastify({
  logger: {
    level: env.NODE_ENV === 'development' ? 'debug' : 'info',
  },
});

// Health check route
app.get('/health', async (_request, reply) => {
  return reply.status(200).send({
    status: 'OK',
    message: 'Server is running',
  });
});

// Global Error Handler
app.setErrorHandler((error: FastifyError, request, reply) => {
  // Log the error using Fastify's request-specific logger
  request.log.error(error);

  const statusCode = error.statusCode ?? 500;
  const isClientError = statusCode >= 400 && statusCode < 500;

  return reply.status(statusCode).send({
    statusCode,
    error: error.name || 'InternalServerError',
    message: isClientError ? error.message : 'An unexpected error occurred',
  });
});

export { app };
