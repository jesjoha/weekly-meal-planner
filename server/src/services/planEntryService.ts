import * as entryRepo from '../repositories/planEntryRepository';

const getEntriesByPlanId = async (planId: number) => {
    return await entryRepo.getEntriesByPlanId(planId);
}

const getEntryByRecipeId = async (planId: number, recipeId: number) => {
    return await entryRepo.getEntryByRecipeId(planId, recipeId);
}

const createEntry = async (mealPlanId: number, recipeId: number, dayOfWeek: number) => {
    return await entryRepo.createEntry(mealPlanId, recipeId, dayOfWeek);
}

const removeEntry = async (mealPlanId: number, recipeId: number) => {
    return await entryRepo.removeEntry(mealPlanId, recipeId);
}

export { getEntriesByPlanId, getEntryByRecipeId, createEntry, removeEntry };