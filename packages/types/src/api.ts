import type {
    Restaurant,
    QRCode,
    Advertiser,
    Wallet,
    WalletTransaction,
    Campaign,
    CampaignTargeting,
    Creative,
    Impression,
} from './domain';

// ---------------------------------------------------------------------------
// Shared
// ---------------------------------------------------------------------------

export interface ApiError {
    error: string;
    message?: string;
}

export interface PaginatedResponse<T> {
    items: T[];
    total: number;
    page: number;
    pageSize: number;
}

// ---------------------------------------------------------------------------
// Scan
// ---------------------------------------------------------------------------

export interface ScanResponse {
    restaurant: Pick<Restaurant, 'id' | 'name' | 'logoUrl'>;
    creative: Pick<Creative, 'id' | 'type' | 'url' | 'thumbnailUrl' | 'widthPx' | 'heightPx' | 'durationSec' | 'mimeType'>;
    campaignId: string;
    impressionId: string;
}

// ---------------------------------------------------------------------------
// Restaurants
// ---------------------------------------------------------------------------

export type GetRestaurantProfileResponse = Restaurant;

export interface UpdateRestaurantProfileRequest {
    name?: string;
    phone?: string;
    logoUrl?: string;
    address?: string;
    city?: string;
    state?: string;
    zip?: string;
    country?: string;
    cuisineType?: string;
}

export type UpdateRestaurantProfileResponse = Restaurant;

export interface RestaurantAnalyticsResponse {
    totalImpressions: number;
    impressionsByDay: { date: string; count: number }[];
    topCampaigns: { campaignId: string; campaignName: string; impressions: number }[];
}

// ---------------------------------------------------------------------------
// QR Codes
// ---------------------------------------------------------------------------

export interface CreateQRCodeRequest {
    label: string;
}

export type CreateQRCodeResponse = QRCode;

export type ListQRCodesResponse = QRCode[];

export interface UpdateQRCodeRequest {
    label?: string;
    status?: 'active' | 'inactive';
}

export type UpdateQRCodeResponse = QRCode;

// ---------------------------------------------------------------------------
// Advertisers
// ---------------------------------------------------------------------------

export type GetAdvertiserProfileResponse = Advertiser;

export interface UpdateAdvertiserProfileRequest {
    companyName?: string;
    contactName?: string;
    phone?: string;
    logoUrl?: string;
    website?: string;
}

export type UpdateAdvertiserProfileResponse = Advertiser;

// ---------------------------------------------------------------------------
// Wallet
// ---------------------------------------------------------------------------

export type GetWalletBalanceResponse = Wallet & {
    recentTransactions: WalletTransaction[];
};

export interface TopUpWalletRequest {
    amountCents: number;
    stripePaymentMethodId: string;
}

export interface TopUpWalletResponse {
    transaction: WalletTransaction;
    wallet: Wallet;
    stripePaymentIntentId: string;
}

// ---------------------------------------------------------------------------
// Campaigns
// ---------------------------------------------------------------------------

export interface CreateCampaignRequest {
    name: string;
    creativeId: string;
    budgetCents: number;
    costPerImpressionCents: number;
    targeting: CampaignTargeting;
    startDate: string;
    endDate: string;
}

export type CreateCampaignResponse = Campaign;

export type ListCampaignsResponse = PaginatedResponse<Campaign>;

export interface UpdateCampaignRequest {
    name?: string;
    budgetCents?: number;
    costPerImpressionCents?: number;
    targeting?: CampaignTargeting;
    startDate?: string;
    endDate?: string;
}

export type UpdateCampaignResponse = Campaign;

export interface PauseResumeCampaignRequest {
    action: 'pause' | 'resume';
}

export type PauseResumeCampaignResponse = Campaign;

// ---------------------------------------------------------------------------
// Creatives
// ---------------------------------------------------------------------------

export type ListCreativesResponse = Creative[];

export interface PresignedUrlRequest {
    fileName: string;
    mimeType: string;
    fileSizeBytes: number;
}

export interface PresignedUrlResponse {
    uploadUrl: string;   // S3 pre-signed PUT URL
    creativeId: string;  // ID reserved for this creative
    expiresAt: string;
}

export interface UpdateCreativeMetadataRequest {
    name?: string;
    widthPx?: number;
    heightPx?: number;
    durationSec?: number;
}

export type UpdateCreativeMetadataResponse = Creative;

// ---------------------------------------------------------------------------
// Reports
// ---------------------------------------------------------------------------

export interface ReportExportRequest {
    campaignId?: string;
    startDate: string;
    endDate: string;
    format: 'csv' | 'json';
}

export interface ReportExportResponse {
    downloadUrl: string;
    expiresAt: string;
}

// ---------------------------------------------------------------------------
// Impressions (internal / analytics use)
// ---------------------------------------------------------------------------

export type ImpressionRecord = Impression;
