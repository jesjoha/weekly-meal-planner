import { Context } from 'hono';
import * as userService from '../services/userService.js';

const getAllUsers = async (c: Context) => {
  try {
    const users = await userService.getAllUsers();
    return c.json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    return c.json({ error: 'Failed to fetch users' }, 500);
  }
};

export { getAllUsers };