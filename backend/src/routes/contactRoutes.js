import { Router } from 'express';
import { createContact } from '../controllers/contactController.js';
import { formLimiter } from '../middleware/rateLimiter.js';
import { validateContactBody } from '../middleware/validate.js';

export const contactRoutes = Router();

contactRoutes.post('/', formLimiter, validateContactBody, createContact);
