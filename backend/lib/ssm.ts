import { SSM } from '@aws-sdk/client-ssm';

export interface Config {
    DATABASE_URL: string;
    AUTH0_DOMAIN: string;
    STRIPE_SECRET_KEY: string;
    STRIPE_WEBHOOK_SECRET: string;
    [key: string]: string;
}

const ssm = new SSM({});
let _config: Config | null = null;

export async function getConfig(): Promise<Config> {
    if (_config) return _config;

    const prefix = process.env.SSM_PREFIX || '/adgate/prod/';

    const { Parameters } = await ssm.getParametersByPath({
        Path: prefix,
        WithDecryption: true,
    });

    const parameters = Object.fromEntries(
        (Parameters ?? []).map((p) => [p.Name!.split('/').pop()!, p.Value!])
    );
    _config = parameters as unknown as Config;

    return _config;
}
