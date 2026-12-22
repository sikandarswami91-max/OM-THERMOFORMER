const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Strips control characters, trims whitespace, and caps string length.
 */
export function cleanText(value, maxLength = 200) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLength);
}

/**
 * Escapes HTML special characters for safe Nodemailer HTML email bodies.
 */
export function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function isValidEmail(email) {
  return EMAIL_REGEX.test(cleanText(email, 160));
}

export function normalizePhoneDigits(phone) {
  return cleanText(phone, 30).replace(/\D/g, '');
}

export function isValidSlug(slug) {
  return typeof slug === 'string' && /^[a-z0-9-]{2,80}$/.test(slug.trim());
}
