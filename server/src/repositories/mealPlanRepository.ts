import { db } from '../prisma/db';

type MealPlanColumn = Parameters<typeof db.orm.public.MealPlan.select>[number];

const returnCols = ['id', 'weekStart'] as const satisfies readonly MealPlanColumn[];

const getAllMealPlans = async () => {
    const mealPlans = await db.orm.public.MealPlan
    .select(...returnCols)
    .all();
    
    return mealPlans;
}

const getPlanById = async (id: number) => {
    const plan = await db.orm.public.MealPlan
        .select(...returnCols)
        .where({ id })
        .first();

    return plan;
}

const createPlan = async (weekStart: Date) => {
    const plan = await db.orm.public.MealPlan
    .select(...returnCols)
    .create({ weekStart })

    return plan;
}

const removePlan = async (id: number) => {
    const plan = await db.orm.public.MealPlan
        .select(...returnCols)
        .where({ id })
        .delete();

    return plan;
}

export { getAllMealPlans, getPlanById, createPlan, removePlan };