import { browser } from '$app/env';
import * as ingredientsApi from '#lib/apis/ingredients-api.ts';
import type { Ingredient } from '#lib/types.ts';

let ingredientState = $state(<Ingredient[]>[]);

const useIngredientState = () => {
    return {
        get ingredients() {
            return ingredientState;
        },
        add: async (ingredient: Ingredient) => {
            
            const newIngredient = await ingredientsApi.createIngredient(ingredient);
            ingredientState.push(newIngredient);
            
        },
        getAll: async () => {
            
            const ingredients = await ingredientsApi.getIngredients();
            ingredientState = ingredients;
            return ingredients;
            
        },
        getOne: async (id: string) => {
            
            const ingredient = await ingredientsApi.getIngredient(id);
            return ingredient;
            
        },
        remove: async (id: string) => {
            
            await ingredientsApi.removeIngredient(id);
            ingredientState = ingredientState.filter(ingredient => ingredient.id !== id);
            
        }
    };
}

export { useIngredientState };