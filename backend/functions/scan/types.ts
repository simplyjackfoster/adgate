// Internal DB row shapes returned from Neon queries.
// Public-facing shapes live in @adgate/types (ScanResponse).

export interface QRCodeRow {
    qr_id: string;
    restaurant_id: string;
    restaurant_name: string;
    logo_url: string | null;
    cuisine_type: string | null;
    city: string;
}

export interface CampaignAdRow {
    campaign_id: string;
    creative_id: string;
    creative_type: 'image' | 'video';
    creative_url: string;
    thumbnail_url: string | null;
    width_px: number | null;
    height_px: number | null;
    duration_sec: number | null;
    mime_type: string;
}
