/**
 * Wraps async route handlers so any thrown/rejected error is
 * forwarded to Express's next() instead of requiring try/catch everywhere.
 */
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

export default asyncHandler;
