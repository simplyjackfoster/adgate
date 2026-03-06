export type AdvertiserStatus = 'active' | 'inactive' | 'suspended';

export interface Advertiser {
    id: string;
    auth0UserId: string;
    companyName: string;
    contactName: string;
    email: string;
    phone?: string;
    logoUrl?: string;
    website?: string;
    status: AdvertiserStatus;
    createdAt: string; // ISO 8601
    updatedAt: string;
}
