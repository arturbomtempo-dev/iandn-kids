import mongoose from 'mongoose';
import { env } from './env';

export const connectDatabase = async () => {
    await mongoose.connect(env.databaseUrl);
    console.log('Connected to MongoDB.');
};
