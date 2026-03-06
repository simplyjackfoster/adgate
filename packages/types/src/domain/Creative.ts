export type CreativeType = 'image' | 'video';
export type CreativeStatus = 'pending' | 'active' | 'rejected';

export interface Creative {
    id: string;
    advertiserId: string;
    name: string;
    type: CreativeType;
    url: string;          // S3 public or CDN URL
    thumbnailUrl?: string;
    widthPx?: number;
    heightPx?: number;
    durationSec?: number; // video only
    mimeType: string;
    fileSizeBytes: number;
    status: CreativeStatus;
    rejectionReason?: string;
    createdAt: string;
    updatedAt: string;
}

export interface Impression {
    id: string;
    campaignId: string;
    creativeId: string;
    advertiserId: string;
    restaurantId: string;
    qrCodeId: string;
    userAgent?: string;
    ipHash?: string; // hashed for privacy
    timestamp: string;
}
