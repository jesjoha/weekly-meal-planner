import * as recipeRepository from '../repositories/recipeRepository';

const getAllRecipes = async () => {
  const recipes = await recipeRepository.getAllRecipes();
  return recipes;
};

const getRecipeById = async (id: number) => {
  const recipe = await recipeRepository.getRecipeById(id);
  return recipe;
};

export { getAllRecipes, getRecipeById };