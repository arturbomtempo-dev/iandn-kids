import { Router } from 'express';
import { taskController } from '../controllers/task.controller';
import { validateBody, validateObjectIdParam } from '../middlewares/validation.middleware';
import { taskSchema } from '../validators/task.validator';

export const taskRouter = Router();

taskRouter.param('id', validateObjectIdParam);

taskRouter.get('/', taskController.findAll);
taskRouter.get('/search/:id', taskController.findById);
taskRouter.get('/:id', taskController.findById);
taskRouter.post('/', validateBody(taskSchema), taskController.create);
taskRouter.put('/:id', validateBody(taskSchema), taskController.update);
taskRouter.delete('/:id', taskController.remove);
