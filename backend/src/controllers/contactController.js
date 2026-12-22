import { isMongoReady } from '../config/db.js';
import { Contact } from '../models/Contact.js';
import { sendContactEmails } from '../services/emailService.js';
import {
  addFallbackContact,
  generateReferenceId,
  updateFallbackContactEmailStatus,
} from '../services/fallbackStore.js';
import { sendError, sendSuccess } from '../utils/apiResponse.js';

export async function createContact(req, res, next) {
  try {
    const input = req.validatedContact;
    const referenceId = generateReferenceId('CT');
    const now = new Date();
    const mongoConfigured = Boolean((process.env.MONGO_URI || '').trim());

    let saved;
    let storage = 'local-fallback';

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
      try {
        saved = await Contact.create({
          referenceId,
          ...input,
          status: 'new',
          emailNotificationSent: false,
        });
      } catch (dbError) {
        console.error(`[Contact] MongoDB save failed for ${referenceId}:`, dbError?.name, dbError?.message || dbError);
        return sendError(
          res,
          500,
          'We could not save your message right now. Please try again.',
          undefined,
          'DATABASE_ERROR'
        );
      }
      if (!saved || !saved._id || !saved.referenceId) {
        console.error(`[Contact] MongoDB save verification failed for ${referenceId}.`);
        return sendError(
          res,
          500,
          'We could not verify that your message was saved. Please try again.',
          undefined,
          'DATABASE_ERROR'
        );
      }
      storage = 'mongodb';
    } else {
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

    let emailResult = {
      configured: false,
      notificationSent: false,
      confirmationSent: false,
      reason: 'Email delivery status unavailable.',
    };
    try {
      emailResult = await sendContactEmails(saved);
    } catch (emailError) {
      console.error(
        `[Email] Unexpected contact email error for ${referenceId}:`,
        emailError?.message || emailError
      );
      emailResult = {
        configured: true,
        notificationSent: false,
        confirmationSent: false,
        reason: 'Email notification could not be sent.',
      };
    }

    if (emailResult.notificationSent) {
      try {
        if (storage === 'mongodb' && isMongoReady()) {
          await Contact.updateOne({ referenceId }, { $set: { emailNotificationSent: true } });
        } else {
          updateFallbackContactEmailStatus(referenceId, true);
        }
        saved.emailNotificationSent = true;
      } catch (flagError) {
        console.error(
          `[Contact] Failed to update emailNotificationSent flag for ${referenceId}:`,
          flagError?.message || flagError
        );
      }
    }

    return sendSuccess(res, 201, {
      message: 'Your enquiry has been submitted successfully! Our team will contact you soon.',
      storage,
      saved: true,
      emailStatus: emailResult,
      contact: {
        referenceId,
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
