import { sendError } from '../utils/apiResponse.js';
import { cleanText, isValidEmail, normalizePhoneDigits } from '../utils/sanitize.js';

const ALLOWED_ENQUIRY_CATEGORIES = new Set([
  'packaging',
  'machinery',
  'raw-materials',
  'custom-dies',
  'general',
]);

const ALLOWED_ENQUIRY_TYPES = new Set([
  'Product Enquiry',
  'Machinery Enquiry',
  'General Enquiry',
]);

export const ALLOWED_ENQUIRY_STATUSES = new Set(['new', 'contacted', 'quoted', 'closed']);

function inferEnquiryTypeFromCategory(category) {
  if (category === 'packaging') return 'Product Enquiry';
  if (category === 'machinery' || category === 'custom-dies') return 'Machinery Enquiry';
  return 'General Enquiry';
}

function extractIdempotencyKey(req, body) {
  const headerVal = typeof req.header === 'function' ? req.header('Idempotency-Key') : '';
  const raw = headerVal || (typeof body?.idempotencyKey === 'string' ? body.idempotencyKey : '');
  const cleaned = cleanText(raw, 128).replace(/[^a-zA-Z0-9_-]/g, '');
  return cleaned.length >= 8 ? cleaned : '';
}

export function validateEnquiryBody(req, res, next) {
  const body = req.body && typeof req.body === 'object' && !Array.isArray(req.body) ? req.body : {};
  const customerName = cleanText(body.customerName ?? body.fullName, 120);
  const companyName = cleanText(body.companyName, 140);
  const mobileNumber = cleanText(body.mobileNumber ?? body.mobile, 30);
  const email = cleanText(body.email, 160).toLowerCase();
  const explicitType = cleanText(body.enquiryType, 40);
  const rawCategory = cleanText(body.enquiryCategory ?? body.category, 40);
  const rawSelectedProduct = cleanText(body.selectedProduct, 160);
  const rawSelectedMachinery = cleanText(body.selectedMachinery, 160);
  const legacyProductName = cleanText(body.productName ?? body.product, 160);
  const quantity = cleanText(body.quantity, 80);
  const message = cleanText(body.message, 1500);

  const errors = {};

  if (customerName.length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const phoneDigits = normalizePhoneDigits(mobileNumber);
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.mobile = 'Please enter a valid 10-digit mobile number.';
  }

  if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  let enquiryType = '';
  if (explicitType) {
    if (!ALLOWED_ENQUIRY_TYPES.has(explicitType)) {
      errors.enquiryType = 'Please select a valid enquiry type.';
    } else {
      enquiryType = explicitType;
    }
  } else if (rawCategory && ALLOWED_ENQUIRY_CATEGORIES.has(rawCategory)) {
    enquiryType = inferEnquiryTypeFromCategory(rawCategory);
  } else {
    errors.enquiryType = 'Please select an enquiry type.';
  }

  let selectedProduct = '';
  let selectedMachinery = '';
  let enquiryCategory = 'general';
  let productName = '';

  if (enquiryType === 'Product Enquiry') {
    selectedProduct = rawSelectedProduct || legacyProductName;
    if (explicitType && !selectedProduct) {
      errors.selectedProduct = 'Please select a product.';
    }
    enquiryCategory = 'packaging';
    productName = selectedProduct;
  } else if (enquiryType === 'Machinery Enquiry') {
    selectedMachinery = rawSelectedMachinery || legacyProductName;
    if (explicitType && !selectedMachinery) {
      errors.selectedMachinery = 'Please select a machinery item.';
    }
    enquiryCategory =
      selectedMachinery.toLowerCase().includes('cutting and sealing dies') ||
      rawCategory === 'custom-dies'
        ? 'custom-dies'
        : 'machinery';
    productName = selectedMachinery;
  } else if (enquiryType === 'General Enquiry') {
    enquiryCategory =
      rawCategory && ALLOWED_ENQUIRY_CATEGORIES.has(rawCategory) ? rawCategory : 'general';
    productName = rawCategory === 'raw-materials' ? legacyProductName : '';
  }

  if (explicitType && message.length < 3) {
    errors.message = 'Please enter your enquiry message.';
  }

  if (Object.keys(errors).length > 0) {
    return sendError(res, 400, 'Please check the highlighted fields.', errors, 'VALIDATION_ERROR');
  }

  const idempotencyKey = extractIdempotencyKey(req, body);

  req.validatedEnquiry = {
    customerName,
    companyName,
    mobileNumber,
    email,
    enquiryCategory,
    enquiryType,
    selectedProduct,
    selectedMachinery,
    productName,
    quantity,
    message,
    ...(idempotencyKey ? { idempotencyKey } : {}),
  };
  return next();
}

export function validateContactBody(req, res, next) {
  const body = req.body && typeof req.body === 'object' && !Array.isArray(req.body) ? req.body : {};
  const name = cleanText(body.name ?? body.fullName, 120);
  const companyName = cleanText(body.companyName, 140);
  const phone = cleanText(body.phone ?? body.mobile, 30);
  const email = cleanText(body.email, 160).toLowerCase();
  const subject = cleanText(body.subject, 160) || 'General Contact Enquiry';
  const message = cleanText(body.message, 1500);

  const errors = {};
  if (name.length < 2) {
    errors.name = 'Please enter your name.';
  }
  const digits = normalizePhoneDigits(phone);
  if (digits.length < 10 || digits.length > 15) {
    errors.phone = 'Please enter a valid 10-digit phone number.';
  }
  if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (message.length < 3) {
    errors.message = 'Please enter a short message.';
  }

  if (Object.keys(errors).length > 0) {
    return sendError(res, 400, 'Please check the highlighted fields.', errors, 'VALIDATION_ERROR');
  }

  const idempotencyKey = extractIdempotencyKey(req, body);

  req.validatedContact = {
    name,
    companyName,
    phone,
    email,
    subject,
    message,
    ...(idempotencyKey ? { idempotencyKey } : {}),
  };
  return next();
}

export function isValidReferenceId(id) {
  return typeof id === 'string' && /^(OT|CT)-[A-Z0-9]{4,16}$/.test(id.trim());
}
