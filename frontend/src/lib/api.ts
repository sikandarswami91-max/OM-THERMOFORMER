import type { EnquiryCategory, EnquirySubmission, EnquiryType } from '../types';
import { SITE_CONFIG } from '../config/siteConfig';
import { COMPANY_INFO } from '../data/siteData';

export type EnquiryStatus = 'new' | 'contacted' | 'quoted' | 'closed';

export interface EmailDeliveryStatus {
  configured?: boolean;
  queued?: boolean;
  notificationSent: boolean;
  confirmationSent: boolean;
  status?: 'queued' | 'sent' | 'not_configured' | 'failed';
  reason?: string;
}

export type SubmissionErrorType =
  | 'network'
  | 'timeout'
  | 'validation'
  | 'rate_limit'
  | 'database'
  | 'server';

export interface BackendEnquiry extends EnquirySubmission {
  createdAtIso: string;
  status: EnquiryStatus;
  emailNotificationSent?: boolean;
}

export interface EnquiryStats {
  total: number;
  newCount: number;
  contactedCount: number;
  quotedCount: number;
  closedCount: number;
}

export interface AdminStatusResponse {
  configured: boolean;
  source: 'env' | 'setup' | 'none';
  authenticated: boolean;
}

export interface SubmitEnquiryPayload {
  fullName: string;
  companyName: string;
  mobile: string;
  email: string;
  category?: EnquiryCategory;
  enquiryType: EnquiryType;
  selectedProduct?: string;
  selectedMachinery?: string;
  product?: string;
  quantity?: string;
  message: string;
  idempotencyKey?: string;
}

export interface SubmitContactPayload {
  name: string;
  email: string;
  mobile?: string;
  subject?: string;
  message: string;
  idempotencyKey?: string;
}

export interface CatalogProduct {
  slug: string;
  name: string;
  category: string;
  description: string;
  specifications: string;
}

export interface CatalogMachine {
  slug: string;
  name: string;
  category: string;
  description: string;
  specifications: string;
}

/**
 * Centralized API base URL sourced from config/siteConfig.ts (VITE_API_URL).
 * Falls back to same-origin relative '/api/*' paths when unified on server.ts.
 */
export const API_BASE_URL = SITE_CONFIG.apiBaseUrl;

export function apiUrl(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${API_BASE_URL}${normalized}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

async function parseJsonSafe(res: Response): Promise<Record<string, unknown>> {
  try {
    return (await res.json()) as Record<string, unknown>;
  } catch {
    return {};
  }
}

export async function fetchProducts(): Promise<CatalogProduct[]> {
  try {
    const res = await fetch(apiUrl('/api/products'));
    if (!res.ok) return [];
    const data = await parseJsonSafe(res);
    return Array.isArray(data.items) ? (data.items as CatalogProduct[]) : [];
  } catch {
    return [];
  }
}

export async function fetchProductBySlug(slug: string): Promise<CatalogProduct | null> {
  try {
    const res = await fetch(apiUrl(`/api/products/${encodeURIComponent(slug)}`));
    if (!res.ok) return null;
    const data = await parseJsonSafe(res);
    return data.product ? (data.product as CatalogProduct) : null;
  } catch {
    return null;
  }
}

export async function fetchMachines(): Promise<CatalogMachine[]> {
  try {
    const res = await fetch(apiUrl('/api/machines'));
    if (!res.ok) return [];
    const data = await parseJsonSafe(res);
    return Array.isArray(data.items) ? (data.items as CatalogMachine[]) : [];
  } catch {
    return [];
  }
}

export async function fetchMachineBySlug(slug: string): Promise<CatalogMachine | null> {
  try {
    const res = await fetch(apiUrl(`/api/machines/${encodeURIComponent(slug)}`));
    if (!res.ok) return null;
    const data = await parseJsonSafe(res);
    return data.machine ? (data.machine as CatalogMachine) : null;
  } catch {
    return null;
  }
}

const SUBMISSION_TIMEOUT_MS = 25000;

function classifySubmissionError(
  status: number,
  data: Record<string, unknown>
): { errorType: SubmissionErrorType; detail: string } {
  const serverCode = typeof data.code === 'string' ? data.code : '';

  if (status === 400 || serverCode === 'VALIDATION_ERROR') {
    return {
      errorType: 'validation',
      detail: 'Please fill all required fields correctly.',
    };
  }
  if (status === 429) {
    return {
      errorType: 'rate_limit',
      detail: 'Too many requests. Please wait and try again.',
    };
  }
  if (serverCode === 'DATABASE_ERROR' || status === 503) {
    return {
      errorType: 'database',
      detail: 'Failed to send enquiry. Please try again.',
    };
  }
  return {
    errorType: 'server',
    detail: 'Failed to send enquiry. Please try again.',
  };
}

function classifyNetworkFailure(error: unknown): {
  errorType: SubmissionErrorType;
  detail: string;
} {
  if (error instanceof DOMException && error.name === 'AbortError') {
    return {
      errorType: 'timeout',
      detail: 'Request timed out. Please try again.',
    };
  }
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return {
      errorType: 'network',
      detail: 'Network error. Please check your connection.',
    };
  }
  return {
    errorType: 'network',
    detail: 'Network error. Please try again.',
  };
}

