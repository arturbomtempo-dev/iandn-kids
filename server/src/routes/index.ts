import { Router } from 'express';
import { getApiInfo } from '../controllers/info.controller';
import { requireApiToken } from '../middlewares/auth.middleware';
import { contactRouter } from './contact.routes';
import { postRouter } from './post.routes';
import { taskRouter } from './task.routes';
import { userRouter } from './user.routes';

export const router = Router();

router.get('/', getApiInfo);
router.use('/users', requireApiToken, userRouter);
router.use('/posts', requireApiToken, postRouter);
router.use('/tasks', requireApiToken, taskRouter);
router.use('/contacts', requireApiToken, contactRouter);
