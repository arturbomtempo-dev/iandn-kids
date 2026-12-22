import { notFoundError } from '../errors/http-error';
import { userRepository } from '../repositories/user.repository';
import { UserInput } from '../validators/user.validator';

const ensureExists = <T>(user: T | null): T => {
    if (!user) {
        throw notFoundError('User');
    }

    return user;
};

export const userService = {
    findAll: () => userRepository.findAll(),
    findById: async (id: string) => ensureExists(await userRepository.findById(id)),
    create: (data: UserInput) => userRepository.create(data),
    update: async (id: string, data: UserInput) =>
        ensureExists(await userRepository.update(id, data)),
    remove: async (id: string) => ensureExists(await userRepository.remove(id)),
};
