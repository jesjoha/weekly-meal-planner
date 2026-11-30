import { db } from '../prisma/db';

type PlanEntryColumn = Parameters<typeof db.orm.public.PlanEntry.select>[number];

const returnRows = ["id", "mealPlanId", "recipeId", "dayOfWeek"] as const satisfies readonly PlanEntryColumn[];

const getEntriesByPlanId = async (planId: number) => {
    const entry = db.orm.public.PlanEntry
        .select(...returnRows)
        .where({ mealPlanId: planId })
        .all();

    return entry;
}

const getEntryById = async (id: number) => {
    const entry = db.orm.public.PlanEntry
        .select(...returnRows)
        .where({ id })
        .first();

    return entry;
}

const createEntry = async (mealPlanId: number, recipeId: number, dayOfWeek: number) => {
    const entry = db.orm.public.PlanEntry
        .select(...returnRows)
        .create({
            mealPlanId,
            recipeId,
            dayOfWeek
        });

    return entry;
}

const removeEntry = async (id: number) => {
    const entry = db.orm.public.PlanEntry
        .select(...returnRows)
        .where({ id })
        .delete();

    return entry;
}

export { getEntriesByPlanId, getEntryById, createEntry, removeEntry };