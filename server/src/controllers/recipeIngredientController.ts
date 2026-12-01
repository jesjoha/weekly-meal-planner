import { Context } from 'hono';
import * as recipeIngredientService from '../services/recipeIngredientService';

const getRecipeIngredients = async (c: Context) => {
    const recipeId = Number(c.req.param('recipeId'));
    const ingredients = await recipeIngredientService.getRecipeIngredients(recipeId);
 
    if (!ingredients) {
        return c.json({ error: 'Ingredients not found' }, 404);
    }

    return c.json(ingredients);
}

const getRecipeIngredientById = async (c: Context) => {
    const recipeId = Number(c.req.param('recipeId'));
    const ingredientId = Number(c.req.param('ingredientId'));
    const ingredient = await recipeIngredientService.getRecipeIngredientById(recipeId, ingredientId);

    if (!ingredient) {
        return c.json({ error: 'Ingredient not found' }, 404);
    }

    return c.json(ingredient);
}

const createIngredient = async (c: Context) => {
    const recipeId = Number(c.req.param('recipeId'));
    const data = await c.req.json();

    if (!data.ingredientId || !data.quantity || !data.unit) {
        return c.json({ error: 'Missing required fields' }, 400);
    }

    try {
        const ingredient = await recipeIngredientService.createRecipeIngredient(
            recipeId,
            data.ingredientId,
            data.quantity,
            data.unit
        );

        return c.json(ingredient, 201);

    } catch (error) {
        return c.json({ error: 'Error creating ingredient' }, 500);
    }
}

const removeIngredient = async (c: Context) => {
    const recipeId = Number(c.req.param('recipeId'));
    const ingredientId = Number(c.req.param('ingredientId'));
    const ingredient = await recipeIngredientService.removeRecipeIngredient(recipeId, ingredientId);

    if (!ingredient) {
        return c.json({ error: 'Ingredient not found' }, 404);
    }

    return c.json(ingredient);
}

export { getRecipeIngredients, getRecipeIngredientById, createIngredient, removeIngredient };