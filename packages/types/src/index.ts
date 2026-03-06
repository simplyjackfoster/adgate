// Domain models
export interface Restaurant {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  logo_url: string | null;
  owner_id: string; // Auth0 user sub
  created_at: string;
}

export interface QRCode {
  id: string;
  code: string;           // UUID used in scan URL
  restaurant_id: string;
  label: string;          // e.g. "Main Dining", "Table 4"
  menu_url: string;
  ad_enabled: boolean;
  created_at: string;
}

export interface Advertiser {
  id: string;
  company_name: string;
  email: string;
  owner_id: string;       // Auth0 user sub
  created_at: string;
}

export interface Wallet {
  id: string;
  advertiser_id: string;
  balance_cents: number;
  updated_at: string;
}

export interface Campaign {
  id: string;
  advertiser_id: string;
  name: string;
  status: 'draft' | 'active' | 'paused' | 'ended';
  budget_cents: number;
  spent_cents: number;
  cpm_cents: number;
  start_date: string;
  end_date: string;
  target_lat: number | null;
  target_lng: number | null;
  target_radius_km: number;
  target_categories: string[];
  created_at: string;
}

export interface Creative {
  id: string;
  campaign_id: string;
  advertiser_id: string;
  type: 'video' | 'image';
  url: string;             // CloudFront URL
  duration_seconds: number;
  headline: string;
  destination_url: string;
  cta_text: string;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
}

export interface Impression {
  id: string;
  qr_code_id: string;
  campaign_id: string;
  creative_id: string;
  restaurant_id: string;
  device_fp_hash: string;  // SHA-256, no PII
  skipped_at_seconds: number | null;
  completed: boolean;
  created_at: string;
}

export interface Transaction {
  id: string;
  wallet_id: string;
  type: 'topup' | 'charge' | 'refund';
  amount_cents: number;
  balance_after_cents: number;
  description: string;
  stripe_payment_intent_id: string | null;
  created_at: string;
}

export interface Payout {
  id: string;
  restaurant_id: string;
  amount_cents: number;
  status: 'pending' | 'paid' | 'failed';
  stripe_transfer_id: string | null;
  period_start: string;
  period_end: string;
  created_at: string;
}

export interface NativeAdCreative {
  source: 'adgate';
  id: string;
  campaignId: string;
  type: 'video' | 'image';
  url: string;
  durationSeconds: number;
  headline: string;
  destinationUrl: string;
  ctaText: string;
}

// API response types
export interface ScanResponse {
  restaurant: Pick<Restaurant, 'id' | 'name' | 'logo_url'>;
  adCreative: NativeAdCreative | null;
  programmaticConfig: ProgrammaticConfig | null;
  menuUrl: string;
  scanSessionId: string;
}

export interface AnalyticsOverview {
  totalScans: number;
  totalScansChange: number;       // % change vs last period
  revenueEarnedCents: number;
  revenueEarnedChange: number;
  activeQRCodes: number;
  avgDailyScans: number;
  scansByDay: Array<{ date: string; scans: number; impressions: number }>;
  topQRCodes: Array<{ qrCode: QRCode; scans: number }>;
}

export interface CampaignStats {
  impressions: number;
  clicks: number;
  ctr: number;
  spentCents: number;
  cpm: number;
}

// Auth0 custom claims (injected via Auth0 Actions)
export interface Auth0CustomClaims {
  'https://adgate.io/role': 'restaurant' | 'advertiser';
  'https://adgate.io/entity_id': string; // restaurant_id or advertiser_id
}

export type AdNetworkId = 'adgate' | 'google' | 'meta' | 'amazon';

export interface NetworkOption {
  id: AdNetworkId;
  name: string;
  logoUrl: string;
  description: string;
  cpmRange: string;
  estimatedMonthlyCents: number;
  estimatedMonthlyMinCents: number;
  estimatedMonthlyMaxCents: number;
  enabled: boolean;
  priority: number;
  locked: boolean;
}

export interface ProgrammaticConfig {
  source: 'google' | 'meta' | 'amazon';
  googleImaAdTagUrl?: string;
  metaPlacementId?: string;
  amazonPublisherId?: string;
  amazonAdSlotId?: string;
  estimatedCpmCents: number;
}

export interface ProgrammaticImpression {
  id: string;
  qrCodeId: string;
  restaurantId: string;
  network: 'google' | 'meta' | 'amazon';
  estimatedCpmCents: number;
  revenueCents: number | null;
  completed: boolean;
  createdAt: string;
}

// API error shape
export interface APIError {
  error: string;
  message: string;
  statusCode: number;
}
