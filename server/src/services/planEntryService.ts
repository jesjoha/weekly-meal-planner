import * as entryRepo from '../repositories/planEntryRepository';

const getEntriesByPlanId = async (planId: number) => {
    return await entryRepo.getEntriesByPlanId(planId);
}

const getEntryById = async (id: number) => {
    return await entryRepo.getEntryById(id);
}

const createEntry = async (mealPlanId: number, recipeId: number, dayOfWeek: number) => {
    return await entryRepo.createEntry(mealPlanId, recipeId, dayOfWeek);
}

const removeEntry = async (id: number) => {
    return await entryRepo.removeEntry(id);
}

export { getEntriesByPlanId, getEntryById, createEntry, removeEntry };