import dotenv from 'dotenv';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Central, secret-safe environment loader for the OM THERMOFORMER backend.
 *
 * Both server entry points (the root unified server.ts and the standalone
 * backend/server.js) call loadEnvironment() so they load the identical set of
 * environment files. dotenv is used with override: false so variables injected
 * by the hosting platform (Render) always take precedence over .env files, and
 * .env files never overwrite platform secrets. Secret values are never logged.
 */

// This file lives at backend/src/config/env.js -> walk up to the repository root.
const CONFIG_DIR = path.dirname(fileURLToPath(import.meta.url)); // .../backend/src/config
const BACKEND_DIR = path.resolve(CONFIG_DIR, '../..');          // .../backend
const REPO_ROOT = path.resolve(CONFIG_DIR, '../../..');         // repo root (.../OM)

const ROOT_ENV_PATH = path.resolve(REPO_ROOT, '.env');
const BACKEND_ENV_PATH = path.resolve(BACKEND_DIR, '.env');

// Variables whose presence we safely report. Booleans only — never the values.
const EMAIL_VARS = [
  'EMAIL_HOST',
  'EMAIL_PORT',
  'EMAIL_SECURE',
  'EMAIL_USER',
  'EMAIL_PASS',
  'EMAIL_FROM',
  'EMAIL_TO',
];
const OTHER_VARS = ['MONGO_URI', 'FRONTEND_URL', 'APP_URL', 'ADMIN_PASSCODE'];

function isPresent(key) {
  return Boolean(process.env[key] && String(process.env[key]).trim().length > 0);
}

/**
 * Safe presence report: { EMAIL_USER: true, ... } — booleans only, never values.
 */
export function getEnvPresence() {
  const presence = {};
  for (const key of [...EMAIL_VARS, ...OTHER_VARS]) {
    presence[key] = isPresent(key);
  }
  return presence;
}

/**
 * Email-specific presence report (booleans only, never values).
 */
export function getEmailEnvPresence() {
  const presence = {};
  for (const key of EMAIL_VARS) {
    presence[key] = isPresent(key);
  }
  return presence;
}

/**
 * Load environment files once.
 * Order: repo-root .env (APP_URL/ADMIN_PASSCODE/etc.), then backend/.env (email/MONGO_URI/etc.).
 * override: false => platform-injected variables (Render) always win.
 */
export function loadEnvironment() {
  const loaded = [];
  const skipped = [];

  function tryLoad(envPath, label) {
    if (fs.existsSync(envPath)) {
      const result = dotenv.config({ path: envPath, override: false });
      if (result.error) {
        console.warn(
          `[Env] Failed to load ${label} (${envPath}): ${result.error.message}`
        );
        skipped.push(label);
      } else {
        loaded.push(label);
      }
    } else {
      skipped.push(label);
    }
  }

  tryLoad(ROOT_ENV_PATH, 'root .env');
  tryLoad(BACKEND_ENV_PATH, 'backend/.env');

  const presence = getEnvPresence();
  const loadedLabel = loaded.length ? loaded.join(', ') : 'none';
  const skippedLabel = skipped.length ? skipped.join(', ') : 'none';

  console.log(
    `[Env] Environment loaded. Loaded: ${loadedLabel}. ` +
      `Not present (skipped): ${skippedLabel}. ` +
      `Presence (booleans only, values never logged): ${JSON.stringify(presence)}`
  );

  return { loaded, skipped, presence, rootEnvPath: ROOT_ENV_PATH, backendEnvPath: BACKEND_ENV_PATH };
}
