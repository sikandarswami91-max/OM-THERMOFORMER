import { getCompanyConfig } from '../config/company.js';
import { getEmailEnvPresence } from '../config/env.js';
import { escapeHtml, isValidEmail } from '../utils/sanitize.js';

const RESEND_API_URL = 'https://api.resend.com/emails';
const EMAIL_REQUEST_TIMEOUT_MS = 10_000;
const MAX_SEND_ATTEMPTS = 3;
const TESTING_SENDER_EMAIL = 'onboarding@resend.dev';

/**
 * Extracts a clean email address from either "email@example.com"
 * or "Display Name <email@example.com>".
 */
function extractEmailAddress(value) {
  const raw = String(value || '').trim();
  const angleMatch = raw.match(/<([^>]+)>/);
  const candidate = angleMatch ? angleMatch[1].trim() : raw;
  return isValidEmail(candidate) ? candidate : '';
}

function resolveFromEmail() {
  const explicitFrom = (process.env.EMAIL_FROM || '').trim();
  const parsedFrom = extractEmailAddress(explicitFrom);
  if (parsedFrom) return parsedFrom;
  return '';
}

function resolveApiKey() {
  return (process.env.RESEND_API_KEY || '').trim();
}

export function isTestingSender(fromEmail = resolveFromEmail()) {
  return fromEmail.toLowerCase() === TESTING_SENDER_EMAIL;
}

export function isEmailServiceConfigured() {
  const apiKey = resolveApiKey();
  const fromEmail = resolveFromEmail();
  // Require EMAIL_TO to be explicitly configured; do not fall back to the
  // hardcoded default in getCompanyConfig() for the configuration check.
  const ownerTo = extractEmailAddress(process.env.EMAIL_TO || '');
  return Boolean(apiKey && fromEmail && ownerTo);
}

function isRetryableStatus(status) {
  return status === 429 || (status >= 500 && status <= 599);
}

function isTestingRestrictionError(status, message) {
  const lower = String(message || '').toLowerCase();
  return (
    status === 403 ||
    status === 422 ||
    status === 550 ||
    lower.includes('only send testing emails') ||
    lower.includes('verify a domain') ||
    lower.includes('not verified')
  );
}

function sleep(ms) {
  return new Promise((resolve) => {
    const timer = setTimeout(resolve, ms);
    if (typeof timer.unref === 'function') timer.unref();
  });
}

function formatSubmissionTimestamp(dateValue) {
  const date = dateValue ? new Date(dateValue) : new Date();
  const safeDate = Number.isNaN(date.getTime()) ? new Date() : date;
  return safeDate.toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Kolkata',
  });
}

