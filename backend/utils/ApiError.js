/**
 * Custom error class for predictable, operational errors.
 * Thrown from controllers/services and caught by the centralized error handler.
 */
class ApiError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

export default ApiError;
