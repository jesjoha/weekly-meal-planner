import * as planRepo from '../repositories/mealPlanRepository';

const getAllMealPlans = async () => {
    return await planRepo.getAllMealPlans();
}

const getPlanById = async (id: number) => {
    return await planRepo.getPlanById(id);
}

const createPlan = async (weekStart: Date) => {
    return await planRepo.createPlan(weekStart);
}

const removePlan = async (id: number) => {
    return await planRepo.removePlan(id);
}

export { getAllMealPlans, getPlanById, createPlan, removePlan };