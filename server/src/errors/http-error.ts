export class HttpError extends Error {
    constructor(
        public readonly statusCode: number,
        message: string
    ) {
        super(message);
        this.name = 'HttpError';
    }
}

export const notFoundError = (resource: string) => new HttpError(404, `${resource} not found.`);
