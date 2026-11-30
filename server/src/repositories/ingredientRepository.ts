import { db } from '../prisma/db';

type IngredientColumn = Parameters<typeof db.orm.public.Ingredient.select>[number];

const returnCols = ["id", "name", "category"] as const satisfies readonly IngredientColumn[];

const getAllIngredients = async () => {
    const ingredients = await db.orm.public.Ingredient
        .select(...returnCols)
        .all();
    
    return ingredients;
}

const getIngredientById = async (id: number) => {
    const ingredient = await db.orm.public.Ingredient
        .select(...returnCols)
        .where({ id })
        .first();

    return ingredient;
}

const updateIngredient = async (id: number, name: string, category: string) => {
    const ingredient = await db.orm.public.Ingredient
        .where({ id })
        .update({ name, category });

    return ingredient;
}

const createIngredient = async (name: string, category: string) => {
    const ingredient = await db.orm.public.Ingredient
        .select(...returnCols)
        .create({ name, category });

    return ingredient;
}

const createIngredientWithoutCategory = async (name: string) => {
    const ingredient = await db.orm.public.Ingredient
        .select(...returnCols)
        .create({ name });

    return ingredient;
}

const removeIngredient = async (id: number) => {
    const ingredient = await db.orm.public.Ingredient
        .select(...returnCols)
        .where({ id })
        .delete();

    return ingredient;
}

export { getAllIngredients, getIngredientById, updateIngredient, createIngredient, createIngredientWithoutCategory, removeIngredient };