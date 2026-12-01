import { Context } from 'hono';
import * as planEntryService from '../services/planEntryService';

const getEntriesByPlanId = async (c: Context) => {
    const planId = Number(c.req.param('planId'));
    const entries = await planEntryService.getEntriesByPlanId(planId);

    if (!entries) {
        return c.json({ error: 'Entries not found' }, 404);
    }

    return c.json(entries);
}

const getEntryByRecipeId = async (c: Context) => {
    const planId = Number(c.req.param('planId'));
    const recipeId = Number(c.req.param('recipeId'));
    const entry = await planEntryService.getEntryByRecipeId(planId, recipeId);

    if (!entry) {
        return c.json({ error: 'Entry not found' }, 404);
    }

    return c.json(entry);
}

const createEntry = async (c: Context) => {
    const planId = Number(c.req.param('planId'));
    const data = await c.req.json();

    if (!data.mealPlanId || !data.recipeId || !data.dayOfWeek) {
        return c.json({ error: 'Missing required fields' }, 400);
    }

    try {
        const entry = await planEntryService.createEntry(
            data.mealPlanId,
            data.recipeId,
            data.dayOfWeek

        );

        return c.json(entry);

    } catch (error) {
        return c.json({ error: 'Error creating entry' }, 500);
    }
}

const removeEntry = async (c: Context) => {
    const planId = Number(c.req.param('planId'));
    const recipeId = Number(c.req.param('recipeId'));
    const entry = await planEntryService.removeEntry(planId, recipeId);

    if (!entry) {
        return c.json({ error: 'Entry not found' }, 404);
    }

    return c.json(entry);
}

export { getEntriesByPlanId, getEntryByRecipeId, createEntry, removeEntry };