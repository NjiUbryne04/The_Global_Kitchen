'use strict';

const AppError = require('../utils/AppError');
const ResponseFormatter = require('../utils/ResponseFormatter');

/**
 * handleCastError
 * Fires when Mongoose cannot cast a value to the required type
 * (e.g., an invalid MongoDB ObjectId like "abc" instead of a valid hex string).
 */
const handleCastError = (err) =>
  new AppError(`Invalid ${err.path}: '${err.value}'. Please provide a valid MongoDB ObjectId.`, 400);

/**
 * handleDuplicateKeyError
 * Fires when a unique index constraint is violated in MongoDB.
 */
const handleDuplicateKeyError = (err) => {
  const field = Object.keys(err.keyValue)[0];
  const value = err.keyValue[field];
  return new AppError(`Duplicate value: '${value}' for field '${field}'. Please use a different value.`, 409);
};

/**
 * handleValidationError
 * Fires when Mongoose schema validation fails (e.g., required field missing).
 * Collects all field-level errors into a single, readable error list.
 */
const handleValidationError = (err) => {
  const errors = Object.values(err.errors).map((el) => ({
    field: el.path,
    message: el.message,
  }));
  return new AppError('Validation failed. Please check the provided data.', 400, errors);
};

/**
 * sendDevelopmentError
 * In development, send the full error including stack trace for easier debugging.
 */
const sendDevelopmentError = (err, res) => {
  return res.status(err.statusCode || 500).json({
    status: err.status || 'error',
    message: err.message,
    stack: err.stack,
    error: err,
  });
};

/**
 * sendProductionError
 * In production, only reveal error details for operational (expected) errors.
 * For unexpected/programming errors, send a generic message to prevent info leakage.
 */
const sendProductionError = (err, res) => {
  if (err.isOperational) {
    return ResponseFormatter.error(res, err.message, err.statusCode, err.errors || null);
  }

  // Unknown/programming error – do not leak details
  console.error('💥 Unexpected Error:', err);
  return ResponseFormatter.error(res, 'Something went wrong. Please try again later.', 500);
};

/**
 * globalErrorHandler – Express Error-Handling Middleware
 *
 * Must be the LAST middleware registered in app.js.
 * Express identifies it as an error handler because it has 4 parameters.
 *
 * @param {Error}  err  - The error object
 * @param {object} req  - Express request
 * @param {object} res  - Express response
 * @param {Function} next - Express next function
 */
const globalErrorHandler = (err, req, res, next) => {
  // Default to 500 if statusCode is not set
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  if (process.env.NODE_ENV === 'development') {
    return sendDevelopmentError(err, res);
  }

  // In production, transform known Mongoose/MongoDB errors into AppErrors
  let handledError = { ...err, message: err.message, name: err.name };

  if (handledError.name === 'CastError') handledError = handleCastError(handledError);
  if (handledError.code === 11000) handledError = handleDuplicateKeyError(handledError);
  if (handledError.name === 'ValidationError') handledError = handleValidationError(handledError);

  return sendProductionError(handledError, res);
};

module.exports = globalErrorHandler;
