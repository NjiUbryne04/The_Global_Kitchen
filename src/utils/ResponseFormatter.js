'use strict';

/**
 * ResponseFormatter – Centralized Response Formatting Utility
 *
 * Provides two static methods for consistent API response shapes:
 *   ResponseFormatter.success(res, data, message, statusCode, meta)
 *   ResponseFormatter.error(res, message, statusCode, errors)
 *
 * Every successful response follows the shape:
 * {
 *   "status": "success",
 *   "message": "...",
 *   "data": { ... },
 *   "meta": { ... }        // optional – used for pagination
 * }
 *
 * Every error response follows:
 * {
 *   "status": "fail" | "error",
 *   "message": "...",
 *   "errors": [ ... ]      // optional – validation details
 * }
 */
class ResponseFormatter {
  /**
   * Send a successful JSON response.
   *
   * @param {object}  res        - Express response object
   * @param {*}       data       - Payload to send (object, array, null)
   * @param {string}  message    - Human-readable success message
   * @param {number}  statusCode - HTTP status code (default: 200)
   * @param {object}  meta       - Optional metadata (pagination, counts, etc.)
   */
  static success(res, data = null, message = 'Success', statusCode = 200, meta = null) {
    const response = {
      status: 'success',
      message,
      data,
    };

    // Attach meta only when provided (e.g., pagination info)
    if (meta) {
      response.meta = meta;
    }

    return res.status(statusCode).json(response);
  }

  /**
   * Send an error JSON response.
   *
   * @param {object}  res        - Express response object
   * @param {string}  message    - Human-readable error message
   * @param {number}  statusCode - HTTP status code (default: 500)
   * @param {Array}   errors     - Optional array of detailed validation errors
   */
  static error(res, message = 'Something went wrong.', statusCode = 500, errors = null) {
    const response = {
      status: `${statusCode}`.startsWith('4') ? 'fail' : 'error',
      message,
    };

    if (errors) {
      response.errors = errors;
    }

    return res.status(statusCode).json(response);
  }
}

module.exports = ResponseFormatter;
