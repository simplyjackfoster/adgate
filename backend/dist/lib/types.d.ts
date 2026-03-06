export interface AuthorizerContext {
    jwt: {
        claims: {
            sub: string;
            'https://adgate.io/role': 'restaurant' | 'advertiser';
            'https://adgate.io/entity_id': string;
        };
    };
}
