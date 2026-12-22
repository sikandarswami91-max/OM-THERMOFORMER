import { Router } from 'express';
import {
  getAdminStatus,
  loginAdmin,
  logoutAdmin,
  setupAdmin,
} from '../controllers/adminController.js';
import { authLimiter } from '../middleware/rateLimiter.js';

export const adminRoutes = Router();

adminRoutes.get('/status', getAdminStatus);
adminRoutes.post('/setup', authLimiter, setupAdmin);
adminRoutes.post('/login', authLimiter, loginAdmin);
adminRoutes.post('/logout', logoutAdmin);
