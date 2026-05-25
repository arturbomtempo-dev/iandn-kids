import { UserInterface } from '../interfaces/user-interface';
import { HttpError } from '../errors/http-error';
import {
    createUserRepository,
    deleteUserRepository,
    findAllUsersRepository,
    findUserByIdRepository,
    updateUserRepository,
} from '../repositories/user-repository';
import { rethrowServiceError } from '../utils/service-error';

export const findAllUsersService = async () => {
    try {
        return await findAllUsersRepository();
    } catch (error) {
        rethrowServiceError(error, 'Error retrieving all users.');
    }
};

export const findUserByIdService = async (userId: string) => {
    try {
        if (!userId.trim()) {
            throw new HttpError(400, 'User ID not provided.');
        }

        const user = await findUserByIdRepository(userId);

        if (!user) {
            throw new HttpError(404, 'User not found.');
        }

        return user;
    } catch (error) {
        rethrowServiceError(error, 'Error retrieving user by ID.');
    }
};

export const createUserService = async (userData: UserInterface) => {
    try {
        return await createUserRepository(userData);
    } catch (error) {
        rethrowServiceError(error, 'Error creating user.');
    }
};

export const updateUserService = async (
    userId: string,
    userData: Partial<UserInterface>
) => {
    try {
        const updatedUser = await updateUserRepository(userId, userData);

        if (!updatedUser) {
            throw new HttpError(404, 'User not found.');
        }

        return updatedUser;
    } catch (error) {
        rethrowServiceError(error, 'Error updating user.');
    }
};

export const deleteUserService = async (userId: string) => {
    try {
        const deletedUser = await deleteUserRepository(userId);

        if (!deletedUser) {
            throw new HttpError(404, 'User not found.');
        }

        return deletedUser;
    } catch (error) {
        rethrowServiceError(error, 'Error deleting user.');
    }
};
