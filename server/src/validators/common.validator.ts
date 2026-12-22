import { isValidObjectId } from 'mongoose';
import { z } from 'zod';

export const objectIdSchema = z
    .string()
    .refine((value) => isValidObjectId(value), 'The userId must be a valid ObjectId.');