function buildEmailLayout({ title, subtitle, bodyHtml, company }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background-color:#f0f4f8;font-family:Arial,Helvetica,sans-serif;color:#102a43;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f0f4f8;padding:24px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background-color:#ffffff;border:1px solid #d9e2ec;border-radius:6px;overflow:hidden;">
          <tr>
            <td style="background-color:#102a43;padding:20px 24px;border-bottom:3px solid #c9972c;">
              <h1 style="margin:0;font-size:20px;line-height:1.3;color:#ffffff;font-weight:700;">${escapeHtml(company.name)}</h1>
              <p style="margin:4px 0 0;font-size:13px;color:#d9e2ec;">${escapeHtml(subtitle)}</p>
            </td>
          </tr>
          <tr>
            <td style="padding:24px;">
              ${bodyHtml}
            </td>
          </tr>
          <tr>
            <td style="background-color:#f8fafc;padding:16px 24px;border-top:1px solid #d9e2ec;font-size:12px;line-height:1.5;color:#486581;">
              <strong style="color:#102a43;">${escapeHtml(company.name)}</strong><br />
              ${escapeHtml(company.proprietor)} &middot; ${escapeHtml(company.phoneDisplay)}<br />
              ${escapeHtml(company.address)}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

/**
 * Sends a single email through the Resend HTTPS API (port 443).
 * Never logs or exposes the API key. Retries only on transient network/timeout/429/5xx errors.
 * Uses Idempotency-Key so retries cannot cause duplicate email delivery.
 */
async function sendViaResendApi({
  apiKey,
  from,
  to,
  replyTo,
  subject,
  html,
  idempotencyKey,
  contextLabel,
}) {
  const payload = {
    from,
    to: [to],
    subject,
    html,
  };
  if (replyTo && isValidEmail(replyTo)) {
    payload.reply_to = replyTo;
  }

  let lastError = null;

  for (let attempt = 1; attempt <= MAX_SEND_ATTEMPTS; attempt++) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), EMAIL_REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch(RESEND_API_URL, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          ...(idempotencyKey ? { 'Idempotency-Key': idempotencyKey } : {}),
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      const responseText = await response.text().catch(() => '');
      let responseData = null;
      try {
        responseData = responseText ? JSON.parse(responseText) : null;
      } catch {
        responseData = null;
      }

      if (response.ok) {
        const messageId = responseData?.id || 'unknown';
        console.log(
          `[Email] Accepted ${contextLabel} via Resend HTTPS API (messageId=${messageId}, attempt=${attempt}). ` +
            `Note: API acceptance is not delivery confirmation; final status (delivered/bounced/failed) requires Resend webhooks.`
        );
        return { ok: true, messageId, id: messageId, status: 'accepted' };
      }

      const providerMessage =
        (responseData && (responseData.message || responseData.error || responseData.name)) ||
        responseText.slice(0, 240) ||
        `HTTP ${response.status}`;

      const errorCode = responseData?.name || `HTTP_${response.status}`;
      const restricted = isTestingRestrictionError(response.status, providerMessage);

      lastError = {
        ok: false,
        status: response.status,
        code: errorCode,
        message: String(providerMessage).slice(0, 240),
        restricted,
      };

      if (!isRetryableStatus(response.status) || attempt === MAX_SEND_ATTEMPTS) {
        if (restricted) {
          console.error(
            `[Email] Resend rejected ${contextLabel} (${response.status} ${errorCode}): ${lastError.message}. ` +
              `Note: onboarding@resend.dev can only deliver to the email registered with the Resend account; ` +
              `verify a domain in Resend to send to other recipients.`
          );
        } else {
          console.error(
            `[Email] Failed ${contextLabel} (${response.status} ${errorCode}, attempt=${attempt}/${MAX_SEND_ATTEMPTS}): ${lastError.message}`
          );
        }
        return lastError;
      }

      const delayMs = attempt === 1 ? 1000 : 2500;
      console.warn(
        `[Email] Temporary error sending ${contextLabel} (${response.status}), retrying in ${delayMs}ms (attempt=${attempt}/${MAX_SEND_ATTEMPTS})...`
      );
      await sleep(delayMs);
    } catch (error) {
      const isTimeout = error?.name === 'AbortError' || error?.name === 'TimeoutError';
      const code = isTimeout ? 'REQUEST_TIMEOUT' : error?.code || 'NETWORK_ERROR';
      const msg = isTimeout
        ? `Resend API request timed out after ${EMAIL_REQUEST_TIMEOUT_MS}ms`
        : String(error?.message || 'Network error calling Resend API').slice(0, 200);

      lastError = {
        ok: false,
        status: 0,
        code,
        message: msg,
        restricted: false,
      };

      if (attempt === MAX_SEND_ATTEMPTS) {
        console.error(
          `[Email] Failed ${contextLabel} (${code}, attempt=${attempt}/${MAX_SEND_ATTEMPTS}): ${msg}`
        );
        return lastError;
      }

      const delayMs = attempt === 1 ? 1000 : 2500;
      console.warn(
        `[Email] Transient failure sending ${contextLabel} (${code}), retrying in ${delayMs}ms (attempt=${attempt}/${MAX_SEND_ATTEMPTS})...`
      );
      await sleep(delayMs);
    } finally {
      clearTimeout(timeoutId);
    }
  }

  return (
    lastError || {
      ok: false,
      status: 0,
      code: 'UNKNOWN_ERROR',
      message: 'Email delivery failed.',
      restricted: false,
    }
  );
}

const CATEGORY_LABELS = {
  packaging: 'Packaging Products',
  machinery: 'Thermoforming Machinery',
  'raw-materials': 'Raw Materials (PVC, PET, APET, HIPS)',
  'custom-dies': 'Cutting & Sealing Dies',
  general: 'General Enquiry',
};

/**
 * Sends owner notification email and customer confirmation email via Resend HTTPS API (port 443).
 * Never throws: returns a detailed status object so saved enquiries are NEVER lost if email fails.
 */
