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

export { getAllRecipes, getRecipeById };