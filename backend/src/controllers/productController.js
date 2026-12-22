import { isMongoReady } from '../config/db.js';
import { Product } from '../models/Product.js';
import { sendError, sendSuccess } from '../utils/apiResponse.js';
import { VERIFIED_PRODUCTS } from '../utils/catalogData.js';
import { cleanText, isValidSlug } from '../utils/sanitize.js';

export async function listProducts(req, res, next) {
  try {
    const q = cleanText(req.query.q, 80).toLowerCase();

    let products = VERIFIED_PRODUCTS;
    if (isMongoReady()) {
      const dbProducts = await Product.find({ isActive: true }).sort({ name: 1 }).lean();
      if (dbProducts.length > 0) {
        products = dbProducts;
      }
    }

    const filtered = products.filter(
      (item) =>
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );

    return sendSuccess(res, 200, {
      total: filtered.length,
      items: filtered,
    });
  } catch (error) {
    return next(error);
  }
}

export async function getProductBySlug(req, res, next) {
  try {
    const slug = String(req.params.slug || '').trim().toLowerCase();
    if (!isValidSlug(slug)) {
      return sendError(res, 400, 'Invalid product slug.');
    }

    let product = null;
    if (isMongoReady()) {
      product = await Product.findOne({ slug, isActive: true }).lean();
    }
    if (!product) {
      product = VERIFIED_PRODUCTS.find((p) => p.slug === slug) || null;
    }

    if (!product) {
      return sendError(res, 404, 'Product not found.');
    }

    return sendSuccess(res, 200, { product });
  } catch (error) {
    return next(error);
  }
}