export async function submitEnquiryToBackend(
  payload: SubmitEnquiryPayload
): Promise<
  | {
      ok: true;
      enquiry: BackendEnquiry;
      message?: string;
      storage?: string;
      emailStatus?: EmailDeliveryStatus;
    }
  | {
      ok: false;
      error: string;
      errorType: SubmissionErrorType;
      errors?: Record<string, string>;
      statusCode?: number;
    }
> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), SUBMISSION_TIMEOUT_MS);

  try {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (payload.idempotencyKey) {
      headers['Idempotency-Key'] = payload.idempotencyKey;
    }
    const res = await fetch(apiUrl('/api/enquiries'), {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    const data = await parseJsonSafe(res);
    const enquiry = data.enquiry as Partial<BackendEnquiry> | undefined;
    const isConfirmedSaved =
      res.ok &&
      data.success === true &&
      data.saved !== false &&
      Boolean(enquiry && typeof enquiry.id === 'string' && enquiry.id.trim());

    if (!isConfirmedSaved) {
      const classified = classifySubmissionError(res.status, data);
      return {
        ok: false,
        error: classified.detail,
        errorType: classified.errorType,
        statusCode: res.status,
        errors:
          data.errors && typeof data.errors === 'object'
            ? (data.errors as Record<string, string>)
            : undefined,
      };
    }

    const rawEmail = data.emailStatus as Partial<EmailDeliveryStatus> | undefined;
    const emailStatus: EmailDeliveryStatus | undefined =
      rawEmail && typeof rawEmail === 'object'
        ? {
            configured: typeof rawEmail.configured === 'boolean' ? rawEmail.configured : undefined,
            queued: typeof rawEmail.queued === 'boolean' ? rawEmail.queued : undefined,
            notificationSent: Boolean(rawEmail.notificationSent),
            confirmationSent: Boolean(rawEmail.confirmationSent),
            status:
              rawEmail.status === 'queued' ||
              rawEmail.status === 'sent' ||
              rawEmail.status === 'not_configured' ||
              rawEmail.status === 'failed'
                ? rawEmail.status
                : undefined,
            reason: typeof rawEmail.reason === 'string' ? rawEmail.reason : undefined,
          }
        : undefined;

    return {
      ok: true,
      enquiry: enquiry as BackendEnquiry,
      message: typeof data.message === 'string' ? data.message : undefined,
      storage: typeof data.storage === 'string' ? data.storage : undefined,
      emailStatus,
    };
  } catch (error) {
    const classified = classifyNetworkFailure(error);
    return {
      ok: false,
      error: classified.detail,
      errorType: classified.errorType,
    };
  } finally {
    clearTimeout(timer);
  }
}

export async function submitContactToBackend(
  payload: SubmitContactPayload
): Promise<
  | {
      ok: true;
      referenceId: string;
      message?: string;
      storage?: string;
      emailStatus?: EmailDeliveryStatus;
    }
  | {
      ok: false;
      error: string;
      errorType: SubmissionErrorType;
      errors?: Record<string, string>;
      statusCode?: number;
    }
> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), SUBMISSION_TIMEOUT_MS);

  try {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (payload.idempotencyKey) {
      headers['Idempotency-Key'] = payload.idempotencyKey;
    }
    const res = await fetch(apiUrl('/api/contact'), {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    const data = await parseJsonSafe(res);
    const contact = data.contact as Record<string, unknown> | undefined;
    const isConfirmedSaved =
      res.ok &&
      data.success === true &&
      data.saved !== false &&
      Boolean(contact && typeof contact.referenceId === 'string' && contact.referenceId.trim());

    if (!isConfirmedSaved) {
      const classified = classifySubmissionError(res.status, data);
      return {
        ok: false,
        error: classified.detail,
        errorType: classified.errorType,
        statusCode: res.status,
        errors:
          data.errors && typeof data.errors === 'object'
            ? (data.errors as Record<string, string>)
            : undefined,
      };
    }

    const rawEmail = data.emailStatus as Partial<EmailDeliveryStatus> | undefined;
    const emailStatus: EmailDeliveryStatus | undefined =
      rawEmail && typeof rawEmail === 'object'
        ? {
            configured: typeof rawEmail.configured === 'boolean' ? rawEmail.configured : undefined,
            queued: typeof rawEmail.queued === 'boolean' ? rawEmail.queued : undefined,
            notificationSent: Boolean(rawEmail.notificationSent),
            confirmationSent: Boolean(rawEmail.confirmationSent),
            status:
              rawEmail.status === 'queued' ||
              rawEmail.status === 'sent' ||
              rawEmail.status === 'not_configured' ||
              rawEmail.status === 'failed'
                ? rawEmail.status
                : undefined,
            reason: typeof rawEmail.reason === 'string' ? rawEmail.reason : undefined,
          }
        : undefined;

    return {
      ok: true,
      referenceId: String(contact?.referenceId),
      message: typeof data.message === 'string' ? data.message : undefined,
      storage: typeof data.storage === 'string' ? data.storage : undefined,
      emailStatus,
    };
  } catch (error) {
    const classified = classifyNetworkFailure(error);
    return {
      ok: false,
      error: classified.detail,
      errorType: classified.errorType,
    };
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchAdminStatus(token: string | null): Promise<AdminStatusResponse | null> {
  try {
    const headers: Record<string, string> = {};
    if (token) headers.Authorization = `Bearer ${token}`;
    const res = await fetch(apiUrl('/api/admin/status'), { headers });
    if (!res.ok) return null;
    return (await res.json()) as AdminStatusResponse;
  } catch {
    return null;
  }
}

export async function setupAdminPasscode(
  passcode: string
): Promise<{ ok: true; token: string } | { ok: false; error: string }> {
  try {
    const res = await fetch(apiUrl('/api/admin/setup'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ passcode }),
    });
    const data = await parseJsonSafe(res);
    if (!res.ok || typeof data.token !== 'string') {
      return {
        ok: false,
        error: typeof data.error === 'string' ? data.error : 'Setup failed.',
      };
    }
    return { ok: true, token: data.token };
  } catch {
    return { ok: false, error: 'Network error during setup.' };
  }
}

export async function loginAdmin(
  passcode: string
): Promise<{ ok: true; token: string } | { ok: false; error: string }> {
  try {
    const res = await fetch(apiUrl('/api/admin/login'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ passcode }),
    });
    const data = await parseJsonSafe(res);
    if (!res.ok || typeof data.token !== 'string') {
      return {
        ok: false,
        error: typeof data.error === 'string' ? data.error : 'Sign-in failed.',
      };
    }
    return { ok: true, token: data.token };
  } catch {
    return { ok: false, error: 'Network error during sign-in.' };
  }
}

