export interface Config {
    DATABASE_URL: string;
    AUTH0_DOMAIN: string;
    STRIPE_SECRET_KEY: string;
    STRIPE_WEBHOOK_SECRET: string;
    [key: string]: string;
}
export declare function getConfig(): Promise<Config>;
