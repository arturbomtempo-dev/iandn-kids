import 'dotenv/config';

const requireEnv = (name: string): string => {
    const value = process.env[name];

    if (!value) {
        throw new Error(`Missing required environment variable: ${name}`);
    }

    return value;
};

export const env = {
    port: Number(process.env.PORT) || 3000,
    databaseUrl: requireEnv('DATABASE_URL'),
    apiSecretKey: requireEnv('SECRET_KEY'),
};
