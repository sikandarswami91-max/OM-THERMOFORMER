import { getCompanyConfig } from '../config/company.js';
import { isMongoReady } from '../config/db.js';
import { Machine } from '../models/Machine.js';
import { Product } from '../models/Product.js';
import { VERIFIED_MACHINES, VERIFIED_PRODUCTS } from '../utils/catalogData.js';
import { cleanText } from '../utils/sanitize.js';

const DEFAULT_GEMINI_MODEL = 'gemini-2.0-flash';
const GEMINI_TIMEOUT_MS = 10_000;
const SUMMARY_TIMEOUT_MS = 8_000;

const RAW_MATERIALS_SUMMARY =
  'PVC, PET, APET, and HIPS thermoplastic sheets and rolls (technical specifications available on request).';

const STOP_WORDS = new Set([
  'the',
  'and',
  'for',
  'with',
  'that',
  'this',
  'from',
  'your',
  'you',
  'have',
  'what',
  'which',
  'about',
  'need',
  'want',
  'tell',
  'please',
  'help',
  'can',
  'are',
  'does',
  'hai',
  'kya',
  'aur',
  'mujhe',
  'chahiye',
  'batao',
  'bhai',
  'mein',
  'ke',
  'ki',
  'ka',
  'ko',
]);

function getGeminiApiKey() {
  return (process.env.GEMINI_API_KEY || '').trim();
}

function getGeminiModel() {
  const configured = (process.env.GEMINI_MODEL || '').trim();
  return /^[a-z0-9._-]+$/i.test(configured) ? configured : DEFAULT_GEMINI_MODEL;
}

export function isAiConfigured() {
  return Boolean(getGeminiApiKey());
}

/**
 * Safe AI diagnostics — never returns secret values.
 */
export function getAiDiagnostics() {
  return {
    configured: isAiConfigured(),
    provider: 'gemini-free-tier',
    model: getGeminiModel(),
  };
}

/**
 * Loads verified products and machines from MongoDB when available,
 * otherwise falls back to the verified static catalog.
 */
export async function loadVerifiedCatalog() {
  let products = VERIFIED_PRODUCTS;
  let machines = VERIFIED_MACHINES;

  if (isMongoReady()) {
    try {
      const [dbProducts, dbMachines] = await Promise.all([
        Product.find({ isActive: { $ne: false } }).lean(),
        Machine.find({ isActive: { $ne: false } }).lean(),
      ]);
      if (Array.isArray(dbProducts) && dbProducts.length > 0) {
        products = dbProducts;
      }
      if (Array.isArray(dbMachines) && dbMachines.length > 0) {
        machines = dbMachines;
      }
    } catch (error) {
      console.warn(
        '[AI] Failed to load catalog from MongoDB; using verified static catalog:',
        error?.message || error
      );
    }
  }

  return { products, machines };
}

function tokenizeQuery(text) {
  return cleanText(text, 600)
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter((token) => token.length >= 2 && !STOP_WORDS.has(token));
}

function normalizeSuggestion(item, type) {
  return {
    slug: String(item.slug || ''),
    name: String(item.name || ''),
    category: String(item.category || (type === 'machine' ? 'Thermoforming Machinery' : 'Packaging Products')),
    description: String(item.description || ''),
    specifications: String(item.specifications || 'Technical Specifications Available on Request'),
    enquiryCategory: String(item.enquiryCategory || (type === 'machine' ? 'machinery' : 'packaging')),
    type,
  };
}

/**
 * Deterministic keyword matcher over verified catalog items only.
 * Never invents products, prices, or technical specifications.
 */
export function suggestRelevantItems(query, catalog, limit = 4) {
  const tokens = tokenizeQuery(query);
  if (tokens.length === 0) return [];

  const allItems = [
    ...catalog.products.map((p) => normalizeSuggestion(p, 'product')),
    ...catalog.machines.map((m) => normalizeSuggestion(m, 'machine')),
  ];

  const scored = allItems
    .map((item) => {
      const nameLower = item.name.toLowerCase();
      const catLower = item.category.toLowerCase();
      const descLower = item.description.toLowerCase();
      let score = 0;

      for (const token of tokens) {
        if (nameLower.includes(token)) score += 5;
        else if (catLower.includes(token)) score += 3;
        else if (descLower.includes(token)) score += 2;
      }

      if (
        tokens.some((t) => ['machine', 'machinery', 'forming', 'press', 'cutting', 'sealing', 'die', 'dies', 'mold'].includes(t)) &&
        item.type === 'machine'
      ) {
        score += 2;
      }
      if (
        tokens.some((t) => ['tray', 'trays', 'blister', 'pack', 'packaging', 'food', 'pharma', 'clamshell', 'esd', 'pcb'].includes(t)) &&
        item.type === 'product'
      ) {
        score += 2;
      }

      return { item, score };
    })
    .filter((entry) => entry.score >= 3)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.item);

  return scored;
}

