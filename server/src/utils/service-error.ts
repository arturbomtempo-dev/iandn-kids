import { HttpError } from '../errors/http-error';

export const rethrowServiceError = (
    error: unknown,
    fallbackMessage: string
): never => {
    if (error instanceof HttpError) {
        throw error;
    }

    throw new HttpError(500, fallbackMessage, error);
};