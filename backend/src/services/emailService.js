import nodemailer from 'nodemailer';
import { getCompanyConfig } from '../config/company.js';
import { escapeHtml, isValidEmail } from '../utils/sanitize.js';
import { getEmailEnvPresence } from '../config/env.js';

function resolveFromEmail() {
  const explicitFrom = (process.env.EMAIL_FROM || '').trim();
  if (explicitFrom && isValidEmail(explicitFrom)) return explicitFrom;
  const user = (process.env.EMAIL_USER || '').trim();
  if (user && isValidEmail(user)) return user;
  return '';
}

export function isEmailServiceConfigured() {
  const user = (process.env.EMAIL_USER || '').trim();
  const pass = (process.env.EMAIL_PASS || '').trim();
  const fromEmail = resolveFromEmail();
  return Boolean(user && pass && fromEmail);
}

function createTransporter() {
  const user = (process.env.EMAIL_USER || '').trim();
  const pass = (process.env.EMAIL_PASS || '').trim();
  const fromEmail = resolveFromEmail();
  if (!user || !pass || !fromEmail) return null;

  const host = (process.env.EMAIL_HOST || 'smtp.resend.com').trim();
  const port = Number(process.env.EMAIL_PORT || 465);
  const secure = process.env.EMAIL_SECURE ? process.env.EMAIL_SECURE === 'true' : port === 465;

  return {
    fromEmail,
    transporter: nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 10000,
    }),
  };
}

const CATEGORY_LABELS = {
  packaging: 'Packaging Products',
  machinery: 'Thermoforming Machinery',
  'raw-materials': 'Raw Materials (PVC, PET, APET, HIPS)',
  'custom-dies': 'Cutting & Sealing Dies',
  general: 'General Enquiry',
};

/**
 * Sends owner notification email and optional customer confirmation email via Resend SMTP.
 * Never throws: returns status object so saved enquiries are NEVER lost if SMTP fails.
 */
export async function sendEnquiryEmails(enquiry) {
  const mailer = createTransporter();
  if (!mailer) {
    const presence = getEmailEnvPresence();
    console.warn(
      `[Email] Skipped owner notification for enquiry ${enquiry.referenceId}: EMAIL_USER/EMAIL_PASS/EMAIL_FROM not configured ` +
        `(presence: user=${presence.EMAIL_USER}, pass=${presence.EMAIL_PASS}, from=${presence.EMAIL_FROM}).`
    );
    return {
      configured: false,
      notificationSent: false,
      confirmationSent: false,
      reason: 'Email notifications are not fully configured on the server.',
    };
  }

  const { transporter, fromEmail } = mailer;
  const company = getCompanyConfig();
  const fromAddress = `"${company.name}" <${fromEmail}>`;
  const ownerTo = company.email;
  const categoryLabel = CATEGORY_LABELS[enquiry.enquiryCategory] || enquiry.enquiryCategory;
  const enquiryTypeLabel = enquiry.enquiryType || categoryLabel;
  const selectedItemName =
    enquiry.selectedProduct || enquiry.selectedMachinery || enquiry.productName || '';
  const submittedTimestamp = (enquiry.createdDate ? new Date(enquiry.createdDate) : new Date()).toLocaleString(
    'en-IN',
    {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'Asia/Kolkata',
    }
  );

  let notificationSent = false;
  let confirmationSent = false;

  try {
    await transporter.sendMail({
      from: fromAddress,
      to: ownerTo,
      replyTo: isValidEmail(enquiry.email) ? enquiry.email : undefined,
      subject: `New ${enquiryTypeLabel} [${enquiry.referenceId}] — ${enquiry.customerName}`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #102a43; max-width: 600px;">
          <h2 style="color: #174a7e; margin-bottom: 8px;">New Customer Enquiry — ${escapeHtml(company.name)}</h2>
          <p style="margin: 0 0 16px; color: #486581;">Reference: <strong>${escapeHtml(enquiry.referenceId)}</strong> &middot; Submitted: ${escapeHtml(submittedTimestamp)}</p>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr><td style="padding: 8px; border: 1px solid #d9e2ec;"><strong>Full Name</strong></td><td style="padding: 8px; border: 1px solid #d9e2ec;">${escapeHtml(enquiry.customerName)}</td></tr>
            <tr><td style="padding: 8px; border: 1px solid #d9e2ec;"><strong>Mobile Number</strong></td><td style="padding: 8px; border: 1px solid #d9e2ec;">${escapeHtml(enquiry.mobileNumber)}</td></tr>
            <tr><td style="padding: 8px; border: 1px solid #d9e2ec;"><strong>Email Address</strong></td><td style="padding: 8px; border: 1px solid #d9e2ec;">${escapeHtml(enquiry.email)}</td></tr>
            <tr><td style="padding: 8px; border: 1px solid #d9e2ec;"><strong>Company Name</strong></td><td style="padding: 8px; border: 1px solid #d9e2ec;">${escapeHtml(enquiry.companyName || 'Not specified')}</td></tr>
            <tr><td style="padding: 8px; border: 1px solid #d9e2ec;"><strong>Enquiry Type</strong></td><td style="padding: 8px; border: 1px solid #d9e2ec;">${escapeHtml(enquiryTypeLabel)}</td></tr>
            ${enquiry.selectedProduct ? `<tr><td style="padding: 8px; border: 1px solid #d9e2ec;"><strong>Selected Product</strong></td><td style="padding: 8px; border: 1px solid #d9e2ec;">${escapeHtml(enquiry.selectedProduct)}</td></tr>` : ''}
            ${enquiry.selectedMachinery ? `<tr><td style="padding: 8px; border: 1px solid #d9e2ec;"><strong>Selected Machinery</strong></td><td style="padding: 8px; border: 1px solid #d9e2ec;">${escapeHtml(enquiry.selectedMachinery)}</td></tr>` : ''}
            ${!enquiry.selectedProduct && !enquiry.selectedMachinery && enquiry.productName ? `<tr><td style="padding: 8px; border: 1px solid #d9e2ec;"><strong>Product / Machine</strong></td><td style="padding: 8px; border: 1px solid #d9e2ec;">${escapeHtml(enquiry.productName)}</td></tr>` : ''}
            ${enquiry.quantity ? `<tr><td style="padding: 8px; border: 1px solid #d9e2ec;"><strong>Quantity</strong></td><td style="padding: 8px; border: 1px solid #d9e2ec;">${escapeHtml(enquiry.quantity)}</td></tr>` : ''}
            <tr><td style="padding: 8px; border: 1px solid #d9e2ec;"><strong>Enquiry Message</strong></td><td style="padding: 8px; border: 1px solid #d9e2ec;">${escapeHtml(enquiry.message || 'No message')}</td></tr>
            <tr><td style="padding: 8px; border: 1px solid #d9e2ec;"><strong>Submitted On</strong></td><td style="padding: 8px; border: 1px solid #d9e2ec;">${escapeHtml(submittedTimestamp)}</td></tr>
          </table>
        </div>
      `,
    });
    notificationSent = true;
  } catch (error) {
    console.error(
      `[Email] Owner enquiry notification failed for ${enquiry.referenceId}:`,
      error?.code || 'SMTP_ERROR',
      error?.message || error
    );
  }

  if (isValidEmail(enquiry.email)) {
    try {
      await transporter.sendMail({
        from: fromAddress,
        to: enquiry.email,
        subject: `Enquiry Received [${enquiry.referenceId}] — ${company.name}`,
        html: `
          <div style="font-family: Arial, sans-serif; color: #102a43; max-width: 600px;">
            <h2 style="color: #174a7e;">Thank you for contacting ${escapeHtml(company.name)}</h2>
            <p>Dear ${escapeHtml(enquiry.customerName)},</p>
            <p>We have received your <strong>${escapeHtml(enquiryTypeLabel)}</strong> (Reference: <strong>${escapeHtml(enquiry.referenceId)}</strong>)${selectedItemName ? ` regarding <strong>${escapeHtml(selectedItemName)}</strong>` : ''}.</p>
            <p>Our team will review your requirements and get back to you shortly.</p>
            <p style="margin-top: 20px; font-size: 13px; color: #486581;">
              <strong>${escapeHtml(company.name)}</strong><br />
              ${escapeHtml(company.proprietor)} · ${escapeHtml(company.phoneDisplay)}<br />
              ${escapeHtml(company.address)}
            </p>
          </div>
        `,
      });
      confirmationSent = true;
    } catch (error) {
      console.error(
        `[Email] Customer confirmation failed for ${enquiry.referenceId}:`,
        error?.code || 'SMTP_ERROR',
        error?.message || error
      );
    }
  }

  return {
    configured: true,
    notificationSent,
    confirmationSent,
    ...(!notificationSent ? { reason: 'Owner email notification failed to deliver.' } : {}),
  };
}

export async function sendContactEmails(contact) {
  const mailer = createTransporter();
  if (!mailer) {
    const presence = getEmailEnvPresence();
    console.warn(
      `[Email] Skipped owner notification for contact ${contact.referenceId}: EMAIL_USER/EMAIL_PASS/EMAIL_FROM not configured ` +
        `(presence: user=${presence.EMAIL_USER}, pass=${presence.EMAIL_PASS}, from=${presence.EMAIL_FROM}).`
    );
    return {
      configured: false,
      notificationSent: false,
      confirmationSent: false,
      reason: 'Email notifications are not fully configured on the server.',
    };
  }

  const { transporter, fromEmail } = mailer;
  const company = getCompanyConfig();
  const fromAddress = `"${company.name}" <${fromEmail}>`;
  let notificationSent = false;
  let confirmationSent = false;

  try {
    await transporter.sendMail({
      from: fromAddress,
      to: company.email,
      replyTo: isValidEmail(contact.email) ? contact.email : undefined,
      subject: `Contact Form [${contact.referenceId}] — ${contact.name}`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #102a43; max-width: 600px;">
          <h2 style="color: #174a7e;">New Contact Message — ${escapeHtml(company.name)}</h2>
          <p>Ref: <strong>${escapeHtml(contact.referenceId)}</strong></p>
          <p><strong>Name:</strong> ${escapeHtml(contact.name)}</p>
          <p><strong>Company:</strong> ${escapeHtml(contact.companyName || 'Not specified')}</p>
          <p><strong>Phone:</strong> ${escapeHtml(contact.phone)}</p>
          <p><strong>Email:</strong> ${escapeHtml(contact.email)}</p>
          <p><strong>Subject:</strong> ${escapeHtml(contact.subject)}</p>
          <p><strong>Message:</strong> ${escapeHtml(contact.message)}</p>
        </div>
      `,
    });
    notificationSent = true;
  } catch (error) {
    console.error(
      `[Email] Contact notification failed for ${contact.referenceId}:`,
      error?.code || 'SMTP_ERROR',
      error?.message || error
    );
  }

  if (isValidEmail(contact.email)) {
    try {
      await transporter.sendMail({
        from: fromAddress,
        to: contact.email,
        subject: `Message Received [${contact.referenceId}] — ${company.name}`,
        html: `
          <div style="font-family: Arial, sans-serif; color: #102a43; max-width: 600px;">
            <h2 style="color: #174a7e;">Thank you, ${escapeHtml(contact.name)}</h2>
            <p>Your message (Reference: <strong>${escapeHtml(contact.referenceId)}</strong>) has been received by ${escapeHtml(company.name)}.</p>
            <p>We will respond as soon as possible.</p>
          </div>
        `,
      });
      confirmationSent = true;
    } catch (error) {
      console.error(
        `[Email] Contact confirmation failed for ${contact.referenceId}:`,
        error?.code || 'SMTP_ERROR',
        error?.message || error
      );
    }
  }

  return {
    configured: true,
    notificationSent,
    confirmationSent,
    ...(!notificationSent ? { reason: 'Owner contact email notification failed to deliver.' } : {}),
  };
}

/**
 * Safe email diagnostics: configured flag + presence booleans. Never returns secret values.
 */
export function getEmailDiagnostics() {
  const presence = getEmailEnvPresence();
  return {
    configured: isEmailServiceConfigured(),
    presence,
  };
}
