import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { errorHandler, notFoundApiHandler } from './middleware/errorHandler.js';
import { generalLimiter } from './middleware/rateLimiter.js';
import { apiRoutes } from './routes/index.js';

function buildAllowedOrigins() {
  const rawList = [process.env.FRONTEND_URL || '', process.env.APP_URL || '']
    .join(',')
    .split(',')
    .map((o) => o.trim().replace(/\/+$/, ''))
    .filter(Boolean);

  const origins = new Set([
    ...rawList,
    'http://localhost:3000',
    'http://localhost:5173',
    'http://127.0.0.1:3000',
    'http://127.0.0.1:5173',
  ]);

  // Automatically allow matching www / apex variant for configured HTTPS custom domains
  for (const item of rawList) {
    try {
      const parsed = new URL(item);
      if (parsed.protocol === 'https:' && !parsed.hostname.endsWith('.vercel.app')) {
        if (parsed.hostname.startsWith('www.')) {
          origins.add(`https://${parsed.hostname.slice(4)}`);
        } else if (parsed.hostname.split('.').length === 2) {
          origins.add(`https://www.${parsed.hostname}`);
        }
      }
    } catch {
      // Ignore malformed env origin entry
    }
  }

  return origins;
}

function createApiCorsMiddleware(allowedOrigins) {
  return cors((req, callback) => {
    const origin = req.header('Origin');
    if (!origin) {
      return callback(null, { origin: false });
    }

    const clean = origin.replace(/\/+$/, '');
    const allowOptions = {
      origin: clean,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization', 'Idempotency-Key'],
      credentials: false,
      maxAge: 600,
    };

    if (allowedOrigins.has(clean)) {
      return callback(null, allowOptions);
    }

    // Permit genuine same-origin requests behind reverse proxies (e.g. Cloud Run / preview iframe)
    try {
      const originHost = new URL(clean).host.toLowerCase();
      const requestHost = String(req.get('x-forwarded-host') || req.get('host') || '')
        .split(',')[0]
        .trim()
        .toLowerCase();
      if (requestHost && originHost === requestHost) {
        return callback(null, allowOptions);
      }
    } catch {
      // Malformed Origin header falls through to rejection
    }

    return callback(new Error('Not allowed by CORS'));
  });
}

export function createApiApp({ mountApiNotFound = true } = {}) {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // Security headers compatible with iframe embedding and Vite dev scripts
  app.use(
    helmet({
      contentSecurityPolicy: false,
      frameguard: false,
      crossOriginEmbedderPolicy: false,
      crossOriginOpenerPolicy: false,
      crossOriginResourcePolicy: { policy: 'cross-origin' },
      referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
      hsts: { maxAge: 31536000, includeSubDomains: true },
    })
  );

  // Strict CORS allowlist scoped strictly to /api so frontend HTML/Vite modules are never blocked
  const apiCors = createApiCorsMiddleware(buildAllowedOrigins());

  app.use(express.json({ limit: '64kb' }));
  // Handle OPTIONS preflight requests cleanly before rate limiting
  app.options('/api/*', apiCors);
  app.use('/api', apiCors, generalLimiter, apiRoutes);

  if (mountApiNotFound) {
    app.use('/api', notFoundApiHandler);
    app.use(errorHandler);
  }

  return app;
}
