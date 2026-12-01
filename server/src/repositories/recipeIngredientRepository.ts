import { db } from '../prisma/db';

type RecipeIngredientColumn = Parameters<typeof db.orm.public.RecipeIngredient.select>[number];

const returnCols = ['recipeId', 'ingredientId', 'quantity', 'unit'] as const satisfies readonly RecipeIngredientColumn[];

const getRecipeIngredients = async (recipeId: number) => {
    const ingredients = await db.orm.public.RecipeIngredient
        .select(...returnCols)
        .where({ recipeId })
        .all();

    return ingredients;
}

const getRecipeIngredientById = async (recipeId: number, ingredientId: number) => {
    const ingredient = await db.orm.public.RecipeIngredient
        .select(...returnCols)
        .where({ recipeId, ingredientId })
        .first();

    return ingredient;
}

const createRecipeIngredient = async (recipeId: number, ingredientId: number, quantity: number, unit: string) => {
    const newIngredient = await db.orm.public.RecipeIngredient
        .select(...returnCols)
        .create({ recipeId, ingredientId, quantity, unit });

    return newIngredient;
}

const removeRecipeIngredient = async (recipeId: number, ingredientId: number) => {
    const removedIngredient = await db.orm.public.RecipeIngredient
        .select(...returnCols)
        .where({ recipeId, ingredientId })
        .delete();
    
    return removedIngredient;
}

export { getRecipeIngredients, getRecipeIngredientById, createRecipeIngredient, removeRecipeIngredient };