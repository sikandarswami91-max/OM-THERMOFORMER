import { isMongoReady } from '../config/db.js';
import { Enquiry } from '../models/Enquiry.js';
import { ALLOWED_ENQUIRY_STATUSES, isValidReferenceId } from '../middleware/validate.js';
import { generateEnquirySummary } from '../services/aiService.js';
import { isEmailServiceConfigured, sendEnquiryEmails } from '../services/emailService.js';
import {
  addFallbackEnquiry,
  deleteFallbackEnquiry,
  findFallbackEnquiryByIdempotencyKey,
  generateReferenceId,
  listFallbackEnquiries,
  updateFallbackEnquiryEmailStatus,
  updateFallbackEnquiryStatus,
} from '../services/fallbackStore.js';
import { sendError, sendSuccess } from '../utils/apiResponse.js';

function formatEnquiryForClient(doc) {
  const created = doc.createdDate ? new Date(doc.createdDate) : new Date();
  return {
    id: doc.referenceId || doc.id,
    referenceId: doc.referenceId || doc.id,
    submittedAt: created.toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }),
    createdAtIso: created.toISOString(),
    fullName: doc.customerName || doc.fullName || '',
    customerName: doc.customerName || doc.fullName || '',
    companyName: doc.companyName || '',
    mobile: doc.mobileNumber || doc.mobile || '',
    mobileNumber: doc.mobileNumber || doc.mobile || '',
    email: doc.email || '',
    category: doc.enquiryCategory || doc.category || 'general',
    enquiryCategory: doc.enquiryCategory || doc.category || 'general',
    enquiryType:
      doc.enquiryType ||
      (doc.enquiryCategory === 'packaging'
        ? 'Product Enquiry'
        : doc.enquiryCategory === 'machinery' || doc.enquiryCategory === 'custom-dies'
        ? 'Machinery Enquiry'
        : 'General Enquiry'),
    selectedProduct: doc.selectedProduct || '',
    selectedMachinery: doc.selectedMachinery || '',
    product: doc.productName || doc.selectedProduct || doc.selectedMachinery || doc.product || '',
    productName: doc.productName || doc.selectedProduct || doc.selectedMachinery || doc.product || '',
    quantity: doc.quantity || '',
    message: doc.message || '',
    status: doc.status || 'new',
    emailNotificationSent: Boolean(doc.emailNotificationSent),
  };
}

export async function createEnquiry(req, res, next) {
  try {
    const input = req.validatedEnquiry;
    const idempotencyKey = input.idempotencyKey || '';
    const referenceId = generateReferenceId('OT');
    const now = new Date();
    const mongoConfigured = Boolean((process.env.MONGO_URI || '').trim());

    let saved;
    let storage = 'local-fallback';
    let isDuplicate = false;

    if (mongoConfigured) {
      if (!isMongoReady()) {
        console.error(`[Enquiry] Rejecting ${referenceId}: MONGO_URI is configured but MongoDB is disconnected.`);
        return sendError(
          res,
          503,
          'Our database service is temporarily unavailable. Please try again shortly.',
          undefined,
          'DATABASE_ERROR'
        );
      }
      storage = 'mongodb';

      // Idempotency check: return existing enquiry if the same submission key is retried
      if (idempotencyKey) {
        try {
          const existing = await Enquiry.findOne({ idempotencyKey }).lean();
          if (existing) {
            console.log(`[Enquiry] Duplicate submission prevented via idempotency key; returning ${existing.referenceId}.`);
            return sendSuccess(res, 200, {
              message: 'Thank you for your enquiry! Our team will contact you soon.',
              storage,
              saved: true,
              duplicate: true,
              emailStatus: {
                configured: isEmailServiceConfigured(),
                notificationSent: Boolean(existing.emailNotificationSent),
                confirmationSent: false,
                status: existing.emailNotificationSent ? 'sent' : 'queued',
              },
              enquiry: formatEnquiryForClient(existing),
            });
          }
        } catch (lookupError) {
          console.warn('[Enquiry] Idempotency lookup warning:', lookupError?.message || lookupError);
        }
      }

      try {
        saved = await Enquiry.create({
          referenceId,
          ...input,
          status: 'new',
          emailNotificationSent: false,
        });
      } catch (dbError) {
        // Handle concurrent duplicate-key race cleanly
        if (dbError?.code === 11000 && idempotencyKey) {
          const existing = await Enquiry.findOne({ idempotencyKey }).lean();
          if (existing) {
            saved = existing;
            isDuplicate = true;
          }
        }
        if (!saved) {
          console.error(`[Enquiry] MongoDB save failed for ${referenceId}:`, dbError?.name, dbError?.message || dbError);
          return sendError(
            res,
            500,
            'We could not save your enquiry right now. Please try again.',
            undefined,
            'DATABASE_ERROR'
          );
        }
      }
      if (!saved || !saved.referenceId) {
        console.error(`[Enquiry] MongoDB save verification failed for ${referenceId}.`);
        return sendError(
          res,
          500,
          'We could not verify that your enquiry was saved. Please try again.',
          undefined,
          'DATABASE_ERROR'
        );
      }
    } else {
      if (idempotencyKey) {
        const existing = findFallbackEnquiryByIdempotencyKey(idempotencyKey);
        if (existing) {
          return sendSuccess(res, 200, {
            message: 'Thank you for your enquiry! Our team will contact you soon.',
            storage,
            saved: true,
            duplicate: true,
            emailStatus: {
              configured: isEmailServiceConfigured(),
              notificationSent: Boolean(existing.emailNotificationSent),
              confirmationSent: false,
              status: existing.emailNotificationSent ? 'sent' : 'queued',
            },
            enquiry: formatEnquiryForClient(existing),
          });
        }
      }
      try {
        saved = addFallbackEnquiry({
          referenceId,
          ...input,
          status: 'new',
          emailNotificationSent: false,
          createdDate: now.toISOString(),
          updatedDate: now.toISOString(),
        });
      } catch (storeError) {
        console.error(`[Enquiry] Local storage save failed for ${referenceId}:`, storeError?.message || storeError);
        return sendError(
          res,
          500,
          'We could not save your enquiry right now. Please try again.',
          undefined,
          'DATABASE_ERROR'
        );
      }
      if (!saved || !saved.referenceId) {
        return sendError(
          res,
          500,
          'We could not verify that your enquiry was saved. Please try again.',
          undefined,
          'DATABASE_ERROR'
        );
      }
    }

    const emailConfigured = isEmailServiceConfigured();
    const effectiveReferenceId = saved.referenceId || referenceId;

    // Return HTTP response immediately after verified persistence so email latency
    // never blocks the frontend or causes REQUEST_TIMED_OUT.
    if (!isDuplicate && emailConfigured) {
      const savedSnapshot = saved.toObject ? saved.toObject() : { ...saved };
      setImmediate(async () => {
        try {
          // Optional non-PII AI summary (never blocks or fails normal enquiry/email flow)
          let aiSummary = null;
          try {
            aiSummary = await generateEnquirySummary(savedSnapshot);
          } catch (aiError) {
            console.warn(
              `[AI] Enquiry summary skipped for ${effectiveReferenceId}:`,
              aiError?.message || aiError
            );
          }

          const emailResult = await sendEnquiryEmails({
            ...savedSnapshot,
            ...(aiSummary ? { aiSummary } : {}),
          });
          if (emailResult.notificationSent) {
            try {
              if (storage === 'mongodb' && isMongoReady()) {
                await Enquiry.updateOne(
                  { referenceId: effectiveReferenceId },
                  { $set: { emailNotificationSent: true, emailStatus: emailResult.status || 'accepted', resendMessageId: emailResult.messageId || '' } }
                );
              } else {
                updateFallbackEnquiryEmailStatus(effectiveReferenceId, {
              sent: true,
              messageId: emailResult.messageId,
              status: emailResult.status || 'accepted',
            });
              }
            } catch (flagError) {
              console.error(
                `[Enquiry] Failed to update emailNotificationSent flag for ${effectiveReferenceId}:`,
                flagError?.message || flagError
              );
            }
          }
        } catch (emailError) {
          console.error(
            `[Email] Background enquiry email error for ${effectiveReferenceId}:`,
            emailError?.message || emailError
          );
        }
      });
    } else if (!isDuplicate && !emailConfigured) {
      console.warn(
        `[Email] Skipped background email for ${effectiveReferenceId}: email service is not configured.`
      );
    }

    return sendSuccess(res, isDuplicate ? 200 : 201, {
      message: 'Thank you for your enquiry! Our team will contact you soon.',
      storage,
      saved: true,
      ...(isDuplicate ? { duplicate: true } : {}),
      emailStatus: {
        configured: emailConfigured,
        queued: !isDuplicate && emailConfigured,
        notificationSent: Boolean(saved.emailNotificationSent),
        confirmationSent: false,
        status: saved.emailNotificationSent
          ? 'sent'
          : emailConfigured
          ? 'queued'
          : 'not_configured',
        ...(!emailConfigured
          ? { reason: 'Email notifications are not configured on the server.' }
          : {}),
      },
      enquiry: formatEnquiryForClient(saved),
    });
  } catch (error) {
    return next(error);
  }
}

export async function getEnquiriesAdmin(_req, res, next) {
  try {
    const rawItems = isMongoReady()
      ? await Enquiry.find({}).sort({ createdDate: -1 }).limit(500).lean()
      : listFallbackEnquiries();

    const items = rawItems.map(formatEnquiryForClient);
    const stats = {
      total: items.length,
      newCount: items.filter((i) => i.status === 'new').length,
      contactedCount: items.filter((i) => i.status === 'contacted').length,
      quotedCount: items.filter((i) => i.status === 'quoted').length,
      closedCount: items.filter((i) => i.status === 'closed').length,
    };

    return sendSuccess(res, 200, {
      storage: isMongoReady() ? 'mongodb' : 'local-fallback',
      stats,
      items,
    });
  } catch (error) {
    return next(error);
  }
}

export async function changeEnquiryStatus(req, res, next) {
  try {
    const id = String(req.params.id || '').trim();
    const status = typeof req.body?.status === 'string' ? req.body.status.trim() : '';

    if (!isValidReferenceId(id) || !ALLOWED_ENQUIRY_STATUSES.has(status)) {
      return sendError(res, 400, 'Invalid enquiry ID or status value.');
    }

    let updated;
    if (isMongoReady()) {
      updated = await Enquiry.findOneAndUpdate(
        { referenceId: id },
        { $set: { status } },
        { new: true }
      ).lean();
    } else {
      updated = updateFallbackEnquiryStatus(id, status);
    }

    if (!updated) {
      return sendError(res, 404, 'Enquiry not found.');
    }

    return sendSuccess(res, 200, { enquiry: formatEnquiryForClient(updated) });
  } catch (error) {
    return next(error);
  }
}

export async function removeEnquiry(req, res, next) {
  try {
    const id = String(req.params.id || '').trim();
    if (!isValidReferenceId(id)) {
      return sendError(res, 400, 'Invalid enquiry ID.');
    }

    let deleted = false;
    if (isMongoReady()) {
      const result = await Enquiry.deleteOne({ referenceId: id });
      deleted = result.deletedCount > 0;
    } else {
      deleted = deleteFallbackEnquiry(id);
    }

    if (!deleted) {
      return sendError(res, 404, 'Enquiry not found.');
    }

    return sendSuccess(res, 200, { id });
  } catch (error) {
    return next(error);
  }
}
