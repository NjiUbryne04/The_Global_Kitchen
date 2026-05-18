'use strict';

const rateLimit = require('express-rate-limit');

/**
 * rateLimiter – Basic Rate Limiting Middleware
 *
 * Uses `express-rate-limit` to protect the API from brute-force attacks
 * and excessive request floods.
 *
 * Configuration:
 *   - Window: 15 minutes
 *   - Max requests per window per IP: 100
 *
 * When the limit is exceeded, the client receives:
 *   HTTP 429 Too Many Requests
 *
 * Headers added to every response:
 *   RateLimit-Limit, RateLimit-Remaining, RateLimit-Reset
 */
const rateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes in milliseconds
  max: 100,                  // Maximum 100 requests per window per IP
  standardHeaders: true,     // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false,      // Disable the deprecated `X-RateLimit-*` headers
  message: {
    status: 'fail',
    message: 'Too many requests from this IP. Please wait 15 minutes and try again.',
  },
});

module.exports = rateLimiter;
