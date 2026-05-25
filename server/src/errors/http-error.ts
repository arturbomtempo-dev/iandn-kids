export class HttpError extends Error {
    readonly statusCode: number;
    readonly cause?: unknown;

    constructor(statusCode: number, message: string, cause?: unknown) {
        super(message);
        this.name = 'HttpError';
        this.statusCode = statusCode;
        this.cause = cause;
    }
}