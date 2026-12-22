import { Router } from 'express';
import { contactController } from '../controllers/contact.controller';
import { validateBody, validateObjectIdParam } from '../middlewares/validation.middleware';
import { contactSchema } from '../validators/contact.validator';

export const contactRouter = Router();

contactRouter.param('id', validateObjectIdParam);

contactRouter.get('/', contactController.findAll);
contactRouter.get('/search/:id', contactController.findById);
contactRouter.get('/:id', contactController.findById);
contactRouter.post('/', validateBody(contactSchema), contactController.create);
contactRouter.put('/:id', validateBody(contactSchema), contactController.update);
contactRouter.delete('/:id', contactController.remove);
