import { SSMClient, GetParametersCommand } from '@aws-sdk/client-ssm';

const ssm = new SSMClient({ region: process.env.AWS_REGION ?? 'us-east-1' });

interface Config {
    DATABASE_URL: string;
    AUTH0_DOMAIN: string;
    STRIPE_SECRET_KEY: string;
    STRIPE_WEBHOOK_SECRET: string;
}

let _config: Config | null = null;

export async function getConfig(): Promise<Config> {
    if (_config) return _config;

    // In local dev, fall back to process.env
    if (process.env.NODE_ENV !== 'production') {
        _config = {
            DATABASE_URL: process.env.DATABASE_URL!,
            AUTH0_DOMAIN: process.env.AUTH0_DOMAIN!,
            STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY!,
            STRIPE_WEBHOOK_SECRET: process.env.STRIPE_WEBHOOK_SECRET!,
        };
        return _config;
    }

    const { Parameters } = await ssm.send(new GetParametersCommand({
        Names: [
            '/adgate/prod/DATABASE_URL',
            '/adgate/prod/AUTH0_DOMAIN',
            '/adgate/prod/STRIPE_SECRET_KEY',
            '/adgate/prod/STRIPE_WEBHOOK_SECRET',
        ],
        WithDecryption: true,
    }));

    _config = Object.fromEntries(
        (Parameters ?? []).map((p) => [p.Name!.split('/').pop()!, p.Value!])
    ) as Config;

    return _config;
}
