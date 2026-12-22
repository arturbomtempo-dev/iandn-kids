import { Router } from 'express';
import { userController } from '../controllers/user.controller';
import { validateBody, validateObjectIdParam } from '../middlewares/validation.middleware';
import { userSchema } from '../validators/user.validator';

export const userRouter = Router();

userRouter.param('id', validateObjectIdParam);

userRouter.get('/', userController.findAll);
userRouter.get('/search/:id', userController.findById);
userRouter.get('/:id', userController.findById);
userRouter.post('/', validateBody(userSchema), userController.create);
userRouter.put('/:id', validateBody(userSchema), userController.update);
userRouter.delete('/:id', userController.remove);
