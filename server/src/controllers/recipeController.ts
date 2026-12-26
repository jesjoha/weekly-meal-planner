import { Context } from 'hono';
import * as recipeService from '../services/recipeService';

const getAllRecipes = async (c: Context) => {
    const recipes = await recipeService.getAllRecipes();
    return c.json(recipes);
};

const getRecipeById = async (c: Context) => {
    const id = Number(c.req.param('id'));
    const recipe = await recipeService.getRecipeById(id);
    if (recipe) {
        return c.json(recipe);
    } else {
        return c.json({ message: 'Recipe not found' }, 404);
    }
};

const createRecipe = async (c: Context) => {
    const data = await c.req.json();

    if (!data.name) {
        return c.json({ message: 'Name is required' }, 400);
    }
    try {
        const recipe = await recipeService.createRecipe(data.name, data.instructions, data.defaultServings, data.prepMinutes);
        return c.json(recipe, 201);
    } catch (error) {
        return c.json({ message: 'Error creating recipe' }, 500);
    }
}

const updateRecipe = async (c: Context) => {
    const id = Number(c.req.param('id'));
    const data = await c.req.json();

    if (!data.name) {
        return c.json({ message: 'Name is required' }, 400);
    }
    try {
        const recipe = await recipeService.updateRecipe(id, data.name, data.instructions, data.defaultServings, data.prepMinutes);
        if (recipe) {
            return c.json(recipe);
        } else {
            return c.json({ message: 'Recipe not found' }, 404);
        }
    } catch (error) {
        return c.json({ message: 'Error updating recipe' }, 500);
    }
}

const removeRecipe = async (c: Context) => {
    const id = Number(c.req.param('id'));
    const recipe = await recipeService.removeRecipe(id);
    if (recipe) {
        return c.json(recipe);
    } else {
        return c.json({ message: 'Recipe not found' }, 404);
    }
}

export { getAllRecipes, getRecipeById, createRecipe, updateRecipe, removeRecipe };