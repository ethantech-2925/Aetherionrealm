src/index.ts
import Fastify from 'fastify';
import fastifyCors from 'fastify-cors';
import fastifyLogger from 'fastify-logger';
import fastifyRateLimit from 'fastify-rate-limit';
import authRoutes from './api/auth';
import characterRoutes from './api/characters';
import inventoryRoutes from './api/inventory';
import { UserValidation, MeValidation } from './shared/validation';
import { UserCreate } from './shared/dto';

// Create Fastify instance
const app = Fastify({
  logger: { level: 'info' },
  cors: {
    origin: ['*'],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  },
});

// Add plugins
app.register(fastifyCors);
app.register(fastifyLogger);
app.register(fastifyRateLimit, {
  limit: 100,
  window: 60000,
  message: 'Too many requests',
});

// Register routes
app.register(authRoutes);
app.register(characterRoutes);
app.register(inventoryRoutes);

// Add validation middleware
app.addHook('pre-request', async (request, reply) => {
  const authHeader = request.headers.authorization;
  if (authHeader) {
    // TODO: Add JWT token validation here
  }
});

// Health check endpoint
app.get('/health', async (request, reply) => {
  reply.code = 200;
  reply.payload = {
    status: 'OK',
    timestamp: new Date().toISOString()
  };
});

// Start server
const port = process.env.PORT || 3000;
app.listen({ port }, async (err) => {
  if (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
  console.log(`Server running on port ${port}`);
});

export default app;