import { PUBLIC_API_URL } from '$app/env/public';
import type { Recipe } from '#lib/types.ts';

const getRecipes = async () => {
    const response = await fetch(`${PUBLIC_API_URL}/recipes`);
    if (!response.ok) {
        throw new Error('Failed to fetch recipes');
    }
    const data = await response.json();
    return data;
}

const getRecipe = async (id: number) => {
    const response = await fetch(`${PUBLIC_API_URL}/recipes/${id}`);
    if (!response.ok) {
        throw new Error(`Failed to fetch recipe with id ${id}`);
    }
    const data = await response.json();
    return data;
}

const createRecipe = async (recipe: Recipe) => {
    const response = await fetch(`${PUBLIC_API_URL}/recipes`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(recipe)
    });
    if (!response.ok) {
        throw new Error('Failed to create recipe');
    }
    const data = await response.json();
    return data;
}

const removeRecipe = async (id: number) => {
    const response = await fetch(`${PUBLIC_API_URL}/recipes/${id}`, {
        method: 'DELETE'
    });
    if (!response.ok) {
        throw new Error(`Failed to delete recipe with id ${id}`);
    }
    const data = await response.json();
    return data;
}

export { getRecipes, getRecipe, createRecipe, removeRecipe };