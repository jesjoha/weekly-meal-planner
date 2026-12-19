import * as ingredientsApi from '#lib/apis/ingredients-api.ts';
import type { Ingredient, NewIngredient } from '#lib/types.ts';

let ingredientState = $state(<Ingredient[]>[]);

const useIngredientState = () => {
    return {
        get ingredients() {
            return ingredientState;
        },
        add: async (ingredient: NewIngredient) => {
            
            const newIngredient = await ingredientsApi.createIngredient(ingredient);
            ingredientState.push(newIngredient);
            
        },
        getAll: async () => {
            
            const ingredients = await ingredientsApi.getIngredients();
            ingredientState = ingredients;
            return ingredients;
            
        },
        getOne: async (id: number) => {
            
            const ingredient = await ingredientsApi.getIngredient(id);
            return ingredient;
            
        },
        remove: async (id: number) => {
            
            await ingredientsApi.removeIngredient(id);
            ingredientState = ingredientState.filter(ingredient => ingredient.id !== id);
        },
        update: async (id: number, ingredient: NewIngredient) => {
            
            const updatedIngredient = await ingredientsApi.updateIngredient(id, ingredient);
            const index = ingredientState.findIndex(ing => ing.id === id);
            if (index !== -1) {
                ingredientState[index] = updatedIngredient;
            }
            return updatedIngredient;
        }
    };
}

export { useIngredientState };