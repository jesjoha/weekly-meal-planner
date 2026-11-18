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

export { getAllRecipes, getRecipeById };