
import { Hono, Context } from 'hono'
import { cors } from 'hono/cors'
import { logger } from 'hono/logger'

import * as userController from './controllers/userController.js'
import * as recipeController from './controllers/recipeController.js'
import * as ingredientController from './controllers/ingredientController.js'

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

/**
 * Ingredient routes
 */
api.get('/ingredients', ingredientController.getAllIngredients)
api.get('/ingredients/:id', ingredientController.getIngredientById)
api.post('/ingredients/new', ingredientController.createIngredient)
api.delete('/ingredients/:id', ingredientController.removeIngredient)
api.put('/ingredients/:id', ingredientController.updateIngredient)

export default app
