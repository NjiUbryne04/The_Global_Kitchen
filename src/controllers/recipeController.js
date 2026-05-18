'use strict';

const RecipeService = require('../services/recipeService');
const ResponseFormatter = require('../utils/ResponseFormatter');
const AppError = require('../utils/AppError');

/**
 * RecipeController – Request/Response Layer
 *
 * Each method receives (req, res, next) from Express.
 * It delegates business logic to RecipeService and
 * sends a formatted response using ResponseFormatter.
 *
 * All methods use async/await wrapped in try/catch,
 * passing errors to the global error handler via next().
 */

// ── GET /recipes ──────────────────────────────────────────────────────────────
/**
 * Retrieve all recipes with optional filtering, searching, sorting & pagination.
 *
 * Query params:
 *   category   - Filter by category (e.g., ?category=Dinner)
 *   difficulty - Filter by difficulty (e.g., ?difficulty=Easy)
 *   search     - Full-text search on title (e.g., ?search=pasta)
 *   page       - Page number (default: 1)
 *   limit      - Items per page (default: 10, max: 50)
 *   sortBy     - Field to sort by (default: createdAt)
 *   order      - Sort direction: asc | desc (default: desc)
 */
const getAllRecipes = async (req, res, next) => {
  try {
    const result = await RecipeService.getAllRecipes(req.query);

    // Build pagination metadata for the response
    const meta = {
      total: result.total,
      page: result.page,
      limit: result.limit,
      totalPages: result.totalPages,
    };

    return ResponseFormatter.success(
      res,
      result.recipes,
      `${result.total} recipe(s) found.`,
      200,
      meta
    );
  } catch (error) {
    next(error);
  }
};

// ── GET /recipes/:id ──────────────────────────────────────────────────────────
/**
 * Retrieve a single recipe by its MongoDB ObjectId.
 */
const getRecipeById = async (req, res, next) => {
  try {
    const recipe = await RecipeService.getRecipeById(req.params.id);

    return ResponseFormatter.success(res, recipe, 'Recipe retrieved successfully.', 200);
  } catch (error) {
    next(error);
  }
};

// ── POST /recipes ─────────────────────────────────────────────────────────────
/**
 * Create a new recipe.
 *
 * Required body fields: title, ingredients, instructions, cookingTime, difficulty, category
 */
const createRecipe = async (req, res, next) => {
  try {
    // Destructure only the allowed fields to prevent mass assignment
    const { title, ingredients, instructions, cookingTime, difficulty, category } = req.body;

    // Basic presence check (Mongoose validators handle the full validation)
    if (!title || !ingredients || !instructions || !cookingTime || !difficulty || !category) {
      return next(new AppError('Please provide all required fields: title, ingredients, instructions, cookingTime, difficulty, category.', 400));
    }

    const recipe = await RecipeService.createRecipe({
      title,
      ingredients,
      instructions,
      cookingTime,
      difficulty,
      category,
    });

    return ResponseFormatter.success(res, recipe, 'Recipe created successfully.', 201);
  } catch (error) {
    next(error);
  }
};

// ── PATCH /recipes/:id ────────────────────────────────────────────────────────
/**
 * Partially update an existing recipe.
 * Only the fields provided in the request body will be updated.
 */
const updateRecipe = async (req, res, next) => {
  try {
    // Whitelist only updatable fields
    const allowedFields = ['title', 'ingredients', 'instructions', 'cookingTime', 'difficulty', 'category'];
    const updateData = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    if (Object.keys(updateData).length === 0) {
      return next(new AppError('No valid fields provided for update.', 400));
    }

    const recipe = await RecipeService.updateRecipe(req.params.id, updateData);

    return ResponseFormatter.success(res, recipe, 'Recipe updated successfully.', 200);
  } catch (error) {
    next(error);
  }
};

// ── DELETE /recipes/:id ───────────────────────────────────────────────────────
/**
 * Delete a recipe by its MongoDB ObjectId.
 */
const deleteRecipe = async (req, res, next) => {
  try {
    await RecipeService.deleteRecipe(req.params.id);

    return ResponseFormatter.success(res, null, 'Recipe deleted successfully.', 200);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe,
};