export async function sendEnquiryEmails(enquiry) {
  const apiKey = resolveApiKey();
  const fromEmail = resolveFromEmail();
  const company = getCompanyConfig();
  const ownerTo = extractEmailAddress(company.email);

  if (!apiKey || !fromEmail || !ownerTo) {
    const presence = getEmailEnvPresence();
    console.warn(
      `[Email] Skipped emails for enquiry ${enquiry.referenceId}: RESEND_API_KEY/EMAIL_FROM/EMAIL_TO not fully configured ` +
        `(presence: key=${presence.RESEND_API_KEY}, from=${presence.EMAIL_FROM}, to=${presence.EMAIL_TO}).`
    );
    return {
      configured: false,
      notificationSent: false,
      confirmationSent: false,
      status: 'not_configured',
      reason: 'Email notifications are not fully configured on the server.',
    };
  }

  const fromAddress = `${company.name} <${fromEmail}>`;
  const categoryLabel = CATEGORY_LABELS[enquiry.enquiryCategory] || enquiry.enquiryCategory || 'General Enquiry';
  const enquiryTypeLabel = enquiry.enquiryType || categoryLabel;
  const selectedItemName =
    enquiry.selectedProduct || enquiry.selectedMachinery || enquiry.productName || '';
  const submittedTimestamp = formatSubmissionTimestamp(enquiry.createdDate);

  const ownerRows = [
    ['Reference ID', enquiry.referenceId],
    ['Full Name', enquiry.customerName],
    ['Company Name', enquiry.companyName || 'Not specified'],
    ['Phone / Mobile', enquiry.mobileNumber],
    ['Email Address', enquiry.email],
    ['Enquiry Category', categoryLabel],
    ['Enquiry Type', enquiryTypeLabel],
    ...(enquiry.selectedProduct ? [['Selected Product', enquiry.selectedProduct]] : []),
    ...(enquiry.selectedMachinery ? [['Selected Machinery', enquiry.selectedMachinery]] : []),
    ...(!enquiry.selectedProduct && !enquiry.selectedMachinery && enquiry.productName
      ? [['Product / Machine', enquiry.productName]]
      : []),
    ...(enquiry.quantity ? [['Quantity', enquiry.quantity]] : []),
    ['Message', enquiry.message || 'No message provided'],
    ['Submitted On', submittedTimestamp],
  ];

  const ownerTableRows = ownerRows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 12px;border:1px solid #d9e2ec;background-color:#f8fafc;font-weight:600;width:36%;font-size:13px;color:#243b53;">${escapeHtml(label)}</td>
          <td style="padding:10px 12px;border:1px solid #d9e2ec;font-size:13px;color:#102a43;white-space:pre-line;">${escapeHtml(value)}</td>
        </tr>`
    )
    .join('');

  const aiSummaryBlock = enquiry.aiSummary
    ? `
      <div style="margin:0 0 18px;padding:12px 14px;background-color:#fbf6e3;border-left:4px solid #d4af37;border-radius:0 4px 4px 0;">
        <p style="margin:0 0 4px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#8c6400;">AI Enquiry Summary</p>
        <p style="margin:0;font-size:13px;line-height:1.5;color:#102a43;">${escapeHtml(enquiry.aiSummary)}</p>
      </div>`
    : '';

  const ownerHtml = buildEmailLayout({
    title: `New Enquiry [${enquiry.referenceId}]`,
    subtitle: 'New Customer Enquiry Notification',
    company,
    bodyHtml: `
      <p style="margin:0 0 16px;font-size:14px;line-height:1.5;color:#243b53;">
        You have received a new <strong>${escapeHtml(enquiryTypeLabel)}</strong> from <strong>${escapeHtml(enquiry.customerName)}</strong>.
      </p>
      ${aiSummaryBlock}
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;margin-bottom:16px;">
        ${ownerTableRows}
      </table>
      <p style="margin:0;font-size:12px;color:#627d98;">
        Tip: You can reply directly to this email to respond to ${escapeHtml(enquiry.customerName)}.
      </p>
    `,
  });

  const ownerResult = await sendViaResendApi({
    apiKey,
    from: fromAddress,
    to: ownerTo,
    replyTo: enquiry.email,
    subject: `New ${enquiryTypeLabel} [${enquiry.referenceId}] — ${enquiry.customerName}`,
    html: ownerHtml,
    idempotencyKey: `${enquiry.referenceId}-owner`,
    contextLabel: `owner enquiry notification (${enquiry.referenceId})`,
  });

  let confirmationResult = { ok: false, restricted: false };
  if (isValidEmail(enquiry.email)) {
    const customerHtml = buildEmailLayout({
      title: `Enquiry Received [${enquiry.referenceId}]`,
      subtitle: 'Enquiry Confirmation',
      company,
      bodyHtml: `
        <p style="margin:0 0 14px;font-size:15px;line-height:1.6;">Dear <strong>${escapeHtml(enquiry.customerName)}</strong>,</p>
        <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#243b53;">
          Thank you for contacting <strong>${escapeHtml(company.name)}</strong>. We have received your
          <strong>${escapeHtml(enquiryTypeLabel)}</strong>${selectedItemName ? ` regarding <strong>${escapeHtml(selectedItemName)}</strong>` : ''}.
        </p>
        <div style="background-color:#f0f4f8;border-left:4px solid #174a7e;padding:12px 16px;margin:0 0 16px;border-radius:0 4px 4px 0;">
          <p style="margin:0;font-size:12px;color:#486581;text-transform:uppercase;letter-spacing:0.06em;">Enquiry Reference ID</p>
          <p style="margin:4px 0 0;font-size:18px;font-weight:700;color:#102a43;font-family:monospace;">${escapeHtml(enquiry.referenceId)}</p>
          <p style="margin:4px 0 0;font-size:12px;color:#627d98;">Submitted on ${escapeHtml(submittedTimestamp)}</p>
        </div>
        <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#243b53;">
          Our team will review your requirements and get back to you shortly. For urgent assistance, feel free to call or WhatsApp us at <strong>${escapeHtml(company.phoneDisplay)}</strong>.
        </p>
      `,
    });

    confirmationResult = await sendViaResendApi({
      apiKey,
      from: fromAddress,
      to: enquiry.email,
      replyTo: ownerTo,
      subject: `Enquiry Received [${enquiry.referenceId}] — ${company.name}`,
      html: customerHtml,
      idempotencyKey: `${enquiry.referenceId}-customer`,
      contextLabel: `customer enquiry confirmation (${enquiry.referenceId})`,
    });
  }

  return {
    configured: true,
    notificationSent: ownerResult.ok,
    confirmationSent: confirmationResult.ok,
    status: ownerResult.ok ? 'accepted' : 'failed',
    messageId: ownerResult.ok ? ownerResult.messageId : undefined,
    confirmationMessageId: confirmationResult.ok ? confirmationResult.messageId : undefined,
    ...(ownerResult.ok
      ? {}
      : {
          reason: ownerResult.restricted
            ? 'Owner email rejected by Resend sender/domain restriction.'
            : 'Owner email notification failed to deliver.',
        }),
    ...(confirmationResult.ok || !isValidEmail(enquiry.email)
      ? {}
      : {
          confirmationError: confirmationResult.restricted
            ? 'Customer confirmation requires a verified domain in Resend.'
            : 'Customer confirmation email failed to deliver.',
        }),
  };
}

/**
 * Sends owner notification email and customer confirmation email for Contact Form via Resend HTTPS API.
 * Never throws.
 */
export async function sendContactEmails(contact) {
  const apiKey = resolveApiKey();
  const fromEmail = resolveFromEmail();
  const company = getCompanyConfig();
  const ownerTo = extractEmailAddress(company.email);

  if (!apiKey || !fromEmail || !ownerTo) {
    const presence = getEmailEnvPresence();
    console.warn(
      `[Email] Skipped emails for contact ${contact.referenceId}: RESEND_API_KEY/EMAIL_FROM/EMAIL_TO not fully configured ` +
        `(presence: key=${presence.RESEND_API_KEY}, from=${presence.EMAIL_FROM}, to=${presence.EMAIL_TO}).`
    );
    return {
      configured: false,
      notificationSent: false,
      confirmationSent: false,
      status: 'not_configured',
      reason: 'Email notifications are not fully configured on the server.',
    };
  }

  const fromAddress = `${company.name} <${fromEmail}>`;
  const submittedTimestamp = formatSubmissionTimestamp(contact.createdDate);

  const ownerRows = [
    ['Reference ID', contact.referenceId],
    ['Name', contact.name],
    ['Company', contact.companyName || 'Not specified'],
    ['Phone', contact.phone],
    ['Email', contact.email],
    ['Subject', contact.subject],
    ['Message', contact.message],
    ['Submitted On', submittedTimestamp],
  ];

  const ownerTableRows = ownerRows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 12px;border:1px solid #d9e2ec;background-color:#f8fafc;font-weight:600;width:32%;font-size:13px;color:#243b53;">${escapeHtml(label)}</td>
          <td style="padding:10px 12px;border:1px solid #d9e2ec;font-size:13px;color:#102a43;white-space:pre-line;">${escapeHtml(value)}</td>
        </tr>`
    )
    .join('');

  const ownerHtml = buildEmailLayout({
    title: `Contact Form [${contact.referenceId}]`,
    subtitle: 'New Contact Message Notification',
    company,
    bodyHtml: `
      <p style="margin:0 0 16px;font-size:14px;line-height:1.5;color:#243b53;">
        You have received a new contact form message from <strong>${escapeHtml(contact.name)}</strong>.
      </p>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
        ${ownerTableRows}
      </table>
    `,
  });

  const ownerResult = await sendViaResendApi({
    apiKey,
    from: fromAddress,
    to: ownerTo,
    replyTo: contact.email,
    subject: `Contact Form [${contact.referenceId}] — ${contact.name}`,
    html: ownerHtml,
    idempotencyKey: `${contact.referenceId}-owner`,
    contextLabel: `owner contact notification (${contact.referenceId})`,
  });

  let confirmationResult = { ok: false, restricted: false };
  if (isValidEmail(contact.email)) {
    const customerHtml = buildEmailLayout({
      title: `Message Received [${contact.referenceId}]`,
      subtitle: 'Message Confirmation',
      company,
      bodyHtml: `
        <p style="margin:0 0 14px;font-size:15px;line-height:1.6;">Dear <strong>${escapeHtml(contact.name)}</strong>,</p>
        <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#243b53;">
          Your message has been received by <strong>${escapeHtml(company.name)}</strong>. Our team will respond as soon as possible.
        </p>
        <div style="background-color:#f0f4f8;border-left:4px solid #174a7e;padding:12px 16px;margin:0 0 16px;border-radius:0 4px 4px 0;">
          <p style="margin:0;font-size:12px;color:#486581;text-transform:uppercase;letter-spacing:0.06em;">Reference ID</p>
          <p style="margin:4px 0 0;font-size:18px;font-weight:700;color:#102a43;font-family:monospace;">${escapeHtml(contact.referenceId)}</p>
          <p style="margin:4px 0 0;font-size:12px;color:#627d98;">Submitted on ${escapeHtml(submittedTimestamp)}</p>
        </div>
      `,
    });

    confirmationResult = await sendViaResendApi({
      apiKey,
      from: fromAddress,
      to: contact.email,
      replyTo: ownerTo,
      subject: `Message Received [${contact.referenceId}] — ${company.name}`,
      html: customerHtml,
      idempotencyKey: `${contact.referenceId}-customer`,
      contextLabel: `customer contact confirmation (${contact.referenceId})`,
    });
  }

  return {
    configured: true,
    notificationSent: ownerResult.ok,
    confirmationSent: confirmationResult.ok,
    status: ownerResult.ok ? 'accepted' : 'failed',
    messageId: ownerResult.ok ? ownerResult.messageId : undefined,
    confirmationMessageId: confirmationResult.ok ? confirmationResult.messageId : undefined,
    ...(ownerResult.ok
      ? {}
      : {
          reason: ownerResult.restricted
            ? 'Owner email rejected by Resend sender/domain restriction.'
            : 'Owner contact email notification failed to deliver.',
        }),
    ...(confirmationResult.ok || !isValidEmail(contact.email)
      ? {}
      : {
          confirmationError: confirmationResult.restricted
            ? 'Customer confirmation requires a verified domain in Resend.'
            : 'Customer confirmation email failed to deliver.',
        }),
  };
}

/**
 * Safe email diagnostics: configured flag + transport + presence booleans. Never returns secret values.
 */
export function getEmailDiagnostics() {
  const presence = getEmailEnvPresence();
  return {
    configured: isEmailServiceConfigured(),
    transport: 'resend-https',
    testingSender: isTestingSender(),
    presence,
  };
}
