import * as recipesApi from '#lib/apis/recipes-api.ts';
import type { NewRecipe, Recipe } from '#lib/types.ts';

let recipeState = $state(<Recipe[]>[]);

const useRecipeState = () => {
    return {
        get recipes() {
            return recipeState;
        },
        add: async (recipe: NewRecipe) => {
            
            const newRecipe = await recipesApi.createRecipe(recipe);
            recipeState.push(newRecipe);
            
        },
        getAll: async () => {
            
            const recipes = await recipesApi.getRecipes();
            recipeState = recipes;
            return recipes;
            
        },
        getOne: async (id: number) => {
            
            const recipe = await recipesApi.getRecipe(id);
            return recipe;
            
        },
        remove: async (id: number) => {
            
            await recipesApi.removeRecipe(id);
            recipeState = recipeState.filter(recipe => recipe.id !== id);
            
        }
    };
}

export { useRecipeState };