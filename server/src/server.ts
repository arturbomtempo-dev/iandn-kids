import { app } from './app';
import { connectDatabase } from './config/database';
import { env } from './config/env';

connectDatabase().catch((error) => console.error('Failed to connect to MongoDB.', error));

if (!process.env.VERCEL) {
    app.listen(env.port, () => console.log(`Server is running on port ${env.port}.`));
}

export default app;
