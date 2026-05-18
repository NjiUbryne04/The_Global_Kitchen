'use strict';

const morgan = require('morgan');

/**
 * requestLogger – HTTP Request Logging Middleware
 *
 * Uses the `morgan` library to log incoming HTTP requests.
 *
 * - In development: uses 'dev' format (colorized, concise)
 * - In production: uses 'combined' format (Apache-style, includes IP and user-agent)
 *
 * Example dev output:
 *   GET /api/v1/recipes 200 12.345 ms - 1024
 */
const requestLogger = morgan(
  process.env.NODE_ENV === 'production' ? 'combined' : 'dev'
);

module.exports = requestLogger;
