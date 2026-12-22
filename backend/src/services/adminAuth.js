import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, '../../data');
const AUTH_FILE = path.resolve(DATA_DIR, 'admin-auth.json');
const SESSION_TTL_MS = 8 * 60 * 60 * 1000;

if (!AUTH_FILE.startsWith(DATA_DIR + path.sep)) {
  throw new Error('Invalid auth storage path');
}

const activeSessions = new Map();

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function getEnvPasscode() {
  return (process.env.ADMIN_PASSCODE || '').trim();
}

function readSavedAuth() {
  if (!fs.existsSync(AUTH_FILE)) return null;
  try {
    const parsed = JSON.parse(fs.readFileSync(AUTH_FILE, 'utf8'));
    if (
      parsed &&
      typeof parsed.salt === 'string' &&
      typeof parsed.hash === 'string' &&
      parsed.salt.length >= 16 &&
      parsed.hash.length >= 32
    ) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

function hashPassword(password, saltHex) {
  return crypto.scryptSync(password, Buffer.from(saltHex, 'hex'), 64);
}

function safeEqualHex(a, b) {
  const bufA = Buffer.from(a, 'hex');
  const bufB = Buffer.from(b, 'hex');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function getAuthSource() {
  if (getEnvPasscode().length > 0) return 'env';
  if (readSavedAuth()) return 'setup';
  return 'none';
}

export function isAdminConfigured() {
  return getAuthSource() !== 'none';
}

export function setupInitialPasscode(passcode) {
  if (isAdminConfigured()) return false;
  ensureDir();
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = hashPassword(passcode, salt).toString('hex');
  const temp = path.resolve(DATA_DIR, `admin-auth.${process.pid}.tmp`);
  if (!temp.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid auth temp path');
  }
  fs.writeFileSync(
    temp,
    JSON.stringify({ salt, hash, createdAtIso: new Date().toISOString() }, null, 2),
    { encoding: 'utf8', mode: 0o600 }
  );
  fs.renameSync(temp, AUTH_FILE);
  return true;
}

export function verifyPasscode(candidate) {
  const envPass = getEnvPasscode();
  if (envPass.length > 0) {
    const a = crypto.createHash('sha256').update(candidate).digest();
    const b = crypto.createHash('sha256').update(envPass).digest();
    return crypto.timingSafeEqual(a, b);
  }
  const saved = readSavedAuth();
  if (!saved) return false;
  const computed = hashPassword(candidate, saved.salt).toString('hex');
  return safeEqualHex(computed, saved.hash);
}

export function createSession() {
  const now = Date.now();
  for (const [k, v] of activeSessions.entries()) {
    if (v.expiresAt <= now) activeSessions.delete(k);
  }
  const token = crypto.randomBytes(32).toString('hex');
  const expiresAt = now + SESSION_TTL_MS;
  activeSessions.set(token, { expiresAt });
  return { token, expiresAt };
}

export function extractBearerToken(req) {
  const header = req.headers.authorization;
  if (!header || typeof header !== 'string' || !header.startsWith('Bearer ')) return null;
  const token = header.slice(7).trim();
  return token.length >= 32 ? token : null;
}

export function isValidToken(token) {
  if (!token) return false;
  const session = activeSessions.get(token);
  if (!session) return false;
  if (session.expiresAt <= Date.now()) {
    activeSessions.delete(token);
    return false;
  }
  return true;
}

export function revokeToken(token) {
  if (token) activeSessions.delete(token);
}
