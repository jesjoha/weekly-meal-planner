import { PUBLIC_API_URL } from '$app/env/public';
import type { Ingredient, NewIngredient } from '#lib/types.ts';

const getIngredients = async () => {
    const response = await fetch(`${PUBLIC_API_URL}/ingredients`);
    if (!response.ok) {
        throw new Error('Failed to fetch ingredients');
    }
    const data = await response.json();
    return data;
}

const getIngredient = async (id: number) => {
    const response = await fetch(`${PUBLIC_API_URL}/ingredients/${id}`);
    if (!response.ok) {
        throw new Error(`Failed to fetch ingredient with id ${id}`);
    }
    const data = await response.json();
    return data;
}

const createIngredient = async (ingredient: NewIngredient) => {
    const response = await fetch(`${PUBLIC_API_URL}/ingredients`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(ingredient)
    });
    if (!response.ok) {
        throw new Error('Failed to create ingredient');
    }
    const data = await response.json();
    return data;
}

const removeIngredient = async (id: number) => {
    const response = await fetch(`${PUBLIC_API_URL}/ingredients/${id}`, {
        method: 'DELETE'
    });
    if (!response.ok) {
        throw new Error(`Failed to delete ingredient with id ${id}`);
    }
    const data = await response.json();
    return data;
}

const updateIngredient = async (id: number, ingredient: NewIngredient) => {
    const response = await fetch(`${PUBLIC_API_URL}/ingredients/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(ingredient)
    });
    if (!response.ok) {
        throw new Error(`Failed to update ingredient with id ${id}`);
    }
    const data = await response.json();
    return data;
}

export { getIngredients, getIngredient, createIngredient, removeIngredient, updateIngredient };