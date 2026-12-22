import { extractBearerToken, isValidToken } from '../services/adminAuth.js';
import { sendError } from '../utils/apiResponse.js';

export function requireAdmin(req, res, next) {
  const token = extractBearerToken(req);
  if (!isValidToken(token)) {
    return sendError(res, 401, 'Owner sign-in required.');
  }
  return next();
}
