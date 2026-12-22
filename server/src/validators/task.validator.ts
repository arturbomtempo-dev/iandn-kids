import { z } from 'zod';
import { objectIdSchema } from './common.validator';

export const taskSchema = z.object({
    title: z.string().min(5, 'The task title must be at least 5 characters long.'),
    weekDay: z.string().min(6, 'The weekday must be at least 6 characters long.'),
    time: z.string().regex(/^\d{2}:\d{2}$/, 'The time must be in the format xx:xx.'),
    userId: objectIdSchema,
});

export type TaskInput = z.infer<typeof taskSchema>;
