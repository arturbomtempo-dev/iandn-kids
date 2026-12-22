import { Task } from '../models/task.model';
import { TaskInput } from '../validators/task.validator';

const updateOptions = { new: true, runValidators: true };

export const taskRepository = {
    findAll: () => Task.find(),
    findById: (id: string) => Task.findById(id),
    create: (data: TaskInput) => Task.create(data),
    update: (id: string, data: TaskInput) => Task.findByIdAndUpdate(id, data, updateOptions),
    remove: (id: string) => Task.findByIdAndDelete(id),
};
