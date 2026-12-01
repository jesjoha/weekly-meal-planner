import * as recipeIngredientRepo from '../repositories/recipeIngredientRepository';

const getRecipeIngredients = async (recipeId: number) => {
    const ingredients = await recipeIngredientRepo.getRecipeIngredients(recipeId);
    return ingredients;
}

const getRecipeIngredientById = async (recipeId: number, ingredientId: number) => {
    const ingredient = await recipeIngredientRepo.getRecipeIngredientById(recipeId, ingredientId);
    return ingredient;
}

const createRecipeIngredient = async (recipeId: number, ingredientId: number, quantity: number, unit: string) => {
    const newIngredient = await recipeIngredientRepo.createRecipeIngredient(recipeId, ingredientId, quantity, unit);
    return newIngredient;
}

const removeRecipeIngredient = async (recipeId: number, ingredientId: number) => {
    const removedIngredient = await recipeIngredientRepo.removeRecipeIngredient(recipeId, ingredientId);
    return removedIngredient;
}

export { getRecipeIngredients, getRecipeIngredientById, createRecipeIngredient, removeRecipeIngredient };