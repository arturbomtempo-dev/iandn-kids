import { TaskInterface } from '../interfaces/task-interface';
import { HttpError } from '../errors/http-error';
import {
    createTaskRepository,
    deleteTaskRepository,
    findAllTasksRepository,
    findTaskByIdRepository,
    updateTaskRepository,
} from '../repositories/task-repository';
import { rethrowServiceError } from '../utils/service-error';

export const findAllTasksService = async () => {
    try {
        return await findAllTasksRepository();
    } catch (error) {
        rethrowServiceError(error, 'Error retrieving all tasks.');
    }
};

export const findTaskByIdService = async (taskId: string) => {
    try {
        if (!taskId.trim()) {
            throw new HttpError(400, 'Task ID not provided.');
        }

        const task = await findTaskByIdRepository(taskId);

        if (!task) {
            throw new HttpError(404, 'Task not found.');
        }

        return task;
    } catch (error) {
        rethrowServiceError(error, 'Error retrieving task by ID.');
    }
};

export const createTaskService = async (taskData: TaskInterface) => {
    try {
        return await createTaskRepository(taskData);
    } catch (error) {
        rethrowServiceError(error, 'Error creating task.');
    }
};

export const updateTaskService = async (
    taskId: string,
    taskData: Partial<TaskInterface>
) => {
    try {
        const updatedTask = await updateTaskRepository(taskId, taskData);

        if (!updatedTask) {
            throw new HttpError(404, 'Task not found.');
        }

        return updatedTask;
    } catch (error) {
        rethrowServiceError(error, 'Error updating task.');
    }
};

export const deleteTaskService = async (taskId: string) => {
    try {
        const deletedTask = await deleteTaskRepository(taskId);

        if (!deletedTask) {
            throw new HttpError(404, 'Task not found.');
        }

        return deletedTask;
    } catch (error) {
        rethrowServiceError(error, 'Error deleting task.');
    }
};
