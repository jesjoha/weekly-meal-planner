import { Context } from 'hono';
import * as planService from '../services/mealPlanService';

const getAllPlans = async (c: Context) => {
    const plans = await planService.getAllMealPlans();
    return c.json(plans);
}

const getPlanById = async (c: Context) => {
    const id = Number(c.req.param('id'));

    const plan = await planService.getPlanById(id);

    if (!plan) {
        return c.json({ error: 'Plan not found' }, 404);
    }

    return c.json(plan);
}

const removePlan = async (c: Context) => {
    const id = Number(c.req.param('id'));

    const plan = await planService.removePlan(id);

    if (!plan) {
        return c.json({ error: 'Plan not found' }, 404);
    }

    return c.json(plan, 200);
}

const createPlan = async (c: Context) => {
    const data = await c.req.json();

    if (!data.weekStart) {
        return c.json({ error: 'weekStart is required' }, 400);
    }

    try {
        const plan = await planService.createPlan(data.weekStart);
        return c.json(plan, 201);

    } catch (error) {
        return c.json({ error: 'Failed to create plan' }, 500);
    }
}

export { getAllPlans, getPlanById, removePlan, createPlan };