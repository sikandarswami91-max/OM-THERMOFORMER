import { Router } from 'express';
import { getAiStatus, handleAiChat, handleAiSuggest } from '../controllers/aiController.js';
import { aiLimiter } from '../middleware/rateLimiter.js';

export const aiRoutes = Router();

aiRoutes.get('/status', getAiStatus);
aiRoutes.post('/chat', aiLimiter, handleAiChat);
aiRoutes.post('/suggest', aiLimiter, handleAiSuggest);
