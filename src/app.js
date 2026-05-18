'use strict';

require('dotenv').config(); // Load environment variables from .env FIRST

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');

const connectDB = require('./config/db');
const recipeRoutes = require('./routes/recipeRoutes');
const requestLogger = require('./middleware/requestLogger');
const rateLimiter = require('./middleware/rateLimiter');
const notFoundHandler = require('./middleware/notFound');
const globalErrorHandler = require('./middleware/errorHandler');

// ── Initialize Express App ────────────────────────────────────────────────────
const app = express();

// ── Connect to MongoDB ────────────────────────────────────────────────────────
connectDB();

// ── Security Middleware ───────────────────────────────────────────────────────
// Helmet sets various HTTP security headers (XSS, clickjacking, etc.)
app.use(helmet());

// CORS – Allow cross-origin requests
// In production, restrict `origin` to your frontend domain
app.use(
  cors({
    origin: process.env.NODE_ENV === 'production'
      ? process.env.ALLOWED_ORIGIN || '*'
      : '*',
    methods: ['GET', 'POST', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// ── Rate Limiting ─────────────────────────────────────────────────────────────
// Apply to all /api routes
app.use('/api', rateLimiter);

// ── Request Logging ───────────────────────────────────────────────────────────
app.use(requestLogger);

// ── Body Parsing ──────────────────────────────────────────────────────────────
// Parse incoming JSON request bodies
app.use(express.json({ limit: '10kb' }));
// Parse URL-encoded bodies (e.g., HTML form submissions)
app.use(express.urlencoded({ extended: true }));

// ── Health Check ──────────────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: '🍽️  Welcome to The Global Kitchen API!',
    version: 'v1',
    documentation: '/api/v1/recipes',
  });
});

// ── API Routes ────────────────────────────────────────────────────────────────
app.use('/api/v1/recipes', recipeRoutes);

// ── 404 Handler ───────────────────────────────────────────────────────────────
// Must come AFTER all valid routes
app.use(notFoundHandler);

// ── Global Error Handler ──────────────────────────────────────────────────────
// Must come LAST – 4 parameters signals Express this is an error handler
app.use(globalErrorHandler);

module.exports = app;
