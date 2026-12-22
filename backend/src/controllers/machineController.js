import { isMongoReady } from '../config/db.js';
import { Machine } from '../models/Machine.js';
import { sendError, sendSuccess } from '../utils/apiResponse.js';
import { VERIFIED_MACHINES } from '../utils/catalogData.js';
import { cleanText, isValidSlug } from '../utils/sanitize.js';

export async function listMachines(req, res, next) {
  try {
    const q = cleanText(req.query.q, 80).toLowerCase();

    let machines = VERIFIED_MACHINES;
    if (isMongoReady()) {
      const dbMachines = await Machine.find({ isActive: true }).sort({ name: 1 }).lean();
      if (dbMachines.length > 0) {
        machines = dbMachines;
      }
    }

    const filtered = machines.filter(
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

export async function getMachineBySlug(req, res, next) {
  try {
    const slug = String(req.params.slug || '').trim().toLowerCase();
    if (!isValidSlug(slug)) {
      return sendError(res, 400, 'Invalid machine slug.');
    }

    let machine = null;
    if (isMongoReady()) {
      machine = await Machine.findOne({ slug, isActive: true }).lean();
    }
    if (!machine) {
      machine = VERIFIED_MACHINES.find((m) => m.slug === slug) || null;
    }

    if (!machine) {
      return sendError(res, 404, 'Machine not found.');
    }

    return sendSuccess(res, 200, { machine });
  } catch (error) {
    return next(error);
  }
}
