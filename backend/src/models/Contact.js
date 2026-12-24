import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema(
  {
    referenceId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    companyName: {
      type: String,
      default: '',
      trim: true,
      maxlength: 140,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
      maxlength: 30,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 160,
    },
    subject: {
      type: String,
      default: 'General Contact Enquiry',
      trim: true,
      maxlength: 160,
    },
    message: {
      type: String,
      default: '',
      trim: true,
      maxlength: 1500,
    },
    status: {
      type: String,
      enum: ['new', 'contacted', 'closed'],
      default: 'new',
    },
    emailNotificationSent: {
      type: Boolean,
      default: false,
    },
    idempotencyKey: {
      type: String,
      trim: true,
      maxlength: 128,
      unique: true,
      sparse: true,
    },
    resendMessageId: {
      type: String,
      trim: true,
      maxlength: 128,
    },
    emailStatus: {
      type: String,
      trim: true,
      maxlength: 40,
    },
  },
  {
    timestamps: { createdAt: 'createdDate', updatedAt: 'updatedDate' },
  }
);

export const Contact = mongoose.models.Contact || mongoose.model('Contact', contactSchema);
