import { Router } from 'express';
import { getCompanyConfig } from '../config/company.js';
import { getDatabaseStatus } from '../config/db.js';
import { VERIFIED_MACHINES, VERIFIED_PRODUCTS } from '../utils/catalogData.js';
import { sendSuccess } from '../utils/apiResponse.js';
import { getAiDiagnostics } from '../services/aiService.js';
import { getEmailDiagnostics, isEmailServiceConfigured } from '../services/emailService.js';
import { adminRoutes } from './adminRoutes.js';
import { aiRoutes } from './aiRoutes.js';
import { contactRoutes } from './contactRoutes.js';
import { enquiryRoutes } from './enquiryRoutes.js';
import { machineRoutes } from './machineRoutes.js';
import { productRoutes } from './productRoutes.js';

export const apiRoutes = Router();

apiRoutes.get('/health', (_req, res) => {
  return sendSuccess(res, 200, {
    status: 'ok',
    service: 'om-thermoformer-backend',
    database: getDatabaseStatus(),
    emailConfigured: isEmailServiceConfigured(),
    timestamp: new Date().toISOString(),
  });
});

// Safe configuration diagnostics (presence booleans only, never secret values).
apiRoutes.get('/config-check', (_req, res) => {
  return sendSuccess(res, 200, {
    status: 'ok',
    service: 'om-thermoformer-backend',
    database: getDatabaseStatus(),
    email: getEmailDiagnostics(),
    ai: getAiDiagnostics(),
    timestamp: new Date().toISOString(),
  });
});

apiRoutes.get('/company', (_req, res) => {
  return sendSuccess(res, 200, { company: getCompanyConfig() });
});

// Unified catalogue endpoint for backward compatibility with frontend
apiRoutes.get('/catalogue', (_req, res) => {
  return sendSuccess(res, 200, {
    counts: {
      all: VERIFIED_PRODUCTS.length + VERIFIED_MACHINES.length,
      products: VERIFIED_PRODUCTS.length,
      machines: VERIFIED_MACHINES.length,
    },
    products: VERIFIED_PRODUCTS,
    machines: VERIFIED_MACHINES,
  });
});

apiRoutes.use('/products', productRoutes);
apiRoutes.use('/machines', machineRoutes);
apiRoutes.use('/enquiries', enquiryRoutes);
apiRoutes.use('/contact', contactRoutes);
apiRoutes.use('/admin', adminRoutes);
apiRoutes.use('/ai', aiRoutes);
