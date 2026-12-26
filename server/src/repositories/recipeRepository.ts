import { db } from '../prisma/db';

type RecipeColumn = Parameters<typeof db.orm.public.Recipe.select>[number];

const returnCols = ["id", "name", "instructions", "defaultServings", "prepMinutes"] as const satisfies readonly RecipeColumn[];

const getAllRecipes = async () => {
  	const recipes = await db.orm.public.Recipe
  		.select(...returnCols)
		.all();
  
	return recipes;
};

const getRecipeById = async (id: number) => {
  	const recipe = await db.orm.public.Recipe
  		.select(...returnCols)
  		.where({ id }).first();
  
	return recipe;
};

const createRecipe = async (name: string, instructions: string, defaultServings: number, prepMinutes: number) => {
	const recipe = await db.orm.public.Recipe
		.select(...returnCols)
		.create({
			name,
			instructions,
			defaultServings,
			prepMinutes
		});

	return recipe;
}

const updateRecipe = async (id: number, name: string, instructions: string, defaultServings: number, prepMinutes: number) => {
	const recipe = await db.orm.public.Recipe
		.select(...returnCols)
		.where({ id })
		.update({
			name,
			instructions,
			defaultServings,
			prepMinutes
		});

	return recipe;
}

const removeRecipe = async (id: number) => {
	const recipe = await db.orm.public.Recipe
		.select(...returnCols)
		.where({ id })
		.delete();

	return recipe;
}

export { getAllRecipes, getRecipeById, createRecipe, updateRecipe, removeRecipe };