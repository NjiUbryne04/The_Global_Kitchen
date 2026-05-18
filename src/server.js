'use strict';

const app = require('./app');

// ── Server Entry Point ────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`\n🚀  Server running in ${process.env.NODE_ENV || 'development'} mode`);
  console.log(`🌍  Listening on: http://localhost:${PORT}`);
  console.log(`📋  API Base URL: http://localhost:${PORT}/api/v1/recipes\n`);
});

// ── Graceful Shutdown ─────────────────────────────────────────────────────────
// Handle unhandled promise rejections (e.g., async errors outside Express)
process.on('unhandledRejection', (err) => {
  console.error('❌  Unhandled Promise Rejection:', err.name, err.message);
  console.error('   Shutting down gracefully...');
  server.close(() => {
    process.exit(1);
  });
});

// Handle synchronous exceptions thrown in the main thread
process.on('uncaughtException', (err) => {
  console.error('❌  Uncaught Exception:', err.name, err.message);
  console.error('   Shutting down gracefully...');
  process.exit(1);
});
