import { taskService } from '../services/task.service';
import { asyncHandler } from '../utils/async-handler';

export const taskController = {
    findAll: asyncHandler(async (req, res) => {
        const tasks = await taskService.findAll();
        res.status(200).json({ Tasks: tasks });
    }),

    findById: asyncHandler(async (req, res) => {
        const task = await taskService.findById(req.params.id);
        res.status(200).json({ Task: task });
    }),

    create: asyncHandler(async (req, res) => {
        const task = await taskService.create(req.body);
        res.status(201).json({ message: 'Task created successfully.', Task: task });
    }),

    update: asyncHandler(async (req, res) => {
        const task = await taskService.update(req.params.id, req.body);
        res.status(200).json({ message: 'Data updated successfully.', Task: task });
    }),

    remove: asyncHandler(async (req, res) => {
        await taskService.remove(req.params.id);
        res.status(200).json({ message: 'Deletion completed successfully.' });
    }),
};
