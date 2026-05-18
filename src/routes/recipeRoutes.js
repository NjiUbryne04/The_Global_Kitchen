'use strict';

const express = require('express');
const router = express.Router();

const {
  getAllRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe,
} = require('../controllers/recipeController');

/**
 * Recipe Routes
 *
 * Base path: /api/v1/recipes  (mounted in app.js)
 *
 * GET    /recipes              – List all recipes (filter, search, sort, paginate)
 * GET    /recipes/:id          – Get a single recipe by ID
 * POST   /recipes              – Create a new recipe
 * PATCH  /recipes/:id          – Partially update a recipe
 * DELETE /recipes/:id          – Delete a recipe
 */

// Collection-level routes
router
  .route('/')
  .get(getAllRecipes)   // GET  /recipes
  .post(createRecipe); // POST /recipes

// Document-level routes
router
  .route('/:id')
  .get(getRecipeById)    // GET    /recipes/:id
  .patch(updateRecipe)   // PATCH  /recipes/:id
  .delete(deleteRecipe); // DELETE /recipes/:id

module.exports = router;
