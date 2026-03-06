// Auth0 JWT custom claims namespace
export const AUTH0_NAMESPACE = 'https://adgate.io';

export type AdgateRole = 'restaurant' | 'advertiser';

// Claims added to the JWT for restaurant users (restaurant SPA)
export interface RestaurantJwtClaims {
    'https://adgate.io/role': 'restaurant';
    'https://adgate.io/restaurantId': string;
}

// Claims added to the JWT for advertiser users (advertiser SPA)
export interface AdvertiserJwtClaims {
    'https://adgate.io/role': 'advertiser';
    'https://adgate.io/advertiserId': string;
}

// Decoded JWT payload shape shared across both apps
export interface AdgateJwtPayload {
    sub: string;           // Auth0 user ID
    email: string;
    email_verified: boolean;
    iat: number;
    exp: number;
    aud: string | string[];
    iss: string;
    'https://adgate.io/role': AdgateRole;
    'https://adgate.io/restaurantId'?: string;
    'https://adgate.io/advertiserId'?: string;
}
