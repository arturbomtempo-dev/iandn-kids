import { Response } from 'express';
import { HttpError } from '../errors/http-error';

const isInvalidObjectIdError = (error: unknown): boolean => {
    if (!(error instanceof Error)) {
        return false;
    }

    return (
        (error as { name?: string }).name === 'CastError' ||
        error.message.includes('Cast to ObjectId failed')
    );
};

export const handleErrorResponse = (
    res: Response,
    error: unknown,
    context?: string
) => {
    if (error instanceof HttpError) {
        res.status(error.statusCode).json({
            message: error.message,
        });
        return;
    }

    if (isInvalidObjectIdError(error)) {
        res.status(400).json({
            message: context
                ? `The provided ID is not valid for ${context}.`
                : 'The provided ID is not valid.',
        });
        return;
    }

    const message = error instanceof Error ? error.message : 'Unknown error.';

    res.status(500).json({
        message,
    });
};
