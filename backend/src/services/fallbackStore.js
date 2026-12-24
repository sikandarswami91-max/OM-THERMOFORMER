import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, '../../data');

function resolveSafeFile(filename) {
  const safeName = path.basename(filename);
  const resolved = path.resolve(DATA_DIR, safeName);
  if (!resolved.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage file path');
  }
  return resolved;
}

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readList(filename) {
  ensureDir();
  const target = resolveSafeFile(filename);
  if (!fs.existsSync(target)) return [];
  try {
    const parsed = JSON.parse(fs.readFileSync(target, 'utf8'));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeList(filename, items) {
  ensureDir();
  const target = resolveSafeFile(filename);
  const temp = resolveSafeFile(`${filename}.${process.pid}.tmp`);
  fs.writeFileSync(temp, JSON.stringify(items, null, 2), { encoding: 'utf8', mode: 0o600 });
  fs.renameSync(temp, target);
}

export function generateReferenceId(prefix = 'OT') {
  return `${prefix}-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
}

export function listFallbackEnquiries() {
  return readList('enquiries.json').sort((a, b) =>
    String(b.createdDate || b.createdAtIso || '').localeCompare(String(a.createdDate || a.createdAtIso || ''))
  );
}

export function addFallbackEnquiry(record) {
  const items = readList('enquiries.json');
  writeList('enquiries.json', [record, ...items].slice(0, 500));
  return record;
}

export function findFallbackEnquiryByIdempotencyKey(idempotencyKey) {
  if (!idempotencyKey) return null;
  const items = readList('enquiries.json');
  return items.find((i) => i.idempotencyKey && i.idempotencyKey === idempotencyKey) || null;
}

export function updateFallbackEnquiryStatus(referenceId, status) {
  const items = readList('enquiries.json');
  const idx = items.findIndex((i) => (i.referenceId || i.id) === referenceId);
  if (idx === -1) return null;
  items[idx] = { ...items[idx], status, updatedDate: new Date().toISOString() };
  writeList('enquiries.json', items);
  return items[idx];
}

export function deleteFallbackEnquiry(referenceId) {
  const items = readList('enquiries.json');
  const next = items.filter((i) => (i.referenceId || i.id) !== referenceId);
  if (next.length === items.length) return false;
  writeList('enquiries.json', next);
  return true;
}

export function updateFallbackEnquiryEmailStatus(referenceId, opts = {}) {
  const items = readList('enquiries.json');
  const idx = items.findIndex((i) => (i.referenceId || i.id) === referenceId);
  if (idx === -1) return null;
  const sent = Boolean(opts.sent);
  items[idx] = {
    ...items[idx],
    emailNotificationSent: sent,
    emailStatus: opts.status || (sent ? 'accepted' : 'not_configured'),
    resendMessageId: opts.messageId || items[idx].resendMessageId || '',
    updatedDate: new Date().toISOString(),
  };
  writeList('enquiries.json', items);
  return items[idx];
}

export function addFallbackContact(record) {
  const items = readList('contacts.json');
  writeList('contacts.json', [record, ...items].slice(0, 500));
  return record;
}

export function findFallbackContactByIdempotencyKey(idempotencyKey) {
  if (!idempotencyKey) return null;
  const items = readList('contacts.json');
  return items.find((i) => i.idempotencyKey && i.idempotencyKey === idempotencyKey) || null;
}

export function updateFallbackContactEmailStatus(referenceId, opts = {}) {
  const items = readList('contacts.json');
  const idx = items.findIndex((i) => (i.referenceId || i.id) === referenceId);
  if (idx === -1) return null;
  const sent = Boolean(opts.sent);
  items[idx] = {
    ...items[idx],
    emailNotificationSent: sent,
    emailStatus: opts.status || (sent ? 'accepted' : 'not_configured'),
    resendMessageId: opts.messageId || items[idx].resendMessageId || '',
    updatedDate: new Date().toISOString(),
  };
  writeList('contacts.json', items);
  return items[idx];
}
