'use strict';

/**
 * AppError – Custom Error Class
 *
 * Extends the native Error class to carry an HTTP status code
 * and an `isOperational` flag that distinguishes known (operational)
 * errors from unexpected programming bugs.
 *
 * Usage:
 *   throw new AppError('Recipe not found.', 404);
 */
class AppError extends Error {
  /**
   * @param {string} message - Human-readable error message
   * @param {number} statusCode - HTTP status code (e.g. 400, 404, 500)
   */
  constructor(message, statusCode) {
    super(message); // Pass message to native Error

    this.statusCode = statusCode;
    // Determine status string based on status code prefix
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    // Operational errors are expected/trusted errors we surface to the client
    this.isOperational = true;

    // Capture a clean stack trace (excludes the constructor frame)
    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;