export async function logoutAdmin(token: string | null): Promise<void> {
  if (!token) return;
  try {
    await fetch(apiUrl('/api/admin/logout'), {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
  } catch {
    // Ignore logout network error
  }
}

export async function fetchEnquiries(token: string): Promise<
  | {
      ok: true;
      stats: EnquiryStats;
      items: BackendEnquiry[];
    }
  | {
      ok: false;
      unauthorized: boolean;
      error: string;
    }
> {
  try {
    const res = await fetch(apiUrl('/api/enquiries'), {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await parseJsonSafe(res);
    if (res.status === 401) {
      return { ok: false, unauthorized: true, error: 'Session expired. Please sign in again.' };
    }
    if (!res.ok) {
      return {
        ok: false,
        unauthorized: false,
        error: typeof data.error === 'string' ? data.error : 'Failed to load enquiries.',
      };
    }
    return {
      ok: true,
      stats: data.stats as EnquiryStats,
      items: Array.isArray(data.items) ? (data.items as BackendEnquiry[]) : [],
    };
  } catch {
    return { ok: false, unauthorized: false, error: 'Network error loading enquiries.' };
  }
}

export async function updateEnquiryStatusApi(
  token: string,
  id: string,
  status: EnquiryStatus
): Promise<boolean> {
  try {
    const res = await fetch(apiUrl(`/api/enquiries/${encodeURIComponent(id)}/status`), {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function deleteEnquiryApi(token: string, id: string): Promise<boolean> {
  try {
    const res = await fetch(apiUrl(`/api/enquiries/${encodeURIComponent(id)}`), {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.ok;
  } catch {
    return false;
  }
}

export interface AiSuggestionItem {
  slug: string;
  name: string;
  category: string;
  description: string;
  specifications: string;
  enquiryCategory: string;
  type: 'product' | 'machine';
}

export interface AiChatHistoryItem {
  role: 'user' | 'model';
  text: string;
}

export async function sendAiChatMessage(payload: {
  message: string;
  history?: AiChatHistoryItem[];
}): Promise<
  | {
      ok: true;
      reply: string;
      suggestions: AiSuggestionItem[];
      source: 'gemini' | 'catalog-fallback';
    }
  | {
      ok: false;
      error: string;
    }
> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);

  try {
    const res = await fetch(apiUrl('/api/ai/chat'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    const data = await parseJsonSafe(res);

    if (res.status === 429) {
      return {
        ok: false,
        error: 'Too many messages. Please wait a minute and try again.',
      };
    }

    if (!res.ok || data.success !== true || typeof data.reply !== 'string') {
      return {
        ok: false,
        error: 'Unable to respond right now. Please call 9971990101 for help.',
      };
    }

    return {
      ok: true,
      reply: data.reply,
      suggestions: Array.isArray(data.suggestions) ? (data.suggestions as AiSuggestionItem[]) : [],
      source: data.source === 'gemini' ? 'gemini' : 'catalog-fallback',
    };
  } catch {
    return {
      ok: false,
      error: 'Connection issue. Please try again or call 9971990101.',
    };
  } finally {
    clearTimeout(timer);
  }
}
