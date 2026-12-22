import { ErrorRequestHandler, RequestHandler } from 'express';
import { HttpError } from '../errors/http-error';

const DUPLICATE_KEY_ERROR_CODE = 11000;

const isJsonSyntaxError = (error: unknown) => error instanceof SyntaxError && 'body' in error;

const isDuplicateKeyError = (error: unknown) =>
    (error as { code?: number }).code === DUPLICATE_KEY_ERROR_CODE;

export const notFoundHandler: RequestHandler = (req, res) => {
    res.status(404).json({ message: 'Route not found.' });
};

export const errorHandler: ErrorRequestHandler = (error, req, res, next) => {
    if (error instanceof HttpError) {
        return res.status(error.statusCode).json({ message: error.message });
    }

    if (isJsonSyntaxError(error)) {
        return res
            .status(400)
            .json({ message: 'JSON parsing error. Please check the format of your JSON.' });
    }

    if (isDuplicateKeyError(error)) {
        return res.status(409).json({ message: 'A record with the provided data already exists.' });
    }

    console.error(error);
    res.status(500).json({ message: 'Internal server error.' });
};
