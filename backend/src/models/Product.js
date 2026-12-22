import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 140,
    },
    category: {
      type: String,
      default: 'Packaging Products',
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 800,
    },
    specifications: {
      type: String,
      default: 'Technical Specifications Available on Request',
      trim: true,
    },
    enquiryCategory: {
      type: String,
      default: 'packaging',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export const Product = mongoose.models.Product || mongoose.model('Product', productSchema);
