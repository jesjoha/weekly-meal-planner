import { PUBLIC_API_URL } from '$app/env/public';
import type { NewRecipe, Recipe } from '#lib/types.ts';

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
    if (!response.ok && response.status !== 404) {
        throw new Error(`Failed to fetch recipe with id ${id}`);
    }
    if (!response.ok && response.status === 404) {
        throw new Error(`Recipe with id ${id} not found`);
    }
    const data = await response.json();
    return data;
}

const createRecipe = async (recipe: NewRecipe) => {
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

const updateRecipe = async (id: number, recipe: NewRecipe) => {
    const response = await fetch(`${PUBLIC_API_URL}/recipes/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(recipe)
    });
    if (!response.ok) {
        throw new Error(`Failed to update recipe with id ${id}`);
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

export { getRecipes, getRecipe, createRecipe, updateRecipe, removeRecipe };