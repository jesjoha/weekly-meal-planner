import { db } from '../prisma/db.js';

const getAllUsers = async () => {
  return await db.orm.public.User.all();
};


export { getAllUsers };