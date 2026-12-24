import { isMongoReady } from '../config/db.js';
import { Contact } from '../models/Contact.js';
import { isEmailServiceConfigured, sendContactEmails } from '../services/emailService.js';
import {
  addFallbackContact,
  findFallbackContactByIdempotencyKey,
  generateReferenceId,
  updateFallbackContactEmailStatus,
} from '../services/fallbackStore.js';
import { sendError, sendSuccess } from '../utils/apiResponse.js';

export async function createContact(req, res, next) {
  try {
    const input = req.validatedContact;
    const idempotencyKey = input.idempotencyKey || '';
    const referenceId = generateReferenceId('CT');
    const now = new Date();
    const mongoConfigured = Boolean((process.env.MONGO_URI || '').trim());

    let saved;
    let storage = 'local-fallback';
    let isDuplicate = false;

    if (mongoConfigured) {
      if (!isMongoReady()) {
        console.error(`[Contact] Rejecting ${referenceId}: MONGO_URI is configured but MongoDB is disconnected.`);
        return sendError(
          res,
          503,
          'Our database service is temporarily unavailable. Please try again shortly.',
          undefined,
          'DATABASE_ERROR'
        );
      }
      storage = 'mongodb';

      if (idempotencyKey) {
        try {
          const existing = await Contact.findOne({ idempotencyKey }).lean();
          if (existing) {
            return sendSuccess(res, 200, {
              message: 'Your enquiry has been submitted successfully! Our team will contact you soon.',
              storage,
              saved: true,
              duplicate: true,
              emailStatus: {
                configured: isEmailServiceConfigured(),
                notificationSent: Boolean(existing.emailNotificationSent),
                confirmationSent: false,
                status: existing.emailNotificationSent ? 'sent' : 'queued',
              },
              contact: {
                referenceId: existing.referenceId,
                name: existing.name,
                email: existing.email,
                createdDate: existing.createdDate || now.toISOString(),
                emailNotificationSent: Boolean(existing.emailNotificationSent),
              },
            });
          }
        } catch (lookupError) {
          console.warn('[Contact] Idempotency lookup warning:', lookupError?.message || lookupError);
        }
      }

      try {
        saved = await Contact.create({
          referenceId,
          ...input,
          status: 'new',
          emailNotificationSent: false,
        });
      } catch (dbError) {
        if (dbError?.code === 11000 && idempotencyKey) {
          const existing = await Contact.findOne({ idempotencyKey }).lean();
          if (existing) {
            saved = existing;
            isDuplicate = true;
          }
        }
        if (!saved) {
          console.error(`[Contact] MongoDB save failed for ${referenceId}:`, dbError?.name, dbError?.message || dbError);
          return sendError(
            res,
            500,
            'We could not save your message right now. Please try again.',
            undefined,
            'DATABASE_ERROR'
          );
        }
      }
      if (!saved || !saved.referenceId) {
        console.error(`[Contact] MongoDB save verification failed for ${referenceId}.`);
        return sendError(
          res,
          500,
          'We could not verify that your message was saved. Please try again.',
          undefined,
          'DATABASE_ERROR'
        );
      }
    } else {
      if (idempotencyKey) {
        const existing = findFallbackContactByIdempotencyKey(idempotencyKey);
        if (existing) {
          return sendSuccess(res, 200, {
            message: 'Your enquiry has been submitted successfully! Our team will contact you soon.',
            storage,
            saved: true,
            duplicate: true,
            emailStatus: {
              configured: isEmailServiceConfigured(),
              notificationSent: Boolean(existing.emailNotificationSent),
              confirmationSent: false,
              status: existing.emailNotificationSent ? 'sent' : 'queued',
            },
            contact: {
              referenceId: existing.referenceId,
              name: existing.name,
              email: existing.email,
              createdDate: existing.createdDate || now.toISOString(),
              emailNotificationSent: Boolean(existing.emailNotificationSent),
            },
          });
        }
      }
      try {
        saved = addFallbackContact({
          referenceId,
          ...input,
          status: 'new',
          emailNotificationSent: false,
          createdDate: now.toISOString(),
          updatedDate: now.toISOString(),
        });
      } catch (storeError) {
        console.error(`[Contact] Local storage save failed for ${referenceId}:`, storeError?.message || storeError);
        return sendError(
          res,
          500,
          'We could not save your message right now. Please try again.',
          undefined,
          'DATABASE_ERROR'
        );
      }
      if (!saved || !saved.referenceId) {
        return sendError(
          res,
          500,
          'We could not verify that your message was saved. Please try again.',
          undefined,
          'DATABASE_ERROR'
        );
      }
    }

    const emailConfigured = isEmailServiceConfigured();
    const effectiveReferenceId = saved.referenceId || referenceId;

    if (!isDuplicate && emailConfigured) {
      const savedSnapshot = saved.toObject ? saved.toObject() : { ...saved };
      setImmediate(async () => {
        try {
          const emailResult = await sendContactEmails(savedSnapshot);
          if (emailResult.notificationSent) {
            try {
              if (storage === 'mongodb' && isMongoReady()) {
                await Contact.updateOne(
                  { referenceId: effectiveReferenceId },
                  { $set: { emailNotificationSent: true, emailStatus: emailResult.status || 'accepted', resendMessageId: emailResult.messageId || '' } }
                );
              } else {
                updateFallbackContactEmailStatus(effectiveReferenceId, {
                  sent: true,
                  messageId: emailResult.messageId,
                  status: emailResult.status || 'accepted',
                });
              }
            } catch (flagError) {
              console.error(
                `[Contact] Failed to update emailNotificationSent flag for ${effectiveReferenceId}:`,
                flagError?.message || flagError
              );
            }
          }
        } catch (emailError) {
          console.error(
            `[Email] Background contact email error for ${effectiveReferenceId}:`,
            emailError?.message || emailError
          );
        }
      });
    } else if (!isDuplicate && !emailConfigured) {
      console.warn(
        `[Email] Skipped background email for contact ${effectiveReferenceId}: email service is not configured.`
      );
    }

    return sendSuccess(res, isDuplicate ? 200 : 201, {
      message: 'Your enquiry has been submitted successfully! Our team will contact you soon.',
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
      contact: {
        referenceId: effectiveReferenceId,
        name: saved.name,
        email: saved.email,
        createdDate: saved.createdDate || now.toISOString(),
        emailNotificationSent: Boolean(saved.emailNotificationSent),
      },
    });
  } catch (error) {
    return next(error);
  }
}
