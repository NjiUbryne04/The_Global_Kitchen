# 🍽️ The Global Kitchen — Recipe REST API

A professional, production-ready RESTful API for managing global recipes, built with **Node.js**, **Express.js**, and **MongoDB**. Implements a clean 3-tier architecture with industry-standard best practices.

---

## 📋 Table of Contents

- [Project Overview](#-project-overview)
- [Technologies Used](#-technologies-used)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [API Endpoints](#-api-endpoints)
- [Request & Response Examples](#-request--response-examples)
- [Extra Features](#-extra-features)
- [Error Handling](#-error-handling)
- [Testing with Thunder Client / Postman](#-testing-with-thunder-client--postman)

---

## 🌍 Project Overview

**The Global Kitchen** is a fully functional REST API that allows you to:

- Create, read, update, and delete recipe documents
- Filter recipes by **category** and **difficulty**
- **Search** recipes by title using MongoDB full-text search
- **Paginate** and **sort** results
- Enjoy **centralized error handling**, **request logging**, **rate limiting**, and **security headers**

---

## 🛠️ Technologies Used

| Technology        | Purpose                              |
|-------------------|--------------------------------------|
| Node.js           | JavaScript runtime                   |
| Express.js        | HTTP server & routing framework      |
| MongoDB Atlas     | Cloud NoSQL database                 |
| Mongoose          | MongoDB ODM (schema + validation)    |
| Helmet            | HTTP security headers                |
| CORS              | Cross-Origin Resource Sharing        |
| Morgan            | HTTP request logging                 |
| express-rate-limit| Rate limiting (100 req / 15 min)     |
| dotenv            | Environment variable management      |
| Nodemon           | Auto-restart in development          |

---

## 📁 Project Structure

```
the-global-kitchen/
├── src/
│   ├── config/
│   │   └── db.js                # Single MongoDB connection module
│   ├── controllers/
│   │   └── recipeController.js  # Request/response layer
│   ├── middleware/
│   │   ├── errorHandler.js      # Global error handler
│   │   ├── notFound.js          # 404 handler
│   │   ├── rateLimiter.js       # Rate limiting
│   │   └── requestLogger.js     # HTTP request logger
│   ├── models/
│   │   └── Recipe.js            # Mongoose schema + indexes
│   ├── routes/
│   │   └── recipeRoutes.js      # Express router
│   ├── services/
│   │   └── recipeService.js     # Business logic layer
│   ├── utils/
│   │   ├── AppError.js          # Custom error class
│   │   ├── ResponseFormatter.js # Centralized response formatting
│   │   └── seeder.js            # Database seed script
│   ├── app.js                   # Express app setup
│   └── server.js                # HTTP server entry point
├── .env.example                 # Environment variable template
├── .gitignore
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18 or higher → [Download](https://nodejs.org)
- **MongoDB Atlas** account → [Register free](https://www.mongodb.com/atlas)
- **Thunder Client** (VS Code extension) or **Postman**

### Step 1 — Clone & Install

```bash
# Navigate to the project directory
cd "The global kitchen"

# Install all dependencies
npm install
```

### Step 2 — Configure Environment Variables

```bash
# Copy the example file
copy .env.example .env
```

Open `.env` and fill in your values:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/global_kitchen?retryWrites=true&w=majority
NODE_ENV=development
```

> **How to get a MongoDB Atlas URI:**
> 1. Sign in to [MongoDB Atlas](https://cloud.mongodb.com)
> 2. Create a free M0 cluster
> 3. Create a database user (Database Access → Add New Database User)
> 4. Allow your IP (Network Access → Add IP Address → Allow from anywhere: `0.0.0.0/0`)
> 5. Click **Connect → Connect your application** and copy the URI

### Step 3 — Seed the Database (Optional)

Populate the database with 10 sample global recipes:

```bash
npm run seed
```

### Step 4 — Run the Server

```bash
# Development mode (auto-restarts on file changes)
npm run dev

# Production mode
npm start
```

You should see:

```
✅  MongoDB Connected: cluster0.mongodb.net
🚀  Server running in development mode
🌍  Listening on: http://localhost:5000
📋  API Base URL: http://localhost:5000/api/v1/recipes
```

---

## 🔑 Environment Variables

| Variable       | Required | Description                        |
|----------------|----------|------------------------------------|
| `PORT`         | No       | Server port (default: 5000)        |
| `MONGODB_URI`  | ✅ Yes   | MongoDB Atlas connection string    |
| `NODE_ENV`     | No       | `development` or `production`      |

---

## 📡 API Endpoints

| Method   | Endpoint              | Description                                 |
|----------|-----------------------|---------------------------------------------|
| `GET`    | `/api/v1/recipes`     | Get all recipes (filter, search, sort, page)|
| `GET`    | `/api/v1/recipes/:id` | Get a single recipe by ID                   |
| `POST`   | `/api/v1/recipes`     | Create a new recipe                         |
| `PATCH`  | `/api/v1/recipes/:id` | Partially update a recipe                   |
| `DELETE` | `/api/v1/recipes/:id` | Delete a recipe                             |

### Query Parameters for `GET /api/v1/recipes`

| Parameter  | Type   | Description                                               | Example                  |
|------------|--------|-----------------------------------------------------------|--------------------------|
| `category` | String | Filter by category                                        | `?category=Dinner`       |
| `difficulty`| String| Filter by difficulty                                      | `?difficulty=Easy`       |
| `search`   | String | Full-text search on recipe title                          | `?search=pasta`          |
| `page`     | Number | Page number (default: 1)                                  | `?page=2`                |
| `limit`    | Number | Items per page (default: 10, max: 50)                     | `?limit=5`               |
| `sortBy`   | String | Field to sort by: `createdAt`, `title`, `cookingTime`     | `?sortBy=cookingTime`    |
| `order`    | String | Sort direction: `asc` or `desc` (default: `desc`)         | `?order=asc`             |

### Valid Enum Values

**Difficulty:** `Easy` · `Medium` · `Hard`

**Category:** `Breakfast` · `Lunch` · `Dinner` · `Dessert` · `Snack` · `Soup` · `Salad` · `Beverage` · `Appetizer` · `Vegan`

---

## 📬 Request & Response Examples

### ✅ GET /api/v1/recipes

**Request:**
```
GET http://localhost:5000/api/v1/recipes?category=Dinner&sortBy=cookingTime&order=asc&page=1&limit=5
```

**Response (200 OK):**
```json
{
  "status": "success",
  "message": "2 recipe(s) found.",
  "data": [
    {
      "_id": "665e1f4a2b3c4d5e6f7a8b9c",
      "title": "Classic Margherita Pizza",
      "ingredients": ["300g pizza dough", "3 tbsp tomato sauce", "..."],
      "instructions": "Preheat oven to 250°C...",
      "cookingTime": 25,
      "difficulty": "Easy",
      "category": "Dinner",
      "createdAt": "2024-06-03T10:00:00.000Z",
      "updatedAt": "2024-06-03T10:00:00.000Z"
    }
  ],
  "meta": {
    "total": 2,
    "page": 1,
    "limit": 5,
    "totalPages": 1
  }
}
```

---

### ✅ POST /api/v1/recipes

**Request:**
```
POST http://localhost:5000/api/v1/recipes
Content-Type: application/json
```

**Body:**
```json
{
  "title": "Spicy Chicken Stir-Fry",
  "ingredients": [
    "300g chicken breast (sliced)",
    "2 tbsp soy sauce",
    "1 tbsp oyster sauce",
    "1 red bell pepper",
    "2 garlic cloves",
    "1 tsp sesame oil"
  ],
  "instructions": "Marinate chicken in soy sauce for 10 minutes. Heat oil in a wok over high heat. Stir-fry garlic for 30 seconds. Add chicken and cook for 5 minutes. Add bell pepper and oyster sauce. Toss for 3 more minutes. Finish with sesame oil.",
  "cookingTime": 20,
  "difficulty": "Easy",
  "category": "Dinner"
}
```

**Response (201 Created):**
```json
{
  "status": "success",
  "message": "Recipe created successfully.",
  "data": {
    "_id": "665e2a1b3c4d5e6f7a8b9d0e",
    "title": "Spicy Chicken Stir-Fry",
    "ingredients": ["300g chicken breast (sliced)", "..."],
    "instructions": "Marinate chicken in soy sauce...",
    "cookingTime": 20,
    "difficulty": "Easy",
    "category": "Dinner",
    "createdAt": "2024-06-03T11:00:00.000Z",
    "updatedAt": "2024-06-03T11:00:00.000Z"
  }
}
```

---

### ✅ PATCH /api/v1/recipes/:id

**Request:**
```
PATCH http://localhost:5000/api/v1/recipes/665e2a1b3c4d5e6f7a8b9d0e
Content-Type: application/json
```

**Body:**
```json
{
  "cookingTime": 25,
  "difficulty": "Medium"
}
```

**Response (200 OK):**
```json
{
  "status": "success",
  "message": "Recipe updated successfully.",
  "data": {
    "_id": "665e2a1b3c4d5e6f7a8b9d0e",
    "title": "Spicy Chicken Stir-Fry",
    "cookingTime": 25,
    "difficulty": "Medium",
    "category": "Dinner",
    "updatedAt": "2024-06-03T12:00:00.000Z"
  }
}
```

---

### ✅ DELETE /api/v1/recipes/:id

**Request:**
```
DELETE http://localhost:5000/api/v1/recipes/665e2a1b3c4d5e6f7a8b9d0e
```

**Response (200 OK):**
```json
{
  "status": "success",
  "message": "Recipe deleted successfully.",
  "data": null
}
```

---

### ❌ Validation Error Response (400)

```json
{
  "status": "fail",
  "message": "Validation failed. Please check the provided data.",
  "errors": [
    { "field": "title", "message": "Recipe title is required." },
    { "field": "cookingTime", "message": "Cooking time must be at least 1 minute." }
  ]
}
```

### ❌ Not Found Response (404)

```json
{
  "status": "fail",
  "message": "Recipe with ID '665abc...' not found."
}
```

---

## 🛡️ Extra Features

| Feature                     | Implementation                                      |
|-----------------------------|-----------------------------------------------------|
| Centralized Responses       | `ResponseFormatter.js` (success + error methods)   |
| Custom Error Class          | `AppError.js` (extends Error with statusCode)       |
| Request Logging             | `requestLogger.js` using Morgan                     |
| Pagination                  | `page`, `limit` query params with metadata          |
| Sorting                     | `sortBy` and `order` query params                   |
| Title Search                | `search` query param using MongoDB `$text` index    |
| Rate Limiting               | 100 requests per 15 minutes per IP                  |
| Security Headers            | Helmet middleware                                    |
| CORS Support                | Configurable origin in `app.js`                     |
| Graceful Shutdown           | Unhandled rejection & uncaught exception handlers   |

---

## ⚠️ Error Handling

The global error handler (`middleware/errorHandler.js`) distinguishes:

| Error Type           | HTTP Status | Cause                                  |
|----------------------|-------------|----------------------------------------|
| Validation Error     | 400         | Missing/invalid required fields        |
| Cast Error           | 400         | Invalid MongoDB ObjectId format        |
| Not Found            | 404         | Resource doesn't exist                 |
| Duplicate Key        | 409         | Unique index constraint violated       |
| Rate Limit Exceeded  | 429         | Too many requests from one IP          |
| Server Error         | 500         | Unexpected/programming errors          |

In **development** mode, the full stack trace is included in the error response.  
In **production** mode, stack traces are hidden from clients.

---

## 🧪 Testing with Thunder Client / Postman

Import the following base URL:

```
http://localhost:5000/api/v1/recipes
```

**Recommended test sequence:**
1. `GET /recipes` — verify seed data loaded (run `npm run seed` first)
2. `POST /recipes` — create a new recipe
3. Copy the `_id` from the response
4. `GET /recipes/:id` — retrieve by ID
5. `PATCH /recipes/:id` — update `cookingTime` or `difficulty`
6. `GET /recipes?category=Dinner&sortBy=cookingTime&order=asc` — test filtering + sorting
7. `GET /recipes?search=pizza` — test full-text search
8. `GET /recipes?page=1&limit=3` — test pagination
9. `DELETE /recipes/:id` — delete the recipe
10. `GET /recipes/:id` — verify 404 is returned

---

## 📄 License

MIT — Free to use, modify, and distribute.
