import { RequestHandler, RequestParamHandler } from 'express';
import { isValidObjectId } from 'mongoose';
import { ZodSchema } from 'zod';
import { HttpError } from '../errors/http-error';

export const validateBody =
    (schema: ZodSchema): RequestHandler =>
    (req, res, next) => {
        const result = schema.safeParse(req.body);

        if (!result.success) {
            const message = result.error.errors.map((error) => error.message).join(', ');
            return next(new HttpError(400, message));
        }

        req.body = result.data;
        next();
    };

export const validateObjectIdParam: RequestParamHandler = (req, res, next, value: string) => {
    if (!isValidObjectId(value)) {
        return next(new HttpError(400, 'The provided ID is not valid.'));
    }

    next();
};
