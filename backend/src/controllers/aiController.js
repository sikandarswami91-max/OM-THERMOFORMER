import {
  generateChatResponse,
  getAiDiagnostics,
  loadVerifiedCatalog,
  suggestRelevantItems,
} from '../services/aiService.js';
import { sendError, sendSuccess } from '../utils/apiResponse.js';
import { cleanText } from '../utils/sanitize.js';

export function getAiStatus(_req, res) {
  return sendSuccess(res, 200, {
    ai: getAiDiagnostics(),
  });
}

export async function handleAiChat(req, res, next) {
  try {
    const body = req.body && typeof req.body === 'object' && !Array.isArray(req.body) ? req.body : {};
    const message = cleanText(body.message, 600);

    if (message.length < 2) {
      return sendError(res, 400, 'Please enter a valid question.', undefined, 'VALIDATION_ERROR');
    }

    const history = Array.isArray(body.history) ? body.history : [];
    const result = await generateChatResponse({ message, history });

    return sendSuccess(res, 200, result);
  } catch (error) {
    return next(error);
  }
}

export async function handleAiSuggest(req, res, next) {
  try {
    const body = req.body && typeof req.body === 'object' && !Array.isArray(req.body) ? req.body : {};
    const query = cleanText(body.query, 300);

    if (query.length < 2) {
      return sendError(res, 400, 'Please describe your requirement.', undefined, 'VALIDATION_ERROR');
    }

    const catalog = await loadVerifiedCatalog();
    const items = suggestRelevantItems(query, catalog, 5);

    return sendSuccess(res, 200, {
      query,
      items,
      note: 'Suggestions are matched strictly from verified OM THERMOFORMER catalogue data.',
    });
  } catch (error) {
    return next(error);
  }
}
