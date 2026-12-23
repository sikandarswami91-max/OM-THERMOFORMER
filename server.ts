import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createApiApp } from './backend/src/app.js';
import { connectDatabase } from './backend/src/config/db.js';
import { loadEnvironment } from './backend/src/config/env.js';
import { errorHandler, notFoundApiHandler } from './backend/src/middleware/errorHandler.js';

// Load environment (root .env then backend/.env). Platform-injected variables
// (e.g. Render) always take precedence; secret values are never logged.
loadEnvironment();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DIST_DIR = path.resolve(__dirname, 'dist');
const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

async function startUnifiedServer() {
  await connectDatabase();

  const app = createApiApp({ mountApiNotFound: false });
  app.use('/api', notFoundApiHandler);

  if (isProduction) {
    app.use(express.static(DIST_DIR));
    app.get('*', (_req, res) => {
      const indexHtml = path.resolve(DIST_DIR, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(503).send('Frontend build not found. Run npm run build first.');
      }
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      configFile: path.resolve(__dirname, 'vite.config.ts'),
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.use(errorHandler);

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Server] OM THERMOFORMER frontend + backend ready on http://localhost:${PORT}`);
  });
}

startUnifiedServer().catch((error) => {
  console.error('[Server] Failed to start:', error);
  process.exit(1);
});
