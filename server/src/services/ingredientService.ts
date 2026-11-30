import * as ingredientService from '../repositories/ingredientRepository';

const getAllIngredients = async () => {
    const ingredients = await ingredientService.getAllIngredients();
    return ingredients;
}

const getIngredientById = async (id: number) => {
    const ingredient = await ingredientService.getIngredientById(id);
    return ingredient;
}

const updateIngredient = async (id: number, name: string, category: string) => {
    const ingredient = await ingredientService.updateIngredient(id, name, category);
    return ingredient;
}

const createIngredient = async (name: string, category: string) => {
    if (!category) {
        return await ingredientService.createIngredientWithoutCategory(name);
    }
    const ingredient = await ingredientService.createIngredient(name, category);
    return ingredient;
}

const removeIngredient = async (id: number) => {
    const ingredient = await ingredientService.removeIngredient(id);
    return ingredient;
}

export { getAllIngredients, getIngredientById, updateIngredient, createIngredient, removeIngredient };