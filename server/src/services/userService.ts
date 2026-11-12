import * as userRepo from '../repositories/userRepository.js';

const getAllUsers = async () => {
  return await userRepo.getAllUsers();
}

export { getAllUsers };