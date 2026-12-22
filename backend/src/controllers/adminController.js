import {
  createSession,
  extractBearerToken,
  getAuthSource,
  isAdminConfigured,
  isValidToken,
  revokeToken,
  setupInitialPasscode,
  verifyPasscode,
} from '../services/adminAuth.js';
import { sendError, sendSuccess } from '../utils/apiResponse.js';

export function getAdminStatus(req, res) {
  const token = extractBearerToken(req);
  return sendSuccess(res, 200, {
    configured: isAdminConfigured(),
    source: getAuthSource(),
    authenticated: isValidToken(token),
  });
}

export function setupAdmin(req, res) {
  if (isAdminConfigured()) {
    return sendError(res, 409, 'Admin passcode is already configured.');
  }
  const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
  if (passcode.length < 6 || passcode.length > 100) {
    return sendError(res, 400, 'Choose a passcode between 6 and 100 characters.');
  }
  const ok = setupInitialPasscode(passcode);
  if (!ok) {
    return sendError(res, 409, 'Admin passcode is already configured.');
  }
  const session = createSession();
  return sendSuccess(res, 201, { token: session.token, expiresAt: session.expiresAt });
}

export function loginAdmin(req, res) {
  if (!isAdminConfigured()) {
    return sendError(res, 400, 'Set up an admin passcode first.');
  }
  const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
  if (!passcode || !verifyPasscode(passcode)) {
    return sendError(res, 401, 'Incorrect admin passcode.');
  }
  const session = createSession();
  return sendSuccess(res, 200, { token: session.token, expiresAt: session.expiresAt });
}

export function logoutAdmin(req, res) {
  revokeToken(extractBearerToken(req));
  return sendSuccess(res, 200, {});
}
