import { Context } from 'hono';
import * as ingredientService from '../services/ingredientService';

const getAllIngredients = async (c: Context) => {
    const ingredients = await ingredientService.getAllIngredients();
    return c.json(ingredients);
}

const getIngredientById = async (c: Context) => {
    const id = Number(c.req.param('id'));

    const ingredient = await ingredientService.getIngredientById(id);
    
    if (!ingredient) {
        return c.json({ error: 'Ingredient not found' }, 404);
    }

    return c.json(ingredient);
    
}

const updateIngredient = async (c: Context) => {
    const id = Number(c.req.param('id'));
    const data = await c.req.json();

    if (!data.name || !data.category) {
        return c.json({ error: 'Name and category are required' }, 400);
    }

    try {
        const ingredient = await ingredientService.updateIngredient(id, data.name, data.category);
        return c.json(ingredient);
    } catch (error) {
        return c.json({ error: 'Ingredient not found' }, 404);
    }
}

const createIngredient = async (c: Context) => {
    const data = await c.req.json();

    if (!data.name) {
        return c.json({ error: 'Name is required' }, 400);
    }

    try {
        const ingredient = await ingredientService.createIngredient(data.name, data.category);
        return c.json(ingredient);
    } catch (error) {
        return c.json({ error: 'Failed to create ingredient' }, 500);
    }
}

const removeIngredient = async (c: Context) => {
    const id = Number(c.req.param('id'));

    try {
        const ingredient = await ingredientService.removeIngredient(id);
        return c.json(ingredient);
    } catch (error) {
        return c.json({ error: 'Ingredient not found' }, 404);
    }
}

export { getAllIngredients, getIngredientById, updateIngredient, createIngredient, removeIngredient };