import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema(
  {
    referenceId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true,
    },
    customerName: {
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
    mobileNumber: {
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
    enquiryCategory: {
      type: String,
      required: true,
      enum: ['packaging', 'machinery', 'raw-materials', 'custom-dies', 'general'],
    },
    enquiryType: {
      type: String,
      enum: ['Product Enquiry', 'Machinery Enquiry', 'General Enquiry'],
      default: 'General Enquiry',
      index: true,
    },
    selectedProduct: {
      type: String,
      default: '',
      trim: true,
      maxlength: 160,
    },
    selectedMachinery: {
      type: String,
      default: '',
      trim: true,
      maxlength: 160,
    },
    productName: {
      type: String,
      default: '',
      trim: true,
      maxlength: 160,
    },
    quantity: {
      type: String,
      default: '',
      trim: true,
      maxlength: 80,
    },
    message: {
      type: String,
      default: '',
      trim: true,
      maxlength: 1500,
    },
    status: {
      type: String,
      enum: ['new', 'contacted', 'quoted', 'closed'],
      default: 'new',
      index: true,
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

export const Enquiry = mongoose.models.Enquiry || mongoose.model('Enquiry', enquirySchema);
