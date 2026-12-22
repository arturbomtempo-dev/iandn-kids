import { User } from '../models/user.model';
import { UserInput } from '../validators/user.validator';

const updateOptions = { new: true, runValidators: true };

export const userRepository = {
    findAll: () => User.find(),
    findById: (id: string) => User.findById(id),
    create: (data: UserInput) => User.create(data),
    update: (id: string, data: UserInput) => User.findByIdAndUpdate(id, data, updateOptions),
    remove: (id: string) => User.findByIdAndDelete(id),
};
