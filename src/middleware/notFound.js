'use strict';

const AppError = require('../utils/AppError');

/**
 * notFoundHandler – 404 Middleware
 *
 * Catches requests to any route that doesn't exist.
 * Creates an AppError and passes it to the global error handler.
 * This should be registered AFTER all valid routes in app.js.
 */
const notFoundHandler = (req, res, next) => {
  const message = `The route '${req.originalUrl}' does not exist on this server.`;
  next(new AppError(message, 404));
};

module.exports = notFoundHandler;