function buildCatalogContextText(catalog, company) {
  const productLines = catalog.products
    .map(
      (p) =>
        `- [PRODUCT] ${p.name} (${p.category || 'Packaging Products'}): ${p.description} | Specs: ${
          p.specifications || 'Technical Specifications Available on Request'
        }`
    )
    .join('\n');

  const machineLines = catalog.machines
    .map(
      (m) =>
        `- [MACHINE] ${m.name} (${m.category || 'Thermoforming Machinery'}): ${m.description} | Specs: ${
          m.specifications || 'Technical Specifications Available on Request'
        }`
    )
    .join('\n');

  return [
    `COMPANY: ${company.name}`,
    `CONTACT PERSON: ${company.proprietor}`,
    `DIRECT CALL: 9971990101`,
    `WHATSAPP / PHONE: ${company.phoneDisplay}`,
    `ADDRESS: ${company.address}`,
    `RAW MATERIALS: ${RAW_MATERIALS_SUMMARY}`,
    '',
    'VERIFIED PACKAGING PRODUCTS:',
    productLines,
    '',
    'VERIFIED MACHINERY & TOOLING:',
    machineLines,
  ].join('\n');
}

function buildGroundedSystemPrompt(catalog, company) {
  return `You are "OM AI Assistant", the official virtual assistant for ${company.name}.

STRICT RULES:
1. Answer ONLY using the verified company, product, machinery, and raw material information provided below.
2. NEVER invent prices, MOQs, production speeds, dimensions, delivery timelines, warranties, certifications, or unavailable products.
3. If the customer asks for pricing, exact technical specifications, custom quotes, or anything NOT listed below, politely explain that exact details are available on request and invite them to call 9971990101, message on WhatsApp (${company.phoneDisplay}), or submit the Enquiry Form on the website.
4. Keep replies concise (2 to 5 short sentences or clean bullet points), professional, and easy to read on mobile.
5. Reply in the same language the customer uses (English or simple Hinglish/Hindi).
6. Do not ask for or store sensitive passwords or payment details.

VERIFIED WEBSITE DATA:
${buildCatalogContextText(catalog, company)}`;
}

async function callGeminiApi({ systemText, contents, maxOutputTokens = 320, timeoutMs = GEMINI_TIMEOUT_MS }) {
  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    return { ok: false, code: 'NOT_CONFIGURED', status: 0 };
  }

  const model = getGeminiModel();
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify({
        system_instruction: {
          parts: [{ text: systemText }],
        },
        contents,
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens,
        },
      }),
      signal: controller.signal,
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      const status = response.status;
      const errCode = status === 429 ? 'RATE_LIMITED' : 'API_ERROR';
      console.warn(`[AI] Gemini API returned HTTP ${status} (${errCode}).`);
      return { ok: false, code: errCode, status };
    }

    const parts = data?.candidates?.[0]?.content?.parts;
    const text = Array.isArray(parts)
      ? parts
          .map((p) => (typeof p?.text === 'string' ? p.text : ''))
          .join('')
          .trim()
      : '';

    if (!text) {
      return { ok: false, code: 'EMPTY_RESPONSE', status: response.status };
    }

    return { ok: true, text, model };
  } catch (error) {
    const isTimeout = error?.name === 'AbortError' || error?.name === 'TimeoutError';
    console.warn(
      `[AI] Gemini request failed (${isTimeout ? 'TIMEOUT' : 'NETWORK_ERROR'}).`
    );
    return { ok: false, code: isTimeout ? 'TIMEOUT' : 'NETWORK_ERROR', status: 0 };
  } finally {
    clearTimeout(timer);
  }
}

