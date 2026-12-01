
import { Hono, Context } from 'hono'
import { cors } from 'hono/cors'
import { logger } from 'hono/logger'

import * as userController from './controllers/userController.js'
import * as recipeController from './controllers/recipeController.js'
import * as ingredientController from './controllers/ingredientController.js'
import * as mealPlanController from './controllers/mealPlanController.js'
import * as planEntryController from './controllers/planEntryController.js'

const app = new Hono()
app.use('*', logger())
app.use('*', cors())

const api = app.basePath('/api')



app.get('/', (c: Context) => {
  return c.text('Hello Hono!')
})


api.get('/hello', (c: Context) => {
  return c.json({ message: 'Hello from the API!' })
})


api.get('/users', userController.getAllUsers)

/**
 * Recipe routes
 */
api.get('/recipes', recipeController.getAllRecipes)
api.get('/recipes/:id', recipeController.getRecipeById)
api.post('/recipes/new', recipeController.createRecipe)
api.delete('/recipes/:id', recipeController.removeRecipe)

/**
 * Ingredient routes
 */
api.get('/ingredients', ingredientController.getAllIngredients)
api.get('/ingredients/:id', ingredientController.getIngredientById)
api.post('/ingredients/new', ingredientController.createIngredient)
api.delete('/ingredients/:id', ingredientController.removeIngredient)
api.put('/ingredients/:id', ingredientController.updateIngredient)

/**
 * Recipe Ingredient routes
 */


/**
 * Meal Plan routes
 */
api.get('/plans', mealPlanController.getAllPlans)
api.get('/plans/:id', mealPlanController.getPlanById)
api.post('/plans/new', mealPlanController.createPlan)
api.delete('/plans/:id', mealPlanController.removePlan)

/**
 * Plan Entry routes
 */
api.get('plans/:planId/recipes', planEntryController.getEntriesByPlanId)
api.get('/plans/:planId/recipes/:recipeId', planEntryController.getEntryByRecipeId)
api.post('/plans/:planId/recipes', planEntryController.createEntry)
api.delete('/plans/:planId/recipes/:recipeId', planEntryController.removeEntry)

export default app
