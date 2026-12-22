import { Router } from 'express';
import { postController } from '../controllers/post.controller';
import { validateBody, validateObjectIdParam } from '../middlewares/validation.middleware';
import { postSchema } from '../validators/post.validator';

export const postRouter = Router();

postRouter.param('id', validateObjectIdParam);

postRouter.get('/', postController.findAll);
postRouter.get('/search/:id', postController.findById);
postRouter.get('/:id', postController.findById);
postRouter.post('/', validateBody(postSchema), postController.create);
postRouter.put('/:id', validateBody(postSchema), postController.update);
postRouter.delete('/:id', postController.remove);
