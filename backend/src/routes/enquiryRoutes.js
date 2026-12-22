import { Router } from 'express';
import {
  changeEnquiryStatus,
  createEnquiry,
  getEnquiriesAdmin,
  removeEnquiry,
} from '../controllers/enquiryController.js';
import { formLimiter } from '../middleware/rateLimiter.js';
import { requireAdmin } from '../middleware/requireAdmin.js';
import { validateEnquiryBody } from '../middleware/validate.js';

export const enquiryRoutes = Router();

// Public enquiry submission endpoint
enquiryRoutes.post('/', formLimiter, validateEnquiryBody, createEnquiry);

// Protected owner-only enquiry management endpoints
enquiryRoutes.get('/', requireAdmin, getEnquiriesAdmin);
enquiryRoutes.patch('/:id/status', requireAdmin, changeEnquiryStatus);
enquiryRoutes.delete('/:id', requireAdmin, removeEnquiry);
