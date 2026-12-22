import cors from 'cors';
import express from 'express';
import { errorHandler, notFoundHandler } from './middlewares/error.middleware';
import { router } from './routes';

export const app = express();

app.use(
    cors({
        methods: ['GET', 'POST', 'PUT', 'DELETE'],
        allowedHeaders: ['Content-Type', 'Authorization'],
    })
);
app.use(express.json());
app.use(router);
app.use(notFoundHandler);
app.use(errorHandler);
