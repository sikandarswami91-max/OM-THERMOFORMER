import { loadEnvironment } from './src/config/env.js';
import { createApiApp } from './src/app.js';
import { connectDatabase, disconnectDatabase } from './src/config/db.js';
import { errorHandler, notFoundApiHandler } from './src/middleware/errorHandler.js';

// Load environment (root .env then backend/.env). Platform-injected variables
// (e.g. Render) always take precedence; secret values are never logged.
loadEnvironment();

const PORT = Number(process.env.PORT || 5000);

async function startStandaloneBackend() {
  await connectDatabase();

  const app = createApiApp({ mountApiNotFound: false });
  app.get('/', (_req, res) => {
    res.json({
      success: true,
      service: 'OM THERMOFORMER Backend API',
      endpoints: [
        'GET /api/health',
        'GET /api/company',
        'GET /api/products',
        'GET /api/products/:slug',
        'GET /api/machines',
        'GET /api/machines/:slug',
        'POST /api/enquiries',
        'POST /api/contact',
      ],
    });
  });
  app.use('/api', notFoundApiHandler);
  app.use(errorHandler);

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Backend] OM THERMOFORMER API listening on port ${PORT}`);
  });

  const shutdown = async (signal) => {
    console.log(`[Backend] ${signal} received. Closing server gracefully...`);
    server.close(async () => {
      await disconnectDatabase();
      process.exit(0);
    });
    setTimeout(() => process.exit(1), 10_000).unref();
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}

startStandaloneBackend().catch((error) => {
  console.error('[Backend] Startup failed:', error);
  process.exit(1);
});
