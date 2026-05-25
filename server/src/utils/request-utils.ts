import { Types } from 'mongoose';
import { HttpError } from '../errors/http-error';

export const requirePathParam = (
    paramValue: string | undefined,
    paramName = 'id'
): string => {
    if (!paramValue || !paramValue.trim()) {
        throw new HttpError(
            400,
            `Path parameter "${paramName}" is required.`
        );
    }

    return paramValue;
};

export const requireObjectId = (
    paramValue: string | undefined,
    paramName = 'id'
): string => {
    const value = requirePathParam(paramValue, paramName);

    if (!Types.ObjectId.isValid(value)) {
        throw new HttpError(
            400,
            `Path parameter "${paramName}" must be a valid ObjectId.`
        );
    }

    return value;
};