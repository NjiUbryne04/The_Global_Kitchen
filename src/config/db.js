'use strict';

const mongoose = require('mongoose');

/**
 * Establishes a single, reusable connection to MongoDB.
 * Exports a connect function to be called once at application startup.
 */
const connectDB = async () => {
  // Retrieve the URI from environment variables
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    console.error('❌  MONGODB_URI is not defined in environment variables.');
    process.exit(1);
  }

  try {
    const conn = await mongoose.connect(uri, {
      // These options ensure compatibility with current driver versions
      serverSelectionTimeoutMS: 5000, // Fail fast if MongoDB is unreachable
    });

    console.log(`✅  MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌  MongoDB Connection Error: ${error.message}`);
    process.exit(1); // Exit process with failure code
  }
};

module.exports = connectDB;