function buildFallbackChatReply(message, suggestions, company) {
  const lower = String(message || '').toLowerCase();

  if (lower.includes('price') || lower.includes('cost') || lower.includes('rate') || lower.includes('quote') || lower.includes('kitna')) {
    return `Pricing and custom quotations are shared directly based on your requirement. Please call ${company.name} on 9971990101, message us on WhatsApp (${company.phoneDisplay}), or submit the Enquiry Form.`;
  }

  if (lower.includes('contact') || lower.includes('phone') || lower.includes('number') || lower.includes('address') || lower.includes('location')) {
    return `You can contact ${company.name} (${company.proprietor}) directly:\n• Direct Call: 9971990101\n• WhatsApp: ${company.phoneDisplay}\n• Address: ${company.address}`;
  }

  if (lower.includes('material') || lower.includes('pvc') || lower.includes('pet') || lower.includes('apet') || lower.includes('hips') || lower.includes('sheet')) {
    return `We supply thermoplastic sheets and rolls in PVC, PET, APET, and HIPS. Technical specifications are available on request. Please call 9971990101 or submit an enquiry for details.`;
  }

  if (suggestions.length > 0) {
    const listText = suggestions
      .map((s) => `• ${s.name} — ${s.specifications}`)
      .join('\n');
    return `Based on our verified catalogue, here are matching options:\n${listText}\n\nFor pricing or exact specifications, please call 9971990101 or use the Enquire button below.`;
  }

  return `I can help with information about OM THERMOFORMER's packaging products, thermoforming machinery, custom cutting/sealing dies, and PVC/PET/APET/HIPS raw materials. For exact specs or pricing, please call 9971990101 or submit the Enquiry Form.`;
}

function sanitizeHistory(rawHistory) {
  if (!Array.isArray(rawHistory)) return [];
  return rawHistory
    .slice(-6)
    .map((entry) => {
      const role = entry?.role === 'model' || entry?.role === 'assistant' ? 'model' : 'user';
      const text = cleanText(entry?.text ?? entry?.content ?? '', 500);
      return text ? { role, parts: [{ text }] } : null;
    })
    .filter(Boolean);
}

/**
 * Generates a grounded OM AI Assistant chat reply plus verified catalog suggestions.
 * Falls back gracefully to verified catalog answers if GEMINI_API_KEY is missing or rate-limited.
 */
export async function generateChatResponse({ message, history = [] }) {
  const cleanMessage = cleanText(message, 600);
  const company = getCompanyConfig();
  const catalog = await loadVerifiedCatalog();
  const suggestions = suggestRelevantItems(cleanMessage, catalog, 4);

  if (!isAiConfigured()) {
    return {
      reply: buildFallbackChatReply(cleanMessage, suggestions, company),
      suggestions,
      source: 'catalog-fallback',
      configured: false,
    };
  }

  const systemText = buildGroundedSystemPrompt(catalog, company);
  const safeHistory = sanitizeHistory(history);
  const contents = [
    ...safeHistory,
    { role: 'user', parts: [{ text: cleanMessage }] },
  ];

  const geminiResult = await callGeminiApi({
    systemText,
    contents,
    maxOutputTokens: 320,
    timeoutMs: GEMINI_TIMEOUT_MS,
  });

  if (!geminiResult.ok) {
    return {
      reply: buildFallbackChatReply(cleanMessage, suggestions, company),
      suggestions,
      source: 'catalog-fallback',
      configured: true,
      fallbackReason: geminiResult.code,
    };
  }

  return {
    reply: geminiResult.text,
    suggestions,
    source: 'gemini',
    configured: true,
    model: geminiResult.model,
  };
}

/**
 * Generates a concise non-PII summary of a customer enquiry for the owner's email notification.
 * Strictly excludes customer name, email, mobile number, and company name from the AI prompt.
 * Never throws: returns null on failure or missing GEMINI_API_KEY.
 */
export async function generateEnquirySummary(enquiry) {
  if (!isAiConfigured()) return null;

  const category = cleanText(String(enquiry?.enquiryCategory || 'general'), 60);
  const type = cleanText(String(enquiry?.enquiryType || 'General Enquiry'), 60);
  const item = cleanText(
    String(enquiry?.selectedProduct || enquiry?.selectedMachinery || enquiry?.productName || ''),
    160
  );
  const quantity = cleanText(String(enquiry?.quantity || ''), 80);
  const message = cleanText(String(enquiry?.message || ''), 800);

  if (!message && !item) return null;

  const systemText =
    'You summarize B2B industrial enquiries for the owner of OM THERMOFORMER. ' +
    'Write 2 short, factual sentences identifying the enquiry category and the customer requirement. ' +
    'Do not invent prices, specs, or details not present in the input. No markdown headings.';

  const nonPiiPrompt = [
    `Category: ${category}`,
    `Type: ${type}`,
    item ? `Selected Item: ${item}` : '',
    quantity ? `Quantity: ${quantity}` : '',
    `Requirement Message: ${message || 'None provided'}`,
  ]
    .filter(Boolean)
    .join('\n');

  const result = await callGeminiApi({
    systemText,
    contents: [{ role: 'user', parts: [{ text: nonPiiPrompt }] }],
    maxOutputTokens: 120,
    timeoutMs: SUMMARY_TIMEOUT_MS,
  });

  if (!result.ok) return null;
  return cleanText(result.text.replace(/\s+/g, ' '), 400) || null;
}
