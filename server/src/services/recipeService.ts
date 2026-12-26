import * as recipeRepository from '../repositories/recipeRepository';

const getAllRecipes = async () => {
  const recipes = await recipeRepository.getAllRecipes();
  return recipes;
};

const getRecipeById = async (id: number) => {
  const recipe = await recipeRepository.getRecipeById(id);
  return recipe;
};

const createRecipe = async (name: string, instructions: string, defaultServings: number, prepMinutes: number) => {
  const recipe = await recipeRepository.createRecipe(name, instructions, defaultServings, prepMinutes);
  return recipe;
};

const updateRecipe = async (id: number, name: string, instructions: string, defaultServings: number, prepMinutes: number) => {
  const recipe = await recipeRepository.updateRecipe(id, name, instructions, defaultServings, prepMinutes);
  return recipe;
}

const removeRecipe = async (id: number) => {
  const recipe = await recipeRepository.removeRecipe(id);
  return recipe;
};

export { getAllRecipes, getRecipeById, createRecipe, updateRecipe, removeRecipe };