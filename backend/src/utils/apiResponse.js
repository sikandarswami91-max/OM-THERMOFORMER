export function sendSuccess(res, statusCode, payload = {}) {
  return res.status(statusCode).json({
    success: true,
    ...payload,
  });
}

export function sendError(res, statusCode, message, errors = undefined, code = undefined) {
  const body = {
    success: false,
    error: message,
  };
  if (code && typeof code === 'string') {
    body.code = code;
  }
  if (errors && typeof errors === 'object') {
    body.errors = errors;
  }
  return res.status(statusCode).json(body);
}
