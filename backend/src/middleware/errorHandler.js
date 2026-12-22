import { sendError } from '../utils/apiResponse.js';

export function notFoundApiHandler(_req, res) {
  return sendError(res, 404, 'API endpoint not found.');
}

export function errorHandler(err, _req, res, _next) {
  if (err instanceof SyntaxError && 'body' in err) {
    return sendError(res, 400, 'Malformed JSON request body.', undefined, 'INVALID_JSON');
  }
  if (err?.message === 'Not allowed by CORS') {
    return sendError(res, 403, 'Origin not permitted by CORS policy.', undefined, 'CORS_FORBIDDEN');
  }
  if (err?.name === 'ValidationError') {
    const errors = {};
    if (err.errors && typeof err.errors === 'object') {
      for (const [key, detail] of Object.entries(err.errors)) {
        errors[key] = detail?.message || 'Invalid value.';
      }
    }
    return sendError(
      res,
      400,
      'Please check the highlighted fields and try again.',
      Object.keys(errors).length > 0 ? errors : undefined,
      'VALIDATION_ERROR'
    );
  }
  if (err?.code === 11000) {
    return sendError(
      res,
      409,
      'A duplicate submission was detected. Please try again.',
      undefined,
      'DUPLICATE_ENTRY'
    );
  }
  const dbErrorNames = new Set([
    'MongoError',
    'MongoServerError',
    'MongoNetworkError',
    'MongoServerSelectionError',
    'MongooseError',
    'MongooseServerSelectionError',
  ]);
  if (dbErrorNames.has(err?.name)) {
    console.error('[DB Error]', err?.name, err?.message || err);
    return sendError(
      res,
      503,
      'Our database service is temporarily unavailable. Please try again shortly.',
      undefined,
      'DATABASE_ERROR'
    );
  }
  console.error('[API Error]', err?.name || 'Error', err?.message || err);
  return sendError(
    res,
    500,
    'Unexpected server error. Please try again later.',
    undefined,
    'SERVER_ERROR'
  );
}
