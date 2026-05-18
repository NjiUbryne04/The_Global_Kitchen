'use strict';

require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env') });

const mongoose = require('mongoose');
const Recipe = require('../models/Recipe');
const connectDB = require('../config/db');

/**
 * Sample seed data – 10 diverse recipes from around the globe.
 * Run: npm run seed
 */
const seedRecipes = [
  {
    title: 'Classic Margherita Pizza',
    ingredients: [
      '300g pizza dough',
      '3 tbsp tomato sauce',
      '150g fresh mozzarella',
      '10 fresh basil leaves',
      '2 tbsp olive oil',
      'Salt and pepper to taste',
    ],
    instructions:
      'Preheat oven to 250°C. Stretch the dough on a floured surface. Spread tomato sauce evenly. Tear mozzarella and scatter over the base. Season with salt and pepper. Bake for 10–12 minutes until crust is golden and cheese bubbles. Top with fresh basil leaves and drizzle with olive oil.',
    cookingTime: 25,
    difficulty: 'Easy',
    category: 'Dinner',
  },
  {
    title: 'Jollof Rice with Chicken',
    ingredients: [
      '2 cups long-grain rice',
      '500g chicken pieces',
      '400g canned tomatoes',
      '3 red bell peppers',
      '2 scotch bonnet peppers',
      '1 large onion',
      '3 tbsp vegetable oil',
      '2 cups chicken stock',
      '1 tsp thyme',
      '1 tsp curry powder',
      'Salt to taste',
    ],
    instructions:
      'Blend tomatoes, bell peppers, and scotch bonnets into a purée. Season and brown chicken in oil, then set aside. Fry the onion in the same pot until soft, add the purée and cook for 20 minutes. Add stock, rice, and spices. Cover and cook on low heat for 30 minutes until rice is tender. Serve with the browned chicken.',
    cookingTime: 75,
    difficulty: 'Medium',
    category: 'Dinner',
  },
  {
    title: 'Creamy Avocado Toast',
    ingredients: [
      '2 slices sourdough bread',
      '1 ripe avocado',
      '1 tsp lemon juice',
      '1/4 tsp red chilli flakes',
      '2 eggs (poached)',
      'Salt and black pepper',
      'Fresh microgreens for garnish',
    ],
    instructions:
      'Toast sourdough until golden and crispy. Mash avocado with lemon juice, salt, and pepper. Poach eggs in gently simmering water for 3 minutes. Spread avocado generously on toast, top with a poached egg, sprinkle chilli flakes, and garnish with microgreens.',
    cookingTime: 15,
    difficulty: 'Easy',
    category: 'Breakfast',
  },
  {
    title: 'Thai Green Curry',
    ingredients: [
      '400ml coconut milk',
      '300g chicken breast',
      '3 tbsp Thai green curry paste',
      '1 cup green beans',
      '1 zucchini (sliced)',
      '2 kaffir lime leaves',
      '1 tbsp fish sauce',
      '1 tsp palm sugar',
      'Fresh Thai basil',
      'Jasmine rice for serving',
    ],
    instructions:
      'Heat 4 tbsp of coconut milk in a wok. Add green curry paste and stir-fry for 2 minutes until fragrant. Add chicken and cook until sealed. Pour in remaining coconut milk, fish sauce, and palm sugar. Add vegetables and lime leaves. Simmer for 15 minutes. Garnish with Thai basil and serve with jasmine rice.',
    cookingTime: 35,
    difficulty: 'Medium',
    category: 'Dinner',
  },
  {
    title: 'Classic French Onion Soup',
    ingredients: [
      '4 large yellow onions (thinly sliced)',
      '4 tbsp unsalted butter',
      '1 cup dry white wine',
      '1 litre beef stock',
      '1 tsp thyme',
      '1 bay leaf',
      '4 slices baguette',
      '100g Gruyère cheese (grated)',
      'Salt and pepper',
    ],
    instructions:
      'Caramelise onions in butter over low heat for 40 minutes, stirring occasionally. Add wine and reduce by half. Pour in beef stock with thyme and bay leaf. Simmer for 20 minutes. Ladle into oven-safe bowls, top with baguette slices and grated Gruyère. Broil for 3–4 minutes until cheese is bubbly and golden.',
    cookingTime: 90,
    difficulty: 'Hard',
    category: 'Soup',
  },
  {
    title: 'Chocolate Lava Cake',
    ingredients: [
      '100g dark chocolate (70%)',
      '100g unsalted butter',
      '2 eggs',
      '2 egg yolks',
      '80g icing sugar',
      '2 tbsp plain flour',
      'Pinch of salt',
      'Butter and cocoa powder for ramekins',
    ],
    instructions:
      'Preheat oven to 200°C. Butter 4 ramekins and dust with cocoa powder. Melt chocolate and butter together. Whisk eggs, yolks, and sugar until pale. Fold in melted chocolate, then flour and salt. Divide into ramekins. Bake for exactly 12 minutes. Invert onto plates and serve immediately with vanilla ice cream.',
    cookingTime: 20,
    difficulty: 'Medium',
    category: 'Dessert',
  },
  {
    title: 'Mediterranean Quinoa Salad',
    ingredients: [
      '1 cup quinoa',
      '1 cucumber (diced)',
      '200g cherry tomatoes (halved)',
      '100g Kalamata olives',
      '100g feta cheese',
      '1/4 red onion (thinly sliced)',
      '3 tbsp olive oil',
      '2 tbsp lemon juice',
      '1 tsp dried oregano',
      'Fresh parsley',
    ],
    instructions:
      'Cook quinoa in 2 cups of salted water for 15 minutes. Fluff and let cool. Combine cucumber, tomatoes, olives, onion, and feta in a large bowl. Whisk together olive oil, lemon juice, and oregano for the dressing. Toss with cooled quinoa and parsley. Refrigerate for 30 minutes before serving.',
    cookingTime: 30,
    difficulty: 'Easy',
    category: 'Salad',
  },
  {
    title: 'Beef Tacos with Pico de Gallo',
    ingredients: [
      '500g lean minced beef',
      '8 small corn tortillas',
      '1 tsp cumin',
      '1 tsp smoked paprika',
      '1/2 tsp garlic powder',
      '3 ripe tomatoes (diced)',
      '1 jalapeño (finely chopped)',
      '1/2 onion (diced)',
      'Handful of coriander',
      'Juice of 2 limes',
      'Shredded lettuce and sour cream to serve',
    ],
    instructions:
      'Brown minced beef in a skillet over medium-high heat. Add cumin, paprika, and garlic powder. Cook for 8 minutes. Make pico de gallo: combine tomatoes, jalapeño, onion, coriander, and lime juice. Season with salt. Warm tortillas. Fill with beef, pico de gallo, lettuce, and a dollop of sour cream.',
    cookingTime: 25,
    difficulty: 'Easy',
    category: 'Lunch',
  },
  {
    title: 'Mango Lassi',
    ingredients: [
      '2 ripe mangoes (peeled and diced)',
      '1 cup plain yoghurt',
      '1/2 cup cold milk',
      '2 tbsp honey',
      '1/4 tsp cardamom powder',
      'Pinch of saffron (optional)',
      'Ice cubes',
    ],
    instructions:
      'Add mango, yoghurt, milk, honey, and cardamom to a blender. Blend on high speed until completely smooth and frothy. Add ice cubes and blend for another 20 seconds. Pour into tall glasses. Garnish with a pinch of saffron and a slice of mango. Serve immediately.',
    cookingTime: 10,
    difficulty: 'Easy',
    category: 'Beverage',
  },
  {
    title: 'Vegan Lentil Dal',
    ingredients: [
      '1.5 cups red lentils',
      '1 can (400g) diced tomatoes',
      '1 can (400ml) coconut milk',
      '1 large onion (diced)',
      '4 garlic cloves (minced)',
      '1 tbsp fresh ginger (grated)',
      '2 tbsp coconut oil',
      '2 tsp garam masala',
      '1 tsp turmeric',
      '1 tsp cumin seeds',
      'Fresh coriander and naan to serve',
    ],
    instructions:
      'Heat coconut oil in a large pot. Fry cumin seeds for 30 seconds. Add onion and cook until golden. Stir in garlic and ginger for 1 minute. Add garam masala and turmeric. Pour in tomatoes and coconut milk. Add rinsed lentils and 2 cups of water. Simmer for 25 minutes, stirring occasionally until lentils are soft. Garnish with coriander and serve with warm naan.',
    cookingTime: 45,
    difficulty: 'Easy',
    category: 'Vegan',
  },
];

// ── Seeder Logic ──────────────────────────────────────────────────────────────
const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing recipes
    await Recipe.deleteMany({});
    console.log('🗑️   Existing recipes cleared.');

    // Insert seed data
    const inserted = await Recipe.insertMany(seedRecipes);
    console.log(`🌱  Successfully seeded ${inserted.length} recipes into the database.`);

    process.exit(0);
  } catch (error) {
    console.error('❌  Seeding failed:', error.message);
    process.exit(1);
  }
};

seedDatabase();
