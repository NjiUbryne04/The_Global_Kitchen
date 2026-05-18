'use strict';

const mongoose = require('mongoose');

/**
 * Recipe Schema
 * Defines the shape and validation rules for a recipe document in MongoDB.
 */
const recipeSchema = new mongoose.Schema(
  {
    // Title of the recipe
    title: {
      type: String,
      required: [true, 'Recipe title is required.'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters long.'],
      maxlength: [100, 'Title cannot exceed 100 characters.'],
    },

    // List of ingredients (must have at least one)
    ingredients: {
      type: [String],
      required: [true, 'Ingredients are required.'],
      validate: {
        validator: (val) => Array.isArray(val) && val.length > 0,
        message: 'A recipe must have at least one ingredient.',
      },
    },

    // Step-by-step cooking instructions
    instructions: {
      type: String,
      required: [true, 'Cooking instructions are required.'],
      trim: true,
      minlength: [10, 'Instructions must be at least 10 characters long.'],
    },

    // Total cooking time in minutes
    cookingTime: {
      type: Number,
      required: [true, 'Cooking time is required.'],
      min: [1, 'Cooking time must be at least 1 minute.'],
    },

    // Difficulty level using enum validation
    difficulty: {
      type: String,
      required: [true, 'Difficulty level is required.'],
      enum: {
        values: ['Easy', 'Medium', 'Hard'],
        message: "Difficulty must be one of: 'Easy', 'Medium', 'Hard'.",
      },
      trim: true,
    },

    // Recipe category using enum validation
    category: {
      type: String,
      required: [true, 'Category is required.'],
      enum: {
        values: [
          'Breakfast',
          'Lunch',
          'Dinner',
          'Dessert',
          'Snack',
          'Soup',
          'Salad',
          'Beverage',
          'Appetizer',
          'Vegan',
        ],
        message:
          'Category must be one of: Breakfast, Lunch, Dinner, Dessert, Snack, Soup, Salad, Beverage, Appetizer, Vegan.',
      },
      trim: true,
    },
  },
  {
    // Automatically add createdAt and updatedAt timestamp fields
    timestamps: true,
    // Remove __v version key from documents in responses
    versionKey: false,
  }
);

// ── Indexes ────────────────────────────────────────────────────────────────────
// Text index enables full-text search on the title field
recipeSchema.index({ title: 'text' });
// Compound index on category + difficulty for filtered queries performance
recipeSchema.index({ category: 1, difficulty: 1 });
// Index on createdAt for efficient time-based sorting
recipeSchema.index({ createdAt: -1 });

const Recipe = mongoose.model('Recipe', recipeSchema);

module.exports = Recipe;
