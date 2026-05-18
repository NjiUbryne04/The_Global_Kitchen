'use strict';

const Recipe = require('../models/Recipe');
const AppError = require('../utils/AppError');

/**
 * RecipeService – Business Logic Layer
 *
 * Handles all database interactions for recipes.
 * Controllers call these methods; services know nothing about req/res.
 */
class RecipeService {
  /**
   * Fetch a paginated, filtered, sorted, and searchable list of recipes.
   *
   * @param {object} queryParams - Parsed query string from the request
   * @returns {object} { recipes, total, page, limit, totalPages }
   */
  static async getAllRecipes(queryParams) {
    const {
      category,
      difficulty,
      search,
      page = 1,
      limit = 10,
      sortBy = 'createdAt',
      order = 'desc',
    } = queryParams;

    // ── Build filter object ─────────────────────────────────────────────────
    const filter = {};

    if (category) {
      filter.category = category;
    }

    if (difficulty) {
      filter.difficulty = difficulty;
    }

    // Full-text search on the `title` field (uses the text index)
    if (search) {
      filter.$text = { $search: search };
    }

    // ── Pagination ──────────────────────────────────────────────────────────
    const pageNum = Math.max(1, parseInt(page, 10));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit, 10))); // cap at 50
    const skip = (pageNum - 1) * limitNum;

    // ── Sorting ─────────────────────────────────────────────────────────────
    const allowedSortFields = ['createdAt', 'updatedAt', 'title', 'cookingTime', 'difficulty'];
    const sortField = allowedSortFields.includes(sortBy) ? sortBy : 'createdAt';
    const sortOrder = order === 'asc' ? 1 : -1;
    const sortOptions = { [sortField]: sortOrder };

    // ── Execute queries in parallel for efficiency ──────────────────────────
    const [recipes, total] = await Promise.all([
      Recipe.find(filter).sort(sortOptions).skip(skip).limit(limitNum),
      Recipe.countDocuments(filter),
    ]);

    return {
      recipes,
      total,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(total / limitNum),
    };
  }

  /**
   * Fetch a single recipe by its MongoDB ObjectId.
   *
   * @param {string} id - MongoDB ObjectId string
   * @returns {object} Recipe document
   * @throws {AppError} 404 if not found
   */
  static async getRecipeById(id) {
    const recipe = await Recipe.findById(id);

    if (!recipe) {
      throw new AppError(`Recipe with ID '${id}' not found.`, 404);
    }

    return recipe;
  }

  /**
   * Create a new recipe document in the database.
   *
   * @param {object} recipeData - Validated recipe fields
   * @returns {object} Newly created recipe document
   */
  static async createRecipe(recipeData) {
    const recipe = await Recipe.create(recipeData);
    return recipe;
  }

  /**
   * Update an existing recipe by its ID (partial update – PATCH).
   *
   * @param {string} id         - MongoDB ObjectId string
   * @param {object} updateData - Fields to update
   * @returns {object} Updated recipe document
   * @throws {AppError} 404 if not found
   */
  static async updateRecipe(id, updateData) {
    const recipe = await Recipe.findByIdAndUpdate(id, updateData, {
      new: true,          // Return the updated document
      runValidators: true, // Run schema validators on the update
    });

    if (!recipe) {
      throw new AppError(`Recipe with ID '${id}' not found.`, 404);
    }

    return recipe;
  }

  /**
   * Delete a recipe by its ID.
   *
   * @param {string} id - MongoDB ObjectId string
   * @returns {object} Deleted recipe document
   * @throws {AppError} 404 if not found
   */
  static async deleteRecipe(id) {
    const recipe = await Recipe.findByIdAndDelete(id);

    if (!recipe) {
      throw new AppError(`Recipe with ID '${id}' not found.`, 404);
    }

    return recipe;
  }
}

module.exports = RecipeService;
