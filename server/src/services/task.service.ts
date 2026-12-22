import { notFoundError } from '../errors/http-error';
import { taskRepository } from '../repositories/task.repository';
import { TaskInput } from '../validators/task.validator';

const ensureExists = <T>(task: T | null): T => {
    if (!task) {
        throw notFoundError('Task');
    }

    return task;
};

export const taskService = {
    findAll: () => taskRepository.findAll(),
    findById: async (id: string) => ensureExists(await taskRepository.findById(id)),
    create: (data: TaskInput) => taskRepository.create(data),
    update: async (id: string, data: TaskInput) =>
        ensureExists(await taskRepository.update(id, data)),
    remove: async (id: string) => ensureExists(await taskRepository.remove(id)),
};
