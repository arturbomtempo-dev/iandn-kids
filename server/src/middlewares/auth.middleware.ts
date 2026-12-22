import { RequestHandler } from 'express';
import { env } from '../config/env';
import { HttpError } from '../errors/http-error';

export const requireApiToken: RequestHandler = (req, res, next) => {
    const authorization = req.headers.authorization?.trim();

    if (!authorization) {
        return next(new HttpError(401, 'Token not provided.'));
    }

    const [scheme, token, ...rest] = authorization.split(' ');

    if (scheme !== 'Bearer' || rest.length > 0 || token !== env.apiSecretKey) {
        return next(new HttpError(401, 'Invalid token.'));
    }

    next();
};
