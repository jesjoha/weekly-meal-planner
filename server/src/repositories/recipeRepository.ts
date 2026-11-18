import { db } from '../prisma/db';

const getAllRecipes = async () => {
  const recipes = await db.orm.public.Recipe.all();
  return recipes;
};

const getRecipeById = async (id: number) => {
  const recipe = await db.orm.public.Recipe.where({ id }).first();
  return recipe;
};

export { getAllRecipes, getRecipeById };